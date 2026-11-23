#!/usr/bin/env python3
"""Generate `shared/valid_sprites.js` from `public/data/catalog.json`.

The generated module is imported by Pages Functions (`/api/likes`, `/api/download`)
to reject non-existent sprite paths before touching D1 or hitting upstream CDNs.
Keeping it in `shared/` (outside `functions/`) ensures Wrangler bundles it cleanly
without exposing it as a Pages route.

Usage:
    python scripts/gen_valid_sprites.py            # write shared/valid_sprites.js
    python scripts/gen_valid_sprites.py --check    # exit 1 if out of sync
"""

import argparse
import json
import os
import sys

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CATALOG_PATH = os.path.join(ROOT_DIR, "public", "data", "catalog.json")
OUTPUT_PATH = os.path.join(ROOT_DIR, "shared", "valid_sprites.js")


def collect_sprite_counts(catalog):
    """Build deterministic `{ 'CFID_x/folder': count }` & skip maps and check invariants."""
    counts = {}
    skips = {}
    for ch in catalog.get("characters", []):
        for s in ch.get("sets", []):
            key = f"{s['cfid']}/{s['folder']}"
            cnt = int(s["count"])
            skip = [int(i) for i in (s.get("skip") or [])]
            if key in counts and counts[key] != cnt:
                raise SystemExit(
                    f"[fatal] conflicting counts for {key}: {counts[key]} vs {cnt}"
                )
            counts[key] = cnt
            if skip:
                skips[key] = sorted(skip)

    meta = catalog.get("meta", {})
    total_sets = len(counts)
    total_sprites = sum(counts.values())
    if meta.get("totalSets") != total_sets:
        raise SystemExit(
            f"[fatal] set count mismatch: collected {total_sets} vs meta {meta.get('totalSets')}"
        )
    if meta.get("totalSprites") != total_sprites:
        raise SystemExit(
            f"[fatal] sprite total mismatch: collected {total_sprites} vs meta {meta.get('totalSprites')}"
        )
    return dict(sorted(counts.items())), dict(sorted(skips.items())), total_sets, total_sprites


def render_js(counts, skips, total_sets, total_sprites):
    """Render ES module source for Cloudflare Functions & Node tests."""
    counts_json = json.dumps(counts, ensure_ascii=False, separators=(",", ":"))
    skips_json = json.dumps(skips, ensure_ascii=False, separators=(",", ":"))
    return (
        "// Auto-generated from public/data/catalog.json by scripts/gen_valid_sprites.py.\n"
        "// Keeping this module outside functions/ prevents exposing it as an HTTP route.\n"
        f"export const VALID_SPRITE_SET_COUNT = {total_sets};\n"
        f"export const VALID_SPRITE_TOTAL = {total_sprites};\n"
        f"export const VALID_SPRITE_COUNTS = {counts_json};\n"
        f"export const VALID_SPRITE_SKIPS = {skips_json};\n"
        "\n"
        "const STRICT_REL_RE = /^(CFID_\\d+\\/[A-Za-z0-9_-]+)\\/(0|[1-9]\\d*)\\.webp$/;\n"
        "\n"
        "export function isValidSpritePath(relPath) {\n"
        '  const match = STRICT_REL_RE.exec(String(relPath || ""));\n'
        "  if (!match) return false;\n"
        "  const count = VALID_SPRITE_COUNTS[match[1]];\n"
        '  if (typeof count !== "number") return false;\n'
        "  const skip = VALID_SPRITE_SKIPS[match[1]];\n"
        "  const limit = skip ? count + skip.length : count;\n"
        "  const idx = Number(match[2]);\n"
        "  return Number.isInteger(idx) && idx >= 0 && idx < limit && (!skip || !skip.includes(idx));\n"
        "}\n"
    )


def sync_valid_sprites(check_only=False):
    with open(CATALOG_PATH, "r", encoding="utf-8") as f:
        catalog = json.load(f)
    counts, skips, total_sets, total_sprites = collect_sprite_counts(catalog)
    expected = render_js(counts, skips, total_sets, total_sprites)

    if check_only:
        if not os.path.isfile(OUTPUT_PATH):
            print(f"[drift] missing {OUTPUT_PATH}")
            return False
        with open(OUTPUT_PATH, "r", encoding="utf-8") as f:
            current = f.read()
        if current != expected:
            print(f"[drift] {OUTPUT_PATH} is out of date with catalog.json")
            return False
        print(f"[ok] {OUTPUT_PATH} matches catalog.json ({total_sets} sets, {total_sprites:,} sprites)")
        return True

    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    with open(OUTPUT_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write(expected)
    size = os.path.getsize(OUTPUT_PATH)
    print(f"[ok] wrote {OUTPUT_PATH} ({size:,} bytes, {total_sets} sets, {total_sprites:,} sprites)")
    return True


def main():
    ap = argparse.ArgumentParser(description="Generate or check shared/valid_sprites.js from catalog.json.")
    ap.add_argument("--check", action="store_true", help="verify shared/valid_sprites.js is up to date")
    args = ap.parse_args()
    ok = sync_valid_sprites(check_only=args.check)
    if not ok:
        sys.exit(1)


if __name__ == "__main__":
    main()
