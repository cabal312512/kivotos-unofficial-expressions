"""Shared catalog & sprite-index utilities for build_catalog.py, update_catalog.py, and dev_server.py."""

import collections
import os
import re
import subprocess
import sys

EXCLUDED_CFIDS = {"CFID_5"}
INLINE_LABEL_KEYS = {("CFID_1", "CharID_175")}

COUNTRY_TO_LANG = {
    "CN": "zh_cn",
    "TW": "zh_tw",
    "HK": "zh_tw",
    "MO": "zh_tw",
    "JP": "jp",
    "KR": "kr",
    "ID": "id",
}


def collect_folder_indices(files_json):
    """Parse files.json into {(cfid, folder): set(int_indices)} using strict non-leading-zero .webp indices."""
    folder_indices = collections.defaultdict(set)
    for item in files_json:
        rel = item["path"] if isinstance(item, dict) else item
        parts = rel.split("/")
        if len(parts) < 3:
            continue
        stem, dot, ext = parts[2].rpartition(".")
        if dot and ext == "webp" and stem.isdigit() and (stem == "0" or not stem.startswith("0")):
            folder_indices[(parts[0], parts[1])].add(int(stem))
    return folder_indices


def collect_folder_labels(labels_json):
    """Parse CharFaceInfo.json into {(cfid, folder): {idx_str: label}}."""
    folder_labels = collections.defaultdict(dict)
    for key, label in labels_json.items():
        parts = key.split("/", 2)
        if len(parts) == 3:
            folder_labels[(parts[0], parts[1])][parts[2]] = label
    return folder_labels


def folder_group_name(suffix):
    if suffix == "":
        return "默认"
    if suffix == "_OLD":
        return "旧版"
    return "组" + suffix.lstrip("_-")


def build_set_entry(cfid, folder, indices, folder_labels):
    """Build a single catalog set entry with sparse skip array and inline-vs-lazy labels."""
    m = re.match(r"^CharID_(\d+)(.*)$", folder)
    if not m or not indices:
        return None, None
    cid = int(m.group(1))
    group = folder_group_name(m.group(2))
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
    return cid, entry


def extract_labels_map(catalog, folder_labels):
    """Build deterministic { 'CFID_x/CharID_y': { idx: label } } map for public/data/labels.json."""
    out = {}
    for ch in catalog.get("characters", []):
        for s in ch.get("sets", []):
            key = (s["cfid"], s["folder"])
            lbls = folder_labels.get(key)
            if lbls:
                out[f"{s['cfid']}/{s['folder']}"] = lbls
    return dict(sorted(out.items()))


def sync_valid_sprites(scripts_dir):
    """Regenerate shared/valid_sprites.js from catalog.json."""
    gen_script = os.path.join(scripts_dir, "gen_valid_sprites.py")
    if os.path.isfile(gen_script):
        subprocess.run([sys.executable, gen_script], check=True)
