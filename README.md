<div align="center">

<img src="./public/assets/ui/favicon.jpg" alt="Kivotos Expression Archive Emblem" width="84" style="border-radius: 50%;" />

# Kivotos Expression Archive

**蔚蓝档案 非官方拓展表情差分归档站 · 블루 아카이브 비공식 확장 표정 아카이브 · 非公式拡張表情差分アーカイブ**

[![Live Site](https://img.shields.io/badge/Live_Demo-Cloudflare_Pages-00AEEF?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://kivotos-unofficial-expressions.pages.dev)
[![Sprites](https://img.shields.io/badge/Sprites-68%2C670-128AFA?style=for-the-badge)](#creators)
[![Students](https://img.shields.io/badge/Students-145-3AD1FF?style=for-the-badge&logoColor=white)](#creators)
[![Creators](https://img.shields.io/badge/Community_Creators-11-FF6B9D?style=for-the-badge)](#creators)
[![Languages](https://img.shields.io/badge/i18n-EN_%7C_JP_%7C_KR_%7C_简_%7C_繁-34D399?style=for-the-badge)](#features)
[![License](https://img.shields.io/badge/License-MIT-0F172A?style=for-the-badge)](./LICENSE)

A **Schale Daylight Glass** web archive, 5-language search index, and lossless PNG/ZIP exporter for **68,670 fan-made *Blue Archive* expression sprites** across **145 students** by **11 Chinese community creators**, curated from [MoeTalk](https://github.com/ggg555ttt/MoeTalk).

**[🚀 Open Live Archive → `kivotos-unofficial-expressions.pages.dev`](https://kivotos-unofficial-expressions.pages.dev)** · **[𝕏 Contact Maintainer `@cabal312512_`](https://x.com/cabal312512_)**

<br />

<img src="./public/assets/ui/og-preview.jpg" alt="Kivotos Expression Archive UI Preview" width="880" />

</div>

---

## 📖 Overview / 项目简介

- **English**: Built for global *Blue Archive* content creators (YouTube, X/Twitter, TikTok, Reddit, MomoTalk stories) to quickly search expressions across **5 languages**, compare variants side-by-side, convert `.webp` to transparent `.png` right inside the browser, and copy formatted creator attribution in one click.
- **简体中文**：专为全球《碧蓝档案》二创创作者打造的轻量高效差分检索与导出站。收录来自 11 位中文社区原作者的 **145 位学生、68,670 张非官方拓展差分**，免登录、纯浏览器端无损转透明 PNG / 一键打包 ZIP，并默认自带清晰署名模板，方便全球玩家认识并支持原作者。

---

<a id="features"></a>

## ✨ Features / 核心特性

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🧊 Schale Daylight Glass UI</h3>
      <ul>
        <li>Crisp frosted daylight cards with animated Kivotos halo rings, <code>Blueaka.woff2</code> display typography, and 3D spotlight tilt cards.</li>
        <li><strong>Interactive 3D Hinged Stage</strong>: Pull-up drawer splitter smoothly folds the preview stage away to expand the thumbnail grid on mobile &amp; desktop.</li>
        <li><strong>Onboarding Hint System</strong>: First-time luminous flash + non-intrusive frosted bubbles guide new visitors on language selection, variant set switching, and stage folding.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>⚡ Zero-Lag Mobile &amp; Virtual Grid</h3>
      <ul>
        <li><strong>Keyed Virtual Scrolling</strong>: Effortlessly browses students with up to <strong>2,878 sprites</strong> using layout-isolated cell reuse.</li>
        <li><strong>Buttery Touch &amp; Effects</strong>: Single-frame coalesced splitter drag physics, mobile cardified creator table, and frame-rate-normalized dirty-rect confetti celebration (plus a rare <strong>5% "Panpakapan!"</strong> audio Easter egg).</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🎨 Instant Browser PNG &amp; ZIP Export</h3>
      <ul>
        <li><strong>Lossless WebP → Transparent PNG</strong> via HTML5 <code>&lt;canvas&gt;</code> (ready for Premiere, AE, Photoshop, CapCut).</li>
        <li><strong>1-Click Copy Transparent PNG</strong> directly to clipboard.</li>
        <li><strong>Set ZIP &amp; Basket Batch ZIP</strong> powered by <code>fflate</code>, automatically bundling a localized <code>CREDITS.txt</code> inside every ZIP archive.</li>
        <li><strong>Background Switcher</strong>: Transparent Checkerboard, Pure White, Chroma Green (<code>#00FF00</code>), and Deep Navy.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🌍 5-Language Edge IP Detection</h3>
      <ul>
        <li>Supports <code>English</code>, <code>日本語</code>, <code>한국어</code>, <code>简体中文</code>, and <code>繁體中文</code> across UI, school tabs, search keywords, mood tags, and copyright modals.</li>
        <li>Primary language detection uses Cloudflare's zero-cost <code>/cdn-cgi/trace</code> with fallback to the standalone Worker edge API (<code>worker/src/geo.js</code>), defaulting to Korean <code>kr</code> in legacy config or Japanese <code>jp</code> when undetected.</li>
        <li>Every download displays a 1-click English attribution snippet with links back to the original creator.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🛡️ Active CDN Edge Caching & Auto-Failover (r2.dev Retired)

The frontend connects to an edge-cached **Cloudflare R2** custom domain first and includes a probe-backed client-side circuit breaker across five active tiers. The former direct `r2.dev` tier was retired after the Nov 2026 anti-abuse hardening and is kept as a display-only row in the in-app route console:

```mermaid
flowchart LR
    U["🌐 Visitor Browser\n(CDN: Auto)"] -->|"Tier 1 · Edge Cached (HIT)"| T1["⚡ Custom R2 Edge CDN\nCloudflare Cache-Backed Origin"]
    T1 -.->|"Health Probe Fails\n(Domain Expired / 5xx)"| T3["📦 Self-Hosted Mirror\nTier 3 · jsDelivr"]
    T3 -.->|"Probe Fails"| T4["🐙 Self-Hosted Mirror\nTier 4 · GitHub Raw"]
    T4 -.->|"Probe Fails"| T5["📦 Upstream MoeTalk\nTier 5 · jsDelivr"]
    T5 -.->|"Probe Fails"| T6["🐙 Upstream MoeTalk\nTier 6 · GitHub Raw"]
    T2["🚫 pub-...r2.dev · Tier 2 (retired, display-only)"]

    style T1 fill:#e0f4ff,stroke:#00aeef,stroke-width:2px,color:#0b2545
    style T2 fill:#f1f5f9,stroke:#cbd5e1,stroke-width:1.5px,color:#64748b
    style T3 fill:#f3f9ff,stroke:#3ad1ff,stroke-width:1.5px,color:#0b2545
    style T4 fill:#f8fafc,stroke:#64748b,stroke-width:1.5px,color:#0f172a
    style T5 fill:#f8fafc,stroke:#94a3b8,stroke-width:1.5px,color:#0f172a
    style T6 fill:#f1f5f9,stroke:#94a3b8,stroke-width:1.5px,color:#0f172a
```

- **Integrity Guards**: The retired direct `r2.dev` route no longer participates in failover. WAF blocks cache-busting query strings and hotlinking, and `POST /api/downloads` is same-origin validated + rate limited.
- **Self-Hosted Mirror First**: Tiers 3–4 serve this project's own 68,670-sprite GitHub mirror (`cabal312512/kivotos-expressions-mirror`) before any upstream fallback, keeping the archive stable even if the upstream MoeTalk repository is restructured.
- **Isolated 404 Protection**: A single missing sprite triggers fallback only for that request without falsely switching the entire site; if an entire origin fails the lightweight CORS health probe (`CFID_6/CharID_104/0.webp`), `autoTierIdx` atomically advances across **preview stage**, **virtual grid**, **PNG export**, and **ZIP packaging**.
- **Offline Safeguard**: Brief client-side offline blips where all active sources fail leave `autoTierIdx` untouched so the app stays on the fastest tier once connectivity returns.

---

<a id="creators"></a>

## 🎨 Community Creators (11 位原作者致谢)

> **Usage Rights Notice**: All 68,670 fan-made expression sprites belong to the 11 Chinese community creators below. Non-commercial fan works (videos, MomoTalk stories, memes) are welcome with clear attribution; **commercial resale, paid packs, and generative AI training are prohibited**.

| CFID | Creator (Live) | Former / Alias | Sprites | Students | Homepages |
|---|---|---|---:|---:|---|
| `CFID_6` | **人名or朽神RM** | 朽神氵人名 | 61,697 | 131 | [Bilibili ↗](https://space.bilibili.com/31541520) · [X ↗](https://x.com/RMorXS) |
| `CFID_10` | **MiMi黑巧芭菲电台** | 栗子味面包的TE工坊 | 3,384 | 19 | [Bilibili ↗](https://space.bilibili.com/3546791131745163) |
| `CFID_1` | **-Velstadt-** | Velstadt- / YunlGo- | 1,917 | 34 | [Bilibili ↗](https://space.bilibili.com/12171325) · [Tieba ↗](https://tieba.baidu.com/home/main?id=tb.1.dab25569.tTQcu91BN6o2ExQyQxr5KA) |
| `CFID_4` | **巴啦啦小凉蛋** | — | 894 | 25 | [Bilibili ↗](https://space.bilibili.com/249137912) |
| `CFID_2` | **女仆优香** | Maid yuuka / 贴吧: 近坊晨赌哭彤2f | 245 | 8 | [Bilibili ↗](https://space.bilibili.com/522341749) · [Tieba ↗](https://tieba.baidu.com/home/main?id=tb.1.9312ac00.QCOj-TpTukWX9YjgQ6yJdQ) |
| `CFID_11` | **-\_Recall\_-** | — | 168 | 2 | [Bilibili ↗](https://space.bilibili.com/1153309115) |
| `CFID_8` | **輪ゴム** | — | 125 | 3 | [Bilibili ↗](https://space.bilibili.com/14990318) |
| `CFID_3` | **小沫不是末** | — | 99 | 2 | [Bilibili ↗](https://space.bilibili.com/1611507597) |
| `CFID_7` | **风来屿** | — | 80 | 2 | [Bilibili ↗](https://space.bilibili.com/1842504515) |
| `CFID_9` | **如墨 (@RuRumor999)** | rumumu99 | 58 | 1 | [X (Twitter) ↗](https://x.com/RuRumor999) |
| `CFID_0` | **Bocchi138** | Tieba: Dame😢 | 3 | 1 | [Tieba ↗](https://tieba.baidu.com/home/main?id=tb.1.152bee5a.BxDLty5yCWTVdLrqLpjbpA) · [Bilibili ↗](https://space.bilibili.com/37374196) |

### 🙏 Upstream Open-Source Attribution

- **MoeTalk** by `ggg555ttt`: [GitHub](https://github.com/ggg555ttt/MoeTalk) · [GitLab](https://gitlab.com/ggg555ttt/MoeTalk) · [Bilibili](https://space.bilibili.com/13973390) · [Tieba](https://tieba.baidu.com/home/main?id=tb.1.d2d4f09b.LxF8uVhDXtkxCW64CyB4PQ)
- Derived from **MolluTalk** by `Raun0129`: [GitHub](https://github.com/Raun0129/MolluTalk)

---

## 📁 Project Structure

```text
kivotos-unofficial-expressions/
├─ LICENSE                  # MIT License (application code) & asset IP notice
├─ README.md                # Project documentation
├─ HANDOVER.md              # Deployment & maintenance handover guide
├─ package.json             # NPM convenience scripts & project metadata
├─ wrangler.toml            # Cloudflare Pages config + D1 binding (STATS_DB)
├─ .gitignore               # Excludes local caches, wrangler state, logs & token files
├─ shared/
│  └─ valid_sprites.js     # Generated 357-set / 68,670-sprite whitelist (imported by Worker & tests)
├─ worker/                  # Standalone Cloudflare Worker (ba-api.somethingnicehere.com)
│  ├─ wrangler.toml         # Worker config (workers_dev=false, preview_urls=false, D1 binding)
│  └─ src/
│     ├─ index.js           # Unified router (/api/geo, /api/likes, /api/downloads, /api/download)
│     ├─ cors.js            # Strict Origin/Referer/CORS allowlist & JSON response helper
│     ├─ geo.js             # Edge IP country -> EN / JP / KR / ZH_CN / ZH_TW
│     ├─ likes.js           # Per-sprite likes (D1 + edge cache + rate guard)
│     ├─ downloads.js       # Global cumulative export counter (D1 + edge cache + rate guard)
│     └─ download.js        # Attachment proxy for in-app WebViews
├─ scripts/
│  ├─ build_catalog.py      # Rebuilds public/data/catalog.json & refreshes UI assets
│  ├─ sync_r2.py            # Resumable incremental sprite upload to Cloudflare R2 (dry-run by default)
│  ├─ update_catalog.py     # Offline catalog.json recalculator (no network, dry-run by default)
│  ├─ telemetry_lights.test.js # Node regression test for the four telemetry lights (20 assertions)
│  └─ dev_server.py         # Zero-dependency local static & sprite proxy server (port 8080)
└─ public/                  # Deployable static output directory (183 files, ~10.55 MB)
   ├─ _headers              # Cache-Control & security headers for Cloudflare Pages
   ├─ index.html            # Single-page daylight UI shell
   ├─ css/style.css         # Schale Daylight Glass styling & responsive Bottom Sheet layouts
   ├─ js/app.js             # Virtual grid, 5-tier active CDN failover, PNG/ZIP exporter & i18n
   ├─ vendor/fflate.min.js  # In-browser zero-overhead ZIP builder
   ├─ data/catalog.json     # Indexed metadata for 145 students, 357 sets & 68,670 sprites
   └─ assets/               # Blueaka.woff2, school icons, creator & student avatars, audio
```

---

## 🚀 Local Preview & Deployment

### Local Development (Python 3 · Zero External Packages)

```bash
# Optional: regenerate catalog.json and refresh static avatars/icons from upstream metadata
python scripts/build_catalog.py

# Start local dev server (serves ./public + /api/geo + optional local sprites on http://127.0.0.1:8080)
python scripts/dev_server.py
```

### Deploy to Cloudflare Pages / Static Host

- Publish directly from `public/` (`183` static files, `~10.55 MB` total — no build step required).
- Publish `public/` as a **100% pure-static Cloudflare Pages site** (`183` static files, `~10.55 MB` total — no build step and no `functions/` bundle required).
- Dynamic APIs (`/api/geo`, `/api/likes`, `/api/downloads`, `/api/download`) run separately from `worker/` as a standalone Cloudflare Worker (`kivotos-archive-api` on `https://ba-api.somethingnicehere.com`, behind Zone WAF with `workers_dev = false` and `STATS_DB` D1 binding). Likes and the cumulative counter degrade gracefully if the API Worker is unavailable, while browsing and export keep working.
- If a public R2 bucket URL is ever re-enabled, point the retired display-only Tier 2 at it before loading `js/app.js` via `window.R2_PUBLIC_URL = "https://your-r2-domain.example.com"`.

---

## ⚖️ License & Creator Contact

- **Source Code**: Website UI, edge function, and Python helper scripts are licensed under the [**MIT License**](./LICENSE).
- **Creator Rights & Removal**: This archive was created purely out of appreciation to help global *Blue Archive* fans discover and credit community artists. If hosting your sprites causes any concern, inconvenience, or copyright issue, please contact **[@cabal312512_](https://x.com/cabal312512_)** on X (Twitter) — credits will be updated or works removed immediately without friction.
- **Official IP**: *Blue Archive* characters, names, and school emblems are copyrights & trademarks of **NEXON Games** & **Yostar**. This is an unofficial, non-profit fan archive.
