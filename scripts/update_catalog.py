#!/usr/bin/env python3
"""Rebuild `public/data/catalog.json` from local metadata only (no network).

`scripts/build_catalog.py` is the original generator, but it fetches upstream
metadata and re-downloads avatars/fonts, so it cannot be used when the network
is unreliable or when only a few new sprite folders were added.

This helper is the deterministic, offline counterpart:

- Reads `_meta/files.json` (authoritative sprite path list) and
  `_meta/CharFaceInfo.json` (named mood labels), plus the existing
  `public/data/catalog.json` for character / creator / school metadata.
- Recomputes per-character sets, totals, creator counts and `meta` numbers with
  exactly the same rules as `build_catalog.py` (CFID_5 excluded, folder suffix
  -> "默认 / 旧版 / 组N", sets ordered by creator rank then folder name,
  characters ordered by `-totalSprites` then `cid`).
- Writes nothing unless `--apply` is passed. `--check` (default) prints the diff.

Usage:

    python scripts/update_catalog.py            # dry-run: show what would change
    python scripts/update_catalog.py --apply    # write catalog.json (backs up first)
    python scripts/update_catalog.py --check    # exit 1 if catalog is out of date
"""

import argparse
import collections
import json
import os
import re
import shutil
import sys
import time

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_DIR = os.path.join(ROOT_DIR, "public")
CATALOG_PATH = os.path.join(PUBLIC_DIR, "data", "catalog.json")
LABELS_PATH = os.path.join(PUBLIC_DIR, "data", "labels.json")
META_DIR = os.environ.get("MOETALK_META_DIR", r"F:\TEST\MoeTalk_BA_Faces\_meta")
BACKUP_DIR = os.path.join(ROOT_DIR, ".cache")
EXCLUDED_CFIDS = {"CFID_5"}
INLINE_LABEL_KEYS = {("CFID_1", "CharID_175")}


def load_json(path):
    with open(path, encoding="utf-8-sig") as f:
        return json.load(f)


def build_sets(files_json, labels_json, creator_rank):
    """Group sprite paths into (cid -> sets) using the same rules as build_catalog.py."""
    folder_indices = collections.defaultdict(set)
    for item in files_json:
        rel = item["path"] if isinstance(item, dict) else item
        parts = rel.split("/")
        if len(parts) < 3:
            continue
        stem, dot, ext = parts[2].rpartition(".")
        if dot and ext == "webp" and stem.isdigit() and (stem == "0" or not stem.startswith("0")):
            folder_indices[(parts[0], parts[1])].add(int(stem))

    folder_labels = collections.defaultdict(dict)
    for key, label in labels_json.items():
        parts = key.split("/", 2)
        if len(parts) == 3:
            folder_labels[(parts[0], parts[1])][parts[2]] = label

    char_sets = collections.defaultdict(list)
    for (cfid, folder), indices in sorted(folder_indices.items()):
        if cfid in EXCLUDED_CFIDS or not indices:
            continue
        m = re.match(r"^CharID_(\d+)(.*)$", folder)
        if not m:
            continue
        cid = int(m.group(1))
        suffix = m.group(2)
        if suffix == "":
            group = "默认"
        elif suffix == "_OLD":
            group = "旧版"
        else:
            group = "组" + suffix.lstrip("_-")
        count = len(indices)
        max_idx = max(indices)
        skip = sorted(set(range(max_idx + 1)) - indices)
        lbls = folder_labels.get((cfid, folder), {})
        entry = {
            "cfid": cfid,
            "folder": folder,
            "group": group,
            "count": count,
        }
        if lbls:
            if (cfid, folder) in INLINE_LABEL_KEYS:
                entry["labels"] = lbls
            else:
                entry["hasLabels"] = True
        if skip:
            entry["skip"] = skip
        char_sets[cid].append(entry)
    for cid, sets in char_sets.items():
        sets.sort(key=lambda s: (creator_rank.get(s["cfid"], 99), s["folder"]))
    return char_sets, folder_labels


def rebuild(catalog, files_json, labels_json):
    creators = catalog["creators"]
    creator_rank = {c["id"]: i for i, c in enumerate(creators)}
    char_sets, folder_labels = build_sets(files_json, labels_json, creator_rank)

    characters = catalog["characters"]
    catalog_cids = {c["cid"] for c in characters}
    missing = sorted(set(char_sets) - catalog_cids)
    if missing:
        raise SystemExit(
            f"[fatal] files.json contains character(s) missing from catalog: {missing}\n"
            "Run scripts/build_catalog.py once with network access to add brand-new characters."
        )

    by_creator_sprites = collections.Counter()
    by_creator_chars = collections.defaultdict(set)
    new_characters = []
    for ch in characters:
        sets = char_sets.get(ch["cid"], [])
        by_creator = collections.Counter()
        for s in sets:
            by_creator[s["cfid"]] += s["count"]
            by_creator_sprites[s["cfid"]] += s["count"]
            by_creator_chars[s["cfid"]].add(ch["cid"])
        total_sprites = sum(s["count"] for s in sets)
        creator_ids = [cfid for cfid, _ in by_creator.most_common()]
        item = dict(ch)
        item["sets"] = sets
        item["totalSprites"] = total_sprites
        item["creatorIds"] = creator_ids
        new_characters.append(item)

    new_characters.sort(key=lambda c: (-c["totalSprites"], c["cid"]))

    new_creators = []
    for c in creators:
        item = dict(c)
        item["spriteCount"] = by_creator_sprites.get(c["id"], 0)
        item["charCount"] = len(by_creator_chars.get(c["id"], ()))
        new_creators.append(item)

    meta = dict(catalog["meta"])
    meta["totalSprites"] = sum(c["totalSprites"] for c in new_characters)
    meta["totalCharacters"] = len(new_characters)
    meta["totalSets"] = sum(len(c["sets"]) for c in new_characters)
    meta["totalCreators"] = len(new_creators)

    result = dict(catalog)
    result["meta"] = meta
    result["creators"] = new_creators
    result["characters"] = new_characters

    active_keys = {
        (s["cfid"], s["folder"])
        for ch in new_characters
        for s in ch["sets"]
    }
    split_labels = {
        f"{cfid}/{folder}": lbls
        for (cfid, folder), lbls in sorted(folder_labels.items())
        if (cfid, folder) in active_keys and lbls
    }
    return result, split_labels


def summarize(old, new):
    print(f"meta: sprites {old['meta']['totalSprites']:,} -> {new['meta']['totalSprites']:,}"
          f" | sets {old['meta']['totalSets']} -> {new['meta']['totalSets']}"
          f" | chars {old['meta']['totalCharacters']} -> {new['meta']['totalCharacters']}"
          f" | creators {old['meta']['totalCreators']} -> {new['meta']['totalCreators']}")
    changed_chars = 0
    old_by_cid = {c["cid"]: c for c in old["characters"]}
    for ch in new["characters"]:
        prev = old_by_cid.get(ch["cid"])
        if not prev:
            print(f"CHAR + cid={ch['cid']} {ch['names'].get('zh_cn')} (new)")
            changed_chars += 1
            continue
        if prev["totalSprites"] != ch["totalSprites"] or len(prev["sets"]) != len(ch["sets"]):
            print(
                f"CHAR cid={ch['cid']} {ch['names'].get('zh_cn')}: "
                f"{prev['totalSprites']} -> {ch['totalSprites']} sprites, "
                f"{len(prev['sets'])} -> {len(ch['sets'])} sets"
            )
            changed_chars += 1
        added = [s["folder"] for s in ch["sets"] if s["folder"] not in {p["folder"] for p in prev["sets"]}]
        if added:
            print(f"      new folders: {added}")
    print(f"changed characters: {changed_chars}")
    old_creators = {c["id"]: c for c in old["creators"]}
    for c in new["creators"]:
        prev = old_creators.get(c["id"])
        if prev and (prev["spriteCount"] != c["spriteCount"] or prev["charCount"] != c["charCount"]):
            print(f"CREATOR {c['id']}: {prev['spriteCount']} -> {c['spriteCount']} sprites")
    if old["meta"] == new["meta"] and old["creators"] == new["creators"] and old["characters"] == new["characters"]:
        print("catalog is already up to date")
        return True
    return False


def main():
    ap = argparse.ArgumentParser(description="Offline catalog.json updater (no network).")
    ap.add_argument("--apply", action="store_true", help="write catalog.json (default: dry-run)")
    ap.add_argument("--check", action="store_true", help="exit 1 when catalog is out of date")
    ap.add_argument("--meta-dir", default=META_DIR, help="directory containing files.json / CharFaceInfo.json")
    args = ap.parse_args()

    files_path = os.path.join(args.meta_dir, "files.json")
    labels_path = os.path.join(args.meta_dir, "CharFaceInfo.json")
    for p in (files_path, labels_path):
        if not os.path.isfile(p):
            raise SystemExit(f"[fatal] missing metadata file: {p}")
    if not os.path.isfile(CATALOG_PATH):
        raise SystemExit(f"[fatal] missing catalog: {CATALOG_PATH}")

    catalog = load_json(CATALOG_PATH)
    files_json = load_json(files_path)
    labels_json = load_json(labels_path)

    print(f"[info] catalog : {CATALOG_PATH}")
    print(f"[info] meta dir: {args.meta_dir}")
    print(f"[info] files   : {len(files_json):,} sprite paths")
    new, split_labels = rebuild(catalog, files_json, labels_json)

    # invariants
    if sum(len(c["sets"]) for c in new["characters"]) != new["meta"]["totalSets"]:
        raise SystemExit("[fatal] invariant failed: totalSets")
    if sum(c["totalSprites"] for c in new["characters"]) != new["meta"]["totalSprites"]:
        raise SystemExit("[fatal] invariant failed: totalSprites")
    for c in new["characters"]:
        if c["totalSprites"] != sum(s["count"] for s in c["sets"]):
            raise SystemExit(f"[fatal] invariant failed: character {c['cid']} total")
    print()

    existing_labels = load_json(LABELS_PATH) if os.path.isfile(LABELS_PATH) else None
    labels_up_to_date = existing_labels == split_labels
    up_to_date = summarize(catalog, new) and labels_up_to_date
    if not labels_up_to_date:
        print(f"labels.json: {len(split_labels)} labeled sets need update")
    print()

    if up_to_date:
        print("[ok] nothing to write")
        return

    if not args.apply:
        print("[plan] dry-run only; re-run with --apply to write")
        sys.exit(1 if args.check else 0)

    os.makedirs(BACKUP_DIR, exist_ok=True)
    backup = os.path.join(BACKUP_DIR, f"catalog_backup_{time.strftime('%Y%m%d_%H%M%S')}.json")
    shutil.copy2(CATALOG_PATH, backup)
    payload = json.dumps(new, ensure_ascii=False, separators=(",", ":"))
    with open(CATALOG_PATH, "w", encoding="utf-8", newline="") as f:
        f.write(payload)
    labels_payload = json.dumps(split_labels, ensure_ascii=False, separators=(",", ":"))
    with open(LABELS_PATH, "w", encoding="utf-8", newline="") as f:
        f.write(labels_payload)
    size = os.path.getsize(CATALOG_PATH)
    lsize = os.path.getsize(LABELS_PATH)
    print(f"[ok] wrote {CATALOG_PATH} ({size:,} bytes); backup: {backup}")
    print(f"[ok] wrote {LABELS_PATH} ({lsize:,} bytes, {len(split_labels)} labeled sets)")
    print(f"[ok] totals: {new['meta']['totalSprites']:,} sprites / {new['meta']['totalCharacters']} chars"
          f" / {new['meta']['totalSets']} sets / {new['meta']['totalCreators']} creators")

    try:
        from gen_valid_sprites import sync_valid_sprites
        sync_valid_sprites(check_only=False)
    except Exception as exc:
        raise SystemExit(f"[fatal] failed to update valid_sprites.js: {exc}")


if __name__ == "__main__":
    main()
