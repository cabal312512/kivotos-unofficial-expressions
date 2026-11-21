import collections
import concurrent.futures
import json
import os
import re
import urllib.request

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_DIR = os.path.join(ROOT_DIR, "public")
META_DIR = os.environ.get("MOETALK_META_DIR", r"F:\TEST\MoeTalk_BA_Faces\_meta")

RAW_BASE = "https://raw.githubusercontent.com/ggg555ttt/MoeTalk/main"
CHAR_TREE_API = "https://api.github.com/repos/ggg555ttt/MoeTalk/git/trees/3adda6fb97e29114d21bd146b2607f101aa34d14"
FFLATE_URL = "https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.js"


def detect_platform(link):
    low = (link or "").lower()
    if "bilibili.com" in low:
        return "bilibili"
    if "tieba.baidu.com" in low:
        return "tieba"
    if "x.com" in low or "twitter.com" in low:
        return "x"
    return "wiki"


BROWSER_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36"


def download_file(url, dest_path, headers=None):
    if os.path.exists(dest_path) and os.path.getsize(dest_path) > 100:
        return "cached"
    os.makedirs(os.path.dirname(dest_path), exist_ok=True)
    hdrs = {"User-Agent": BROWSER_UA}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, headers=hdrs)
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
    tmp_path = dest_path + ".part"
    with open(tmp_path, "wb") as f:
        f.write(data)
    os.replace(tmp_path, dest_path)
    return "downloaded"


def resolve_and_download_creator_avatar(key, link, creators_dir):
    for ext in ("jpg", "png", "webp"):
        existing = os.path.join(creators_dir, f"{key}.{ext}")
        if os.path.exists(existing) and os.path.getsize(existing) > 100:
            return f"assets/creators/{key}.{ext}"

    low = (link or "").lower()
    img_url = None
    ext = "jpg"
    extra_headers = {}

    if "github.com/" in low or "avatars.githubusercontent.com/" in low:
        img_url = "https://avatars.githubusercontent.com/u/31026211?v=4"
    elif "space.bilibili.com/" in low:
        mid = link.rstrip("/").split("/")[-1].split("?")[0]
        api = f"https://api.bilibili.com/x/web-interface/card?mid={mid}"
        req = urllib.request.Request(api, headers={"User-Agent": BROWSER_UA, "Referer": "https://space.bilibili.com/"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        img_url = data.get("data", {}).get("card", {}).get("face")
        if img_url and img_url.startswith("http://"):
            img_url = "https://" + img_url[len("http://"):]
        extra_headers = {"Referer": "https://space.bilibili.com/"}
    elif "tieba.baidu.com" in low and "id=" in low:
        tid = link.split("id=")[-1].split("&")[0]
        img_url = f"https://himg.bdimg.com/sys/portrait/item/{tid}.jpg"
    elif "x.com/" in low or "twitter.com/" in low:
        handle = link.rstrip("/").split("/")[-1].split("?")[0]
        try:
            req = urllib.request.Request(f"https://api.fxtwitter.com/{handle}", headers={"User-Agent": BROWSER_UA})
            with urllib.request.urlopen(req, timeout=15) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            av = data.get("user", {}).get("avatar_url")
            if av:
                img_url = av.replace("_normal.", "_400x400.")
        except Exception:
            img_url = None
        if not img_url:
            img_url = f"https://unavatar.io/x/{handle}"
    elif "kivo.wiki" in low:
        img_url = "https://kivo.wiki/favicon.png"
        ext = "png"

    if not img_url:
        return None

    if ".png" in img_url.lower():
        ext = "png"
    elif ".webp" in img_url.lower():
        ext = "webp"

    dest = os.path.join(creators_dir, f"{key}.{ext}")
    try:
        download_file(img_url, dest, headers=extra_headers)
        return f"assets/creators/{key}.{ext}"
    except Exception:
        if "x.com/" in low or "twitter.com/" in low:
            handle = link.rstrip("/").split("/")[-1].split("?")[0]
            fallback = os.path.join(creators_dir, f"{key}.jpg")
            download_file(f"https://unavatar.io/x/{handle}", fallback)
            return f"assets/creators/{key}.jpg"
        return None


def loc_group(char_json, idx, fallback_overrides=None):
    raw_id = char_json["group"][idx]
    names = char_json["name"]
    zh_cn = names["zh_cn"][idx] or raw_id
    zh_tw = names["zh_tw"][idx] or zh_cn
    en = names["en"][idx] or raw_id
    jp = names["jp"][idx] or en
    kr = names["kr"][idx] or en
    pinyin = names["pinyin"][idx] or ""
    if fallback_overrides and raw_id in fallback_overrides:
        ov = fallback_overrides[raw_id]
        en = ov.get("en", en)
        jp = ov.get("jp", jp)
        kr = ov.get("kr", kr)
    return {
        "en": str(en),
        "jp": str(jp),
        "kr": str(kr),
        "zh_cn": str(zh_cn),
        "zh_tw": str(zh_tw),
        "pinyin": str(pinyin),
    }


def resolve_avatar(char_entry, avail_avatars):
    h = [[], [], [], [], char_entry[2] or []]
    for page in (char_entry[1] or []):
        for e in page:
            if len(e) <= 3 or not isinstance(e[3], int):
                cf = e[2]
                img = e[0]
                if isinstance(cf, list):
                    for x in cf[1:]:
                        if x == 1:
                            h[2].append(f"{img}_L2D_2")
                        elif x == 2:
                            h[1].append(f"{img}_L2D")
                        elif x == 3:
                            h[0].append(f"{img}_BG")
                        elif x == 4:
                            h[3].append(f"{img}")
    # Prefer _BG portrait first, then direct portrait (for NPCs), then L2D, then fallback
    ordered = h[0] + h[3] + h[1] + h[2] + (h[4] if isinstance(h[4], list) else [h[4]])
    for raw in ordered:
        if not raw:
            continue
        fn = str(raw).replace("CharID_", "").replace("_Collection", "_BG").upper() + ".webp"
        if fn in avail_avatars:
            return fn
    return None


def main():
    with open(os.path.join(META_DIR, "Char.json"), encoding="utf-8") as f:
        char_json = json.load(f)
    with open(os.path.join(META_DIR, "CustomFaceAuthor.json"), encoding="utf-8") as f:
        authors_json = json.load(f)
    with open(os.path.join(META_DIR, "CharFaceInfo.json"), encoding="utf-8") as f:
        face_info_json = json.load(f)
    with open(os.path.join(META_DIR, "files.json"), encoding="utf-8-sig") as f:
        files_json = json.load(f)

    # Fix missing EN label for SRT in Char.json (matches MoeTalk CHAR.js)
    char_json["name"]["en"][0] = "SRT"

    # Fetch available avatar filenames from GitHub tree so all 149 resolve cleanly
    req = urllib.request.Request(CHAR_TREE_API, headers={"User-Agent": "Kivotos-Expression-Archive/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        char_tree = json.loads(resp.read().decode("utf-8"))
    avail_avatars = {item["path"] for item in char_tree["tree"] if item["type"] == "blob"}

    # Group files by (cfid, folder)
    folder_counts = collections.Counter()
    for item in files_json:
        parts = item["path"].split("/")
        folder_counts[(parts[0], parts[1])] += 1

    # Group labels by (cfid, folder)
    folder_labels = collections.defaultdict(dict)
    for k, label in face_info_json.items():
        cfid, folder, idx = k.split("/", 2)
        folder_labels[(cfid, folder)][idx] = label

    id2info = {v[0][3]: (name, v) for name, v in char_json["info"].items()}

    school_fallbacks = {
        "SRT": {"en": "SRT", "jp": "SRT", "kr": "SRT"},
        "百鬼夜行": {"jp": "百鬼夜行"},
    }

    EXCLUDED_CFIDS = {"CFID_5"}

    char_sets = collections.defaultdict(list)
    creator_sprites = collections.Counter()
    creator_chars = collections.defaultdict(set)

    for (cfid, folder), count in sorted(folder_counts.items()):
        if cfid in EXCLUDED_CFIDS:
            continue
        m = re.match(r"^CharID_(\d+)(.*)$", folder)
        if not m:
            continue
        cid = int(m.group(1))
        suf = m.group(2)
        if suf == "":
            group = "默认"
        elif suf == "_OLD":
            group = "旧版"
        else:
            group = "组" + suf.lstrip("_-")

        labels = folder_labels.get((cfid, folder), {})
        char_sets[cid].append({
            "cfid": cfid,
            "folder": folder,
            "group": group,
            "count": count,
            "labels": labels,
        })
        creator_sprites[cfid] += count
        creator_chars[cfid].add(cid)

    CREATOR_OVERRIDES = {
        "CFID_0": {
            "name": "Bocchi138",
            "formerName": "Tieba: Dame😢",
            "links": [
                {"platform": "tieba", "url": "https://tieba.baidu.com/home/main?id=tb.1.152bee5a.BxDLty5yCWTVdLrqLpjbpA"},
                {"platform": "bilibili", "url": "https://space.bilibili.com/37374196"},
            ],
        },
        "CFID_1": {
            "name": "-Velstadt-",
            "formerName": "Velstadt- / YunlGo-",
            "links": [
                {"platform": "bilibili", "url": "https://space.bilibili.com/12171325"},
                {"platform": "tieba", "url": "https://tieba.baidu.com/home/main?id=tb.1.dab25569.tTQcu91BN6o2ExQyQxr5KA"},
            ],
        },
        "CFID_2": {
            "name": "女仆优香",
            "formerName": "Maid yuuka / Tieba: 近坊晨赌哭彤2f",
            "links": [
                {"platform": "bilibili", "url": "https://space.bilibili.com/522341749"},
                {"platform": "tieba", "url": "https://tieba.baidu.com/home/main?id=tb.1.9312ac00.QCOj-TpTukWX9YjgQ6yJdQ"},
            ],
        },
        "CFID_6": {
            "name": "人名or朽神RM",
            "formerName": "朽神氵人名",
            "links": [
                {"platform": "bilibili", "url": "https://space.bilibili.com/31541520"},
                {"platform": "x", "url": "https://x.com/RMorXS"},
            ],
        },
        "CFID_9": {
            "name": "如墨 (@RuRumor999)",
            "formerName": "rumumu99",
        },
        "CFID_10": {
            "name": "MiMi黑巧芭菲电台",
            "formerName": "栗子味面包的TE工坊",
        },
    }

    creators_dir = os.path.join(PUBLIC_DIR, "assets", "creators")
    os.makedirs(creators_dir, exist_ok=True)
    creators = []
    for cfid, info in authors_json.items():
        if cfid in EXCLUDED_CFIDS:
            continue
        ov = CREATOR_OVERRIDES.get(cfid, {})
        links = ov.get("links") or [{"platform": detect_platform(info["link"]), "url": info["link"]}]
        primary_link = links[0]["url"]
        primary_platform = links[0]["platform"]
        creators.append({
            "id": cfid,
            "name": ov.get("name", info["name"]),
            "formerName": ov.get("formerName", ""),
            "link": primary_link,
            "platform": primary_platform,
            "links": links,
            "spriteCount": creator_sprites[cfid],
            "charCount": len(creator_chars[cfid]),
            "hasNamedLabels": cfid in ("CFID_1", "CFID_4"),
            "avatar": None,
        })
    creators.sort(key=lambda c: -c["spriteCount"])
    creator_rank = {c["id"]: i for i, c in enumerate(creators)}

    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        creator_futs = {
            pool.submit(resolve_and_download_creator_avatar, c["id"], c["link"], creators_dir): c
            for c in creators
        }
        up_fut = pool.submit(
            resolve_and_download_creator_avatar,
            "moetalk",
            "https://github.com/ggg555ttt/MoeTalk",
            creators_dir,
        )
        for fut, cr in creator_futs.items():
            cr["avatar"] = fut.result()
        upstream_avatar = up_fut.result()

    schools_map = {}
    characters = []
    avatar_downloads = []

    for cid, sets in char_sets.items():
        key, entry = id2info[cid]
        meta_ids = entry[0]
        school_idx, club_idx, name_idx = meta_ids[0], meta_ids[1], meta_ids[2]

        school_names = loc_group(char_json, school_idx, school_fallbacks)
        school_id = school_names["en"]
        school_icon_fn = f"{school_id.upper()}.webp"
        if school_id not in schools_map:
            schools_map[school_id] = {
                "id": school_id,
                "names": school_names,
                "icon": f"assets/schools/{school_icon_fn}",
                "iconFilename": school_icon_fn,
                "count": 0,
            }
        schools_map[school_id]["count"] += 1

        club_names = loc_group(char_json, club_idx)
        char_names = {
            lang: str(char_json["name"][lang][name_idx] or key)
            for lang in ("en", "jp", "kr", "zh_cn", "zh_tw", "pinyin")
        }

        avatar_fn = resolve_avatar(entry, avail_avatars)
        if not avatar_fn:
            raise RuntimeError(f"Could not resolve avatar for CharID_{cid} ({key})")
        avatar_downloads.append(avatar_fn)

        sets.sort(key=lambda s: (creator_rank.get(s["cfid"], 99), s["folder"]))
        total_sprites = sum(s["count"] for s in sets)

        by_creator = collections.Counter()
        for s in sets:
            by_creator[s["cfid"]] += s["count"]
        creator_ids = [cid_key for cid_key, _ in by_creator.most_common()]

        characters.append({
            "cid": cid,
            "key": key,
            "names": char_names,
            "schoolId": school_id,
            "clubNames": club_names,
            "avatar": f"assets/avatars/{avatar_fn}",
            "totalSprites": total_sprites,
            "creatorIds": creator_ids,
            "sets": sets,
        })

    characters.sort(key=lambda ch: (-ch["totalSprites"], ch["cid"]))

    schools = sorted(
        [
            {k: v for k, v in s.items() if k != "iconFilename"}
            for s in schools_map.values()
        ],
        key=lambda s: (-s["count"], s["id"]),
    )

    catalog = {
        "meta": {
            "totalSprites": sum(c["totalSprites"] for c in characters),
            "totalCharacters": len(characters),
            "totalSets": sum(len(c["sets"]) for c in characters),
            "totalCreators": len(creators),
            "upstream": {
                "name": "MoeTalk",
                "author": "ggg555ttt",
                "avatar": upstream_avatar,
                "github": "https://github.com/ggg555ttt/MoeTalk",
                "gitlab": "https://gitlab.com/ggg555ttt/MoeTalk",
                "bilibili": "https://space.bilibili.com/13973390",
                "tieba": "https://tieba.baidu.com/home/main?id=tb.1.d2d4f09b.LxF8uVhDXtkxCW64CyB4PQ",
                "mollutalk": "https://github.com/Raun0129/MolluTalk",
            },
        },
        "creators": creators,
        "schools": schools,
        "characters": characters,
    }

    catalog_path = os.path.join(PUBLIC_DIR, "data", "catalog.json")
    os.makedirs(os.path.dirname(catalog_path), exist_ok=True)
    with open(catalog_path, "w", encoding="utf-8") as f:
        json.dump(catalog, f, ensure_ascii=False, separators=(",", ":"))
    print(f"Wrote {catalog_path} ({os.path.getsize(catalog_path):,} bytes)")

    # Collect downloads: vendor + UI + fonts + schools + 149 avatars
    tasks = [
        (FFLATE_URL, os.path.join(PUBLIC_DIR, "vendor", "fflate.min.js")),
        (f"{RAW_BASE}/MoeData/Fonts/Blueaka.woff2", os.path.join(PUBLIC_DIR, "assets", "fonts", "Blueaka.woff2")),
        (f"{RAW_BASE}/MoeData/Ui/hexa_back_01.webp", os.path.join(PUBLIC_DIR, "assets", "ui", "hexa_back_01.webp")),
        (f"{RAW_BASE}/MoeData/Ui/Popup_Img_Deco_0.webp", os.path.join(PUBLIC_DIR, "assets", "ui", "Popup_Img_Deco_0.webp")),
    ]
    for s in schools_map.values():
        fn = s["iconFilename"]
        tasks.append((f"{RAW_BASE}/MoeData/Ui/School/{fn}", os.path.join(PUBLIC_DIR, "assets", "schools", fn)))
    for fn in sorted(set(avatar_downloads)):
        tasks.append((f"{RAW_BASE}/GameData/BLDA/Char/{fn}", os.path.join(PUBLIC_DIR, "assets", "avatars", fn)))

    stats = collections.Counter()
    with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:
        futs = {pool.submit(download_file, url, dst): (url, dst) for url, dst in tasks}
        for fut in concurrent.futures.as_completed(futs):
            status = fut.result()
            stats[status] += 1

    print(f"Assets ready: {dict(stats)} (total {len(tasks)})")


if __name__ == "__main__":
    main()
