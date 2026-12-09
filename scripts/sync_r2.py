#!/usr/bin/env python3
"""Incremental, resumable sprite upload from the local mirror repo to Cloudflare R2.

The archive serves sprites from R2 (bucket `kivotos-expressions`) behind the
custom domain `ba-cdn.somethingnicehere.com`. Historically those 68,073 objects
were uploaded once and only a plain manifest (`.cache/r2_done.txt`) was kept,
so there was no repeatable way to push newly added sprites.

This helper fixes that gap, with safety built in:

- DEFAULT MODE IS READ-ONLY (plan). Nothing is uploaded unless `--apply` is given.
- The manifest is append-only and only updated AFTER a successful upload, so an
  interrupted run can be resumed by simply running it again.
- `CFID_5` (the deprecated 218-file set) is always skipped.
- Nothing is ever deleted: not from R2, not from the manifest, not from the disk.
- It never touches `public/`, git remotes or the deployed site.

Usage (from the project root):

    python scripts/sync_r2.py                      # plan: show pending count
    python scripts/sync_r2.py --limit 5 --show-commands 5   # dry-run one batch
    python scripts/sync_r2.py --apply --limit 5    # upload at most 5 objects
    python scripts/sync_r2.py --check              # exit 1 if sprites are pending
    python scripts/sync_r2.py --verify 5           # HEAD-check 5 random objects

Required for `--apply`:
    CLOUDFLARE_API_TOKEN  (the token also used for `wrangler pages deploy`)

Manifest format: one posix relative path per line, CRLF, UTF-8 without BOM.
"""

import argparse
import os
import random
import shutil
import subprocess
import threading
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DEFAULT_MIRROR_ROOT = r"F:\TEST\kivotos-expressions-mirror"
DEFAULT_MANIFEST = os.path.join(PROJECT_ROOT, ".cache", "r2_done.txt")
DEFAULT_FAILURE_FILE = os.path.join(PROJECT_ROOT, ".cache", "r2_sync_failed.txt")
DEFAULT_BUCKET = "kivotos-expressions"
DEFAULT_ACCOUNT_ID = "170b42945c8a27a953e493f6ede010f7"
DEFAULT_PUBLIC_BASE = "https://ba-cdn.somethingnicehere.com"
DEFAULT_WRANGLER_CANDIDATES = (
    os.path.join(PROJECT_ROOT, ".cache", "tools", "node_modules", "wrangler", "bin", "wrangler.js"),
)

SPRITE_SUFFIX = ".webp"
DEPRECATED_PREFIX = "CFID_5/"
CONTENT_TYPE = "image/webp"
CACHE_CONTROL = "public, max-age=31536000, immutable"
MIN_OBJECT_BYTES = 100

MANIFEST_LOCK = threading.Lock()


def parse_args():
    p = argparse.ArgumentParser(
        prog="sync_r2.py",
        description="Incrementally upload mirror sprites to Cloudflare R2 (dry-run by default).",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )
    p.add_argument("--mirror-root", default=DEFAULT_MIRROR_ROOT, help="local mirror repo root")
    p.add_argument("--manifest", default=DEFAULT_MANIFEST, help="append-only uploaded-paths manifest")
    p.add_argument("--bucket", default=DEFAULT_BUCKET, help="R2 bucket name")
    p.add_argument("--apply", action="store_true", help="actually upload (default: plan only)")
    p.add_argument("--check", action="store_true", help="exit 1 when sprites are pending")
    p.add_argument("--limit", type=int, default=0, help="max objects to upload/plan (0 = no limit)")
    p.add_argument("--concurrency", type=int, default=3, help="parallel uploads")
    p.add_argument("--timeout", type=int, default=120, help="per-object upload timeout (seconds)")
    p.add_argument("--wrangler-js", default="", help="explicit path to wrangler/bin/wrangler.js")
    p.add_argument("--account-id", default=DEFAULT_ACCOUNT_ID, help="Cloudflare account id")
    p.add_argument("--show-commands", type=int, default=0, help="print this many planned commands")
    p.add_argument("--only-file", default="", help="restrict to paths listed in this file (retry helper)")
    p.add_argument("--failure-file", default=DEFAULT_FAILURE_FILE, help="where to write failed paths")
    p.add_argument("--verify", type=int, default=0, help="HEAD-check N random objects and exit")
    p.add_argument("--verify-base", default=DEFAULT_PUBLIC_BASE, help="public base URL for --verify")
    return p.parse_args()


def norm_rel(path):
    return path.replace(os.sep, "/")


def scan_mirror(mirror_root):
    """Return (sprite_paths, skipped_deprecated, skipped_small)."""
    if not os.path.isdir(mirror_root):
        raise SystemExit(f"[fatal] mirror root not found: {mirror_root}")
    sprites, deprecated, small = [], [], []
    for dirpath, dirnames, filenames in os.walk(mirror_root):
        dirnames[:] = [d for d in dirnames if d != ".git"]
        for name in filenames:
            if not name.lower().endswith(SPRITE_SUFFIX):
                continue
            rel = norm_rel(os.path.relpath(os.path.join(dirpath, name), mirror_root))
            if rel.startswith(DEPRECATED_PREFIX):
                deprecated.append(rel)
                continue
            if os.path.getsize(os.path.join(dirpath, name)) < MIN_OBJECT_BYTES:
                small.append(rel)
                continue
            sprites.append(rel)
    sprites.sort()
    return sprites, deprecated, small


def load_manifest(manifest_path):
    uploaded = set()
    if not os.path.isfile(manifest_path):
        return uploaded
    with open(manifest_path, "r", encoding="utf-8") as f:
        for line in f:
            rel = line.strip()
            if rel:
                uploaded.add(rel)
    return uploaded


def append_manifest(manifest_path, rel):
    """Append one path (CRLF) under MANIFEST_LOCK and flush to disk before returning."""
    with MANIFEST_LOCK:
        os.makedirs(os.path.dirname(manifest_path) or ".", exist_ok=True)
        with open(manifest_path, "a", encoding="utf-8", newline="\r\n") as f:
            f.write(rel + "\n")
            f.flush()
            os.fsync(f.fileno())


def resolve_wrangler_js(explicit):
    candidates = [explicit] if explicit else []
    candidates.extend(DEFAULT_WRANGLER_CANDIDATES)
    node = shutil.which("node")
    if not node:
        raise SystemExit("[fatal] node is not on PATH; cannot run wrangler")
    for path in candidates:
        if path and os.path.isfile(path):
            return node, path
    raise SystemExit(
        "[fatal] wrangler entry not found. Install it with:\n"
        f"  npm i --prefix \"{os.path.join(PROJECT_ROOT, '.cache', 'tools')}\" wrangler@4\n"
        "or pass --wrangler-js <path-to-wrangler.js>"
    )


def build_command(args, node, wrangler_js, rel, abs_file):
    cmd = [
        node,
        wrangler_js,
        "r2",
        "object",
        "put",
        f"{args.bucket}/{rel}",
        "--file",
        abs_file,
        "--remote",
        "--content-type",
        CONTENT_TYPE,
        "--cache-control",
        CACHE_CONTROL,
        "--force",
    ]
    return cmd


def local_abs(mirror_root, rel):
    return os.path.abspath(os.path.join(mirror_root, rel.replace("/", os.sep)))


def upload_one(args, node, wrangler_js, rel, mirror_root):
    abs_file = local_abs(mirror_root, rel)
    cmd = build_command(args, node, wrangler_js, rel, abs_file)
    env = dict(os.environ)
    env["CLOUDFLARE_ACCOUNT_ID"] = args.account_id
    try:
        proc = subprocess.run(
            cmd,
            cwd=PROJECT_ROOT,
            env=env,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            timeout=args.timeout,
        )
    except subprocess.TimeoutExpired:
        return rel, f"timeout after {args.timeout}s"
    except Exception as exc:  # noqa: BLE001 - surface any spawn failure per object
        return rel, f"spawn failed: {exc}"
    if proc.returncode != 0:
        output = proc.stdout.decode("utf-8", errors="replace").strip()
        return rel, f"exit {proc.returncode}: {output[-400:]}"
    append_manifest(args.manifest, rel)
    return rel, None


def head_public(base, rel):
    url = f"{base.rstrip('/')}/{rel}"
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "KivotosArchive-R2Sync/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return resp.status
    except urllib.error.HTTPError as exc:
        return exc.code
    except Exception as exc:  # network errors
        return f"ERR {exc}"


def print_summary(args, sprites, uploaded, pending, absent, deprecated, small):
    print(f"[info] project root : {PROJECT_ROOT}")
    print(f"[info] mirror root  : {args.mirror_root}")
    print(f"[info] manifest     : {args.manifest}")
    print(f"[info] bucket       : {args.bucket}")
    print(f"[info] mode         : {'APPLY' if args.apply else 'PLAN (read-only, nothing uploaded)'}")
    print(f"[info] local sprites: {len(sprites):,}")
    print(f"[info] uploaded     : {len(uploaded):,}")
    print(f"[info] pending      : {len(pending):,}")
    if absent:
        print(f"[warn] {len(absent):,} manifest entrant(s) not present on disk (ignored, nothing deleted)")
    if deprecated:
        print(f"[warn] skipped {len(deprecated):,} deprecated CFID_5 file(s)")
    if small:
        print(f"[warn] skipped {len(small):,} file(s) smaller than {MIN_OBJECT_BYTES} bytes")
    if pending:
        preview = pending[:5]
        for rel in preview:
            print(f"[plan] {rel}")
        if len(pending) > len(preview):
            print(f"[plan] ... and {len(pending) - len(preview):,} more")


def main():
    args = parse_args()
    if args.limit < 0 or args.concurrency < 1 or args.timeout < 1:
        raise SystemExit("[fatal] invalid numeric option")

    sprites, deprecated, small = scan_mirror(args.mirror_root)
    uploaded = load_manifest(args.manifest)
    local_set = set(sprites)
    pending = [rel for rel in sprites if rel not in uploaded]
    absent = sorted(uploaded - local_set)

    if args.only_file:
        if not os.path.isfile(args.only_file):
            raise SystemExit(f"[fatal] --only-file not found: {args.only_file}")
        with open(args.only_file, "r", encoding="utf-8") as f:
            wanted = {line.strip() for line in f if line.strip()}
        pending = [rel for rel in pending if rel in wanted]
        print(f"[info] --only-file filtered pending down to {len(pending):,}")

    if args.verify:
        pool_source = pending if pending else sprites
        sample = random.sample(pool_source, min(args.verify, len(pool_source)))
        print(f"[verify] HEAD-checking {len(sample)} object(s) against {args.verify_base}")
        bad = 0
        for rel in sample:
            status = head_public(args.verify_base, rel)
            ok = status == 200
            bad += 0 if ok else 1
            print(f"[verify] {'OK ' if ok else 'BAD'} {status}  {rel}")
        raise SystemExit(1 if bad else 0)

    print_summary(args, sprites, uploaded, pending, absent, deprecated, small)

    limited = pending[: args.limit] if args.limit else pending
    if not limited:
        print("[ok] nothing to upload")
        raise SystemExit(0)

    node, wrangler_js = resolve_wrangler_js(args.wrangler_js)
    print(f"[info] wrangler      : {wrangler_js}")
    if args.show_commands:
        for rel in limited[: args.show_commands]:
            abs_file = local_abs(args.mirror_root, rel)
            cmd = build_command(args, node, wrangler_js, rel, abs_file)
            print("[cmd] " + subprocess.list2cmdline(cmd))

    if not args.apply:
        print(f"[plan] would upload {len(limited):,} object(s); re-run with --apply to execute")
        raise SystemExit(1 if args.check else 0)

    token = os.environ.get("CLOUDFLARE_API_TOKEN", "").strip()
    if not token:
        raise SystemExit(
            "[fatal] CLOUDFLARE_API_TOKEN is not set; refusing to apply.\n"
            '  $env:CLOUDFLARE_API_TOKEN = (Get-Content "F:\\TEST\\MoeTalk_BA_Faces\\_meta\\cf_api_token.txt" -Raw).Trim()'
        )

    print(f"[apply] uploading {len(limited):,} object(s) with concurrency={args.concurrency}")
    failures = []
    done = 0
    started = time.monotonic()
    with ThreadPoolExecutor(max_workers=args.concurrency) as pool:
        futures = [
            pool.submit(upload_one, args, node, wrangler_js, rel, args.mirror_root) for rel in limited
        ]
        for fut in futures:
            rel, err = fut.result()
            done += 1
            if err:
                failures.append((rel, err))
                print(f"[fail] {rel}  {err}")
            elif done % 50 == 0 or done == len(limited):
                print(f"[apply] {done}/{len(limited)} done, {len(failures)} failed")

    elapsed = max(0.001, time.monotonic() - started)
    print(f"[done] uploaded {done - len(failures):,} object(s) in {elapsed:.1f}s ({elapsed / done:.2f}s/object)")
    if failures:
        os.makedirs(os.path.dirname(args.failure_file) or ".", exist_ok=True)
        with open(args.failure_file, "w", encoding="utf-8", newline="\r\n") as f:
            for rel, err in failures:
                f.write(f"{rel}\t{err}\n")
        print(f"[done] {len(failures):,} failure(s) written to {args.failure_file}")
        raise SystemExit(1)
    print("[ok] all uploads succeeded")


if __name__ == "__main__":
    main()
