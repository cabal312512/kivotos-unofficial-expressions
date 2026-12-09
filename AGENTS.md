# AGENTS.md — 接手工作手册 / 状态台账

> **这份文件是什么**：本项目（Kivotos Expression Archive）的「一页速览 + 操作手册 + 状态日志」。
> 每次接手先读本文件，再读 [HANDOVER.md](./HANDOVER.md)（部署细节与 UI 禁忌的原始来源）。
> **每次收尾必须回来更新「9. 状态日志」与变化过的数字/版本。**
> 首次建立：2026-11-21（接手巡检，只读核查，未改动任何其他文件）。

---

## 0. 一分钟速览

- **是什么**：《碧蓝档案》非官方**表情差分归档站**。100% 纯静态 Pages 前端 + 独立 WAF 保护 API Worker（`ba-api.somethingnicehere.com`）+ D1，6.8 万张 WebP 走多级 CDN 容灾（r2.dev 层已于 2026-11-21 退役，实际自动链路 5 层）；浏览器内无损转透明 PNG、打包 ZIP。
- **线上**：<https://kivotos-unofficial-expressions.pages.dev/>（纯静态 Cloudflare Pages `kivotos-unofficial-expressions`，`uses_functions=false`）+ API <https://ba-api.somethingnicehere.com>（Worker `kivotos-archive-api`，`workers_dev`/`preview_urls` 已关）
- **仓库**：`cabal312512/kivotos-unofficial-expressions`（本目录，**已设为 private**），外加独立全量图床镜像仓库 `cabal312512/kivotos-expressions-mirror`
- **规模**：69,299 张差分 / 145 名角色 / 359 个差分组 / 11 位作者 / 13 个学校 / 6 种语言（EN·JP·KR·ID·简·繁）
- **技术形态**：无构建、无框架、无 CI；本地有 `npm test`（`scripts/run_tests.js` 运行 9 套件 565 项断言，含 `invariants.test.js`）。前端 = `public/`（纯静态，原生 `<script type="module">`）；后端 = `worker/src/*.js` 独立 API Worker + `shared/valid_sprites.js` 白名单（原 `functions/` 已删除）。

---

## 1. 路径地图

| 位置 | 作用 | 备注 |
|---|---|---|
| `F:\TEST\Kivotos-Expression-Archive` | 主站仓库（本目录） | 部署源 = `public/` |
| `F:\TEST\kivotos-expressions-mirror` | 独立全量图床镜像仓库 | 68,406 个 `.webp`；CFID_5 已删除；11-23/24 累计剔除 `211 + 11 + 42` 张疑似官方外观图片（提交 `9244b2dd6` / `28d919bbd` / `ef6665f72`） |
| `F:\TEST\MoeTalk_BA_Faces` | 本地差分源数据 | `按角色\`、`索引.csv`（68,027 条，已同步剔除 `211 + 11 + 42` 条） |
| `F:\TEST\MoeTalk_BA_Faces\_meta` | 上游元数据 + 凭据 | `Char.json` / `CharFaceInfo.json` / `CustomFaceAuthor.json` / `files.json`（68,624 条，含 CFID_5 的 218） |
| `F:\TEST\MoeTalk_BA_Faces\_meta\cf_api_token.txt` | **Cloudflare API Token** | 只读引用，**禁止**写入仓库、日志或回复 |
| `.cache\`（gitignored） | 本机临时工作区 | `r2_done.txt`（68,406 条已上传 R2 清单）、`removed_official_211/`、`removed_official_11/`、`removed_official_42/`、`backup-20261124-b43/`、`tools\node_modules\wrangler`(4.163.0) |
| `.cache\backup-20261121\` | 2026-11-21 修缮前基线 | README / app.js / index.html / style.css / AGENTS.md 原始副本 + anchor commit `eee3c1c`；另有 `backup-20261121-b2\`（灯改前三个前端文件） |
| `AGENT-WORKLOG.md` | 交接变更流水（每次改动追加一条） | 与 `AGENTS.md` 配套：手册 = 当前状态，worklog = 变更历史 |
| `public\` | 唯一 Pages 纯静态产物 | 183 个文件，约 10.55 MB（含 `_headers`，零 Functions） |
| `worker\` | 独立 API Worker（`kivotos-archive-api`） | `wrangler.toml` + `src/{index,cors,downloads,likes,download,geo}.js`；绑定 `ba-api.somethingnicehere.com` |

---

## 2. 架构（三层，别混）

**① 静态前端（`public/`）** —— 看图和导出 100% 不依赖后端
- `index.html`：骨架 + 顶栏 4 灯胶囊 + 6 层图床控制台 + 下载/遥测浮层 + 多模态窗；预加载 `Blueaka.woff2` 与 `data/catalog.json`，以 `<script type="module">` 加载 `js/app.js`、以 `js/seasonal/christmas-loader.js` 按日期窗口（12/1–12/28）按需加载圣诞模块
- `css/style.css`：Schale Daylight Glass 风格、响应式 Bottom Sheet、桌面端容器 `contain` 与纯合成层动画
- `js/app.js` + `js/modules/*.js`（零构建原生 ES Modules）：主入口 `app.js`（~174 KB）+ `modulepreload` 预载 `modules/{i18n,telemetry}.js` + 按需懒加载 `modules/{changelog,credits-content,cdn-meta,celebration,particles}.js`；同步浏览器语言检测（`navigator.languages`，默认 `en`）、虚拟滚动网格（LRU 预载 + 离屏释放）、5 层自动 CDN 降级、4-slot PNG Canvas 池、按需 `fflate.min.js` 流式 ZIP、按需 `data/labels.json`（含失败可重试与切组水合）
- `vendor/fflate.min.js`：浏览器端流式 ZIP（按需懒加载，不首屏阻塞；不要随意升级/替换）
- `data/catalog.json` + `data/labels.json`：`catalog.json`（~103 KB）仅内联默认首屏 `CFID_1/CharID_175` 标签（零 CLS），其余 71 组标签拆入 `labels.json`（~81 KB）由 `ensureSetLabels()` 按需拉取；`update_catalog.py --apply` 自动同步生成两份文件与 `shared/valid_sprites.js`
- `CHANGELOG_ENTRIES`（`app.js` 内，最新在最上）：胶囊日期自动取**最新条目**；「新增差分」的那一行写成 `{ text: "…", red: true }` → 弹窗里红字 + 最新一天该行左侧琥珀圆点 0.26s 快闪，胶囊左侧琥珀点同速闪烁（**不再整颗胶囊双闪**）；若最新条目没有红字，胶囊自动恢复普通样式（纯 CSS 动效，`prefers-reduced-motion` 下自动关闭）

**② 边缘后端（`worker/src/*.js` + `shared/valid_sprites.js`，自定义域 `ba-api.somethingnicehere.com`）**
- `worker/wrangler.toml`：`name = "kivotos-archive-api"`、`workers_dev = false`、`preview_urls = false`、自定义域 `ba-api.somethingnicehere.com`、绑定 D1 `STATS_DB`。原 `functions/` 目录已删除，使 `*.pages.dev` 100% 纯静态。
- `worker/src/cors.js`：精确 Origin / Referer 校验、恒定输出 `Vary: Origin` 与 `Strict-Transport-Security`、提供 `cacheOriginFor(request)`（避免 `.local` 伪域触发 Edge Cache 5xx）、`runInBackground(ctx, promise)` 与流式限长 `readBoundedJson()`。
- `shared/valid_sprites.js`（由 `scripts/gen_valid_sprites.py` 从 `catalog.json` 生成）：精确到 `CFID_x/folder -> count + VALID_SPRITE_SKIPS` 的 **359 组 / 69,299 路径白名单**（含前导零拒绝与稀疏缺口过滤）；`update_catalog.py --apply` 会自动同步重建。
- `geo.js`：`request.cf.country` / `Accept-Language` → 语言；未知地区默认 `en`；`Cache-Control: private, max-age=300` + `Vary: Origin, Accept-Language`（线上前端已改为同步读 `navigator.languages`，不再在首屏请求 `/api/geo` 或 `/cdn-cgi/trace`）。
- `likes.js`：单差分点赞，D1 `sprite_likes` + 真域名 Edge Cache（`ctx.waitUntil` 异步写/删，GET 20s 缓存，`!db` 返回 `no-store`）+ 边缘限流；POST 强制允许 Origin 校验。
- `downloads.js`：全站累计导出计数，D1 `site_counters` + 真域名 Edge Cache（`ctx.waitUntil`）；POST 严检 `typeof delta === "number"`、单次上限 `5000`（覆盖优香单组 2,874）+ Origin 校验 + 60 次/分/IP 限流。
- `download.js`：App 内嵌浏览器附件代理；白名单前置、非 OK 上游取消响应体、拒绝非 `image/*` 200 响应、保留 `Content-Length`、修复纯非 ASCII 文件名回退、`cf.cacheTtlByStatus`（200 缓 7d / 404 缓 60s / 5xx 不缓）。
- ⚠️ HEAD 行为因接口而异：`/api/geo`、`/api/download` 返回 200；`/api/likes`、`/api/downloads` 返回 405。健康检查一律用 GET
- ℹ️ Cloudflare 免费版 Cache Rules **不会在 Worker Custom Domain 之前执行**（实测无 `CF-Cache-Status`），因此由 Worker 内部 `caches.default` 保护 D1 读配额，由 Zone WAF 规则 4–5 在入口层先于 Worker 拦截恶意请求。

**③ 图床链路（`app.js` 中 `AUTO_CDN_TIERS`，实为 6 层）**
1. `r2_cdn`：`ba-cdn.somethingnicehere.com`（R2 + 自定义域 + 边缘缓存）← 默认主链路
2. `r2`：`pub-…r2.dev`（**已退役**：2026-11-21 防刷加固关闭 r2.dev 公共访问后，该层已从自动降级链路移除；控制台仍保留展示但不可选，前端外观未变）
3. `mirror_jsdelivr`：自建镜像走 jsDelivr
4. `mirror_github`：自建镜像走 GitHub Raw
5. `jsdelivr`：上游 MoeTalk 走 jsDelivr
6. `github`：上游 MoeTalk 走 GitHub Raw
- 探针 = `CFID_6/CharID_104/0.webp`；单文件 404 只做逐文件回退，整源失败才推进 `autoTierIdx`；离线时不推进。
- 路径规则：`{CFID_n}/{CharID_x[-suffix]}/{idx}.webp`

---

## 3. 线上基础设施实况（2026-11-23 18:38 +08 实测，下次直接对比）

| 项 | 实测值 |
|---|---|
| 线上 HTML | 200；`style.css?v=20261123-12`、`app.js?v=20261123-12`；顶部简介 5 语 `heroDesc` 正常颜色括号补充及「3. 官方版权免责声明」4 语第 2 段统一调整为「和官方的外观一致的图片」（英/日/韩/繁对应同步）（**已部署，与本地一致**） |
| Pages 最新生产部署 | 部署 `5a581bef`（`uses_functions=False` 纯静态，版本 `20261123-12`）；共 16 个纯静态部署（`previews_left=0`）；`/api/downloads` 返回 HTML fallback 零 Function 消耗 |
| 独立 API Worker | **全账号唯一 Worker** `kivotos-archive-api`（Version `f1e3f2f6-b6b6-40eb-a1ba-763c35299b34`），绑定 `https://ba-api.somethingnicehere.com`；`workers.dev` 与 `preview_urls` 关闭；D1 `STATS_DB` 正常绑定 |
| Zone WAF & 传输安全 | `somethingnicehere.com` 仅保留 `ba-cdn` 与 `ba-api` 两个子域记录；`http://ba-api` 与 `http://ba-cdn` 均 301 强制跳 HTTPS；**WAF 5/5 满配（Version 9）**：`ba-cdn` 合并非 GET/HEAD/OPTIONS + `?query` + 爬虫 UA 为规则 #1、保留第三方 Referer 防盗链为规则 #2、新增规则 #3 **强制路径白名单**（`CFID_0..4/6..11` 的 `/CharID_*.webp` 且禁 `..`/`//`/`%`，直接在边缘 403 挡掉随机路径与 `CFID_5`）；`ba-api` 规则 #4/#5 不变 + `ba-cdn` 限速 600 req/10s + **新增 Zone Cache Rule（`4133a496`，v4）** 强制 `ba-cdn` 忽略查询参数、`200` 缓 1 年、`404` 缓 24h、`5xx` 不缓存 |
| 仓库同步 | 线上部署代码提交 `886f060`（批次 35 / 误混入图片表述改写为「和官方的外观一致的」），核心静态产物 SHA256 与本地逐字节一致；本地 `main` 含随后的文档同步提交 |
| D1 累计导出 | **302,496**（2026-11-23 16:57 via `ba-api/api/downloads` 实测，`source: d1`） |
| D1 点赞明细 | `sprite_likes` 共 **516** 条记录 / 累计 **640** 次点赞（单图 min `1`、max `17`，`likes <= 0` 为 `0` 条；全部 516 条键经 `valid_sprites.js` 白名单交叉校验 **0 条异常/孤立路径**） |
| 静态资源与 CDN | `catalog.json` = **145 角色 / 357 组 / 68,448 差分 / 11 作者 / 13 校徽**（与 `valid_sprites.js` 1:1 一致）；主源 `ba-cdn` 与镜像抽样均 `200`，已剔除旧路径返回 `404`（Edge Cache 已 purge），退役 `r2.dev` 返回 `401` |
| 点赞接口 | 200；假路径/越界/多余 query/超大包体均 400；`http://` 非本地 Origin/无 Origin POST 403；限流时优先读 Edge Cache |
| /api/geo & trace | `pages.dev/cdn-cgi/trace` 200（`loc=JP`）；`ba-api/api/geo` GET/HEAD 200（外域 Origin 403、`?junk=1` 400、POST 405） |
| R2 | bucket `kivotos-expressions`；自定义域 `ba-cdn.somethingnicehere.com` 已启用；`r2.dev` 公共访问**已关闭** |
| 自定义域 CDN | 抽样 `CF-Cache: HIT`，`Cache-Control: immutable` 1 年；WAF 防盗链精确/`ends_with`；**`ba-cdn` 限速 600 req/10s** |
| Zone | `somethingnicehere.com` active（zone `3a83eae357357e65132ff4dee1508211`） |
| 图床抽样 | `ba-cdn` 样图 `CFID_6/CharID_104/0.webp` 200；伪造 Referer 403；`r2.dev` 401（已关闭） |
| 线上与本地产物 | 首页 + `style.css` + `app.js` + `catalog.json` 的 SHA256 与本地**逐字节一致**（部署后复核） |
| 镜像仓库 | 68,670 文件 / 1,143,949,370 B；11 个 CFID 目录 |
| 本地源 | `_meta/files.json` 68,888 条（含 CFID_5 的 218 → 有效 68,670，与站点自洽） |

---

## 4. 数据契约（改数据前必读）

- `catalog.json` 顶层：`meta` / `creators` / `schools` / `characters`（**不是** students）。
- 每角色：`cid`、`key`、`names{en,jp,kr,zh_cn,zh_tw,pinyin}`、`schoolId`、`clubNames`、`avatar`、`totalSprites`、`creatorIds`、`sets[]`。
- 每组：`cfid`、`folder`、`group`（默认/旧版/组N）、`count`、`skip`（可选数组，仅当目录存在被剔除导致的稀疏缺口序号时输出，前端通过 `getSetIndices(set)` 遍历有效序号而不重排后续文件名）、`labels{idx: 表情名}`（仅 CFID_1、CFID_4 有名字）。
- 自洽校验：`sum(角色 sets[].count) == meta.totalSprites == 68,448`；已实测通过。
- 增量更新（无新角色时）：改 `_meta/files.json` 后跑 `python scripts/update_catalog.py --apply`（离线、确定性；先不加 --apply 看 diff）。
- 生成脚本 `scripts/build_catalog.py` 内置 `EXCLUDED_CFIDS = {"CFID_5"}`，并会**联网重下**头像/校徽/字体，属高风险操作（见 §6）。
- 前端默认打开：`cid=175`、作者页签 `CFID_1`、第 35 张（`init()` 里硬编码）。

---

## 5. 标准工作流

### 5.1 改前端（99% 的需求）
```powershell
cd F:\TEST\Kivotos-Expression-Archive
git status --short                    # 先确认工作树干净
python scripts/dev_server.py          # 本地 http://127.0.0.1:8080（另开窗口，改完关掉）
node --check public/js/app.js         # 改过 app.js 必跑
```
- 任何 `public/css/style.css`、`public/js/app.js` 改动，**必须**同时把 `public/index.html` 里两处 `?v=` 改成同一个新版本号（格式 `YYYYMMDD-NN`，如 `20261121-03`）。
- 提交沿用英文祈使句风格：`git add <精确文件>` → `git commit -m "Add ... / Fix ..."` → `git push`。
- **不要** `git add .`（`public/data` 与素材改动要单独确认）。

### 5.2 部署（手动，纯静态 Pages 与独立 Worker 分别部署）
```powershell
$env:CLOUDFLARE_API_TOKEN = (Get-Content "F:\TEST\MoeTalk_BA_Faces\_meta\cf_api_token.txt" -Raw).Trim()
$env:CLOUDFLARE_ACCOUNT_ID = "170b42945c8a27a953e493f6ede010f7"   # 若提示缺 account
$env:PATH = "F:\TEST\Kivotos-Expression-Archive\.cache\tools\node_modules\.bin;$env:PATH"

# A) 部署纯静态 Pages（不含 functions）
cd F:\TEST\Kivotos-Expression-Archive
wrangler pages deploy public --project-name=kivotos-unofficial-expressions --branch=main --commit-dirty=false

# B) 如改动 worker/ 或 shared/valid_sprites.js，部署独立 API Worker（ba-api.somethingnicehere.com）
cd F:\TEST\Kivotos-Expression-Archive\worker
wrangler deploy --dry-run
wrangler deploy
```
- `.cache\tools` 里已装好 **wrangler 4.163.0**（优先用，避免 `npx` 拉到未知新版）；若被清空：`npm i --prefix .cache\tools wrangler@4`。
- `functions/` 已删除，Pages 不再编译任何 Functions；API 与 `STATS_DB` 绑定由 `worker/wrangler.toml` 独立管理。
- 部署前必须已 push，保证线上可回溯到 commit。

### 5.3 部署后验收（必做）
```powershell
# 1) 版本号与 Pages 纯静态回退是否生效（带 UA 防拦截）
$r = Invoke-WebRequest -Uri 'https://kivotos-unofficial-expressions.pages.dev/' -UserAgent 'Mozilla/5.0' -UseBasicParsing
[regex]::Matches($r.Content, '(style\.css|app\.js)\?v=([0-9A-Za-z_-]+)') | ForEach-Object { $_.Value }
(Invoke-WebRequest 'https://kivotos-unofficial-expressions.pages.dev/api/downloads' -UserAgent 'Mozilla/5.0' -UseBasicParsing).Headers['Content-Type']

# 2) 独立 Worker 动态接口（GET，需带合法 Origin/Referer）
$apiHeaders = @{ 'Origin' = 'https://kivotos-unofficial-expressions.pages.dev'; 'Referer' = 'https://kivotos-unofficial-expressions.pages.dev/' }
Invoke-RestMethod 'https://ba-api.somethingnicehere.com/api/downloads' -UserAgent 'Mozilla/5.0' -Headers $apiHeaders
Invoke-RestMethod 'https://ba-api.somethingnicehere.com/api/likes?path=CFID_6/CharID_104/0.webp' -UserAgent 'Mozilla/5.0' -Headers $apiHeaders
Invoke-RestMethod 'https://ba-api.somethingnicehere.com/api/geo' -UserAgent 'Mozilla/5.0' -Headers $apiHeaders

# 3) 主图床抽样
Invoke-WebRequest 'https://ba-cdn.somethingnicehere.com/CFID_6/CharID_104/0.webp' -UserAgent 'Mozilla/5.0' -Headers @{ 'Referer' = 'https://kivotos-unofficial-expressions.pages.dev/' } -Method Head
```
- 失败回滚：Pages 可通过控制台/API 回滚旧 deployment（注意若需恢复旧同源 API 才选带 Functions 的旧版）；Worker 可通过 `wrangler rollback` 或重新部署旧 commit 回滚。

### 5.4 重建 catalog（高风险，默认不做）
- 会连 GitHub 拉取上游元数据、重下 149 张头像与字体，可能改变 `catalog.json` 内容与素材。
- 执行前：确认工作树干净、`F:\TEST\MoeTalk_BA_Faces\_meta` 存在；执行后逐项 diff `catalog.json`（单行无法读 diff，用 Python 比对总数/差异项）。
- `npm run build:data` ≡ `python scripts/build_catalog.py`。
- **只新增差分、无新角色时**用离线版 `python scripts/update_catalog.py`（dry-run）→ `--apply`；它不联网、不重下素材，已用同一份 `files.json` 验证可逐字节复现现有 catalog（0 diff）。

### 5.5 R2 增量同步（只在新增差分时需要）
```powershell
cd F:\TEST\Kivotos-Expression-Archive
python scripts/sync_r2.py                                # 计划模式（只读）：68,670 / 已上传 68,670 / 待上传 0
python scripts/sync_r2.py --limit 5 --show-commands 5    # 演练：只打印将要执行的 wrangler 命令
$env:CLOUDFLARE_API_TOKEN = (Get-Content "F:\TEST\MoeTalk_BA_Faces\_meta\cf_api_token.txt" -Raw).Trim()
python scripts/sync_r2.py --apply --limit 5              # 先小批量真实上传
python scripts/sync_r2.py --verify 5                     # 主图床 HEAD 抽查
```
- 脚本只用 Python 标准库，直接 `node .cache\tools\node_modules\wrangler\bin\wrangler.js`（绕开 `.cmd` 引号问题）。
- 安全机制：**默认只读**；只有上传成功后才向 `.cache\r2_done.txt` **追加**一行（中断可续跑）；**永不删除**任何对象/清单；硬性跳过 `CFID_5`；`--check` 有待上传时退出码 1；`--only-file` 用于重试失败清单。
- ⚠️ **若将来新增全新作者 ID（如 `CFID_12` 及以上）**：同步更新 Zone WAF 规则 #3（`641ff12062d34b8799b776c6de16f917`）白名单中的 `"/CFID_xx/CharID_"` 前缀，否则新作者图床路径会被 WAF 返回 `403`。
- 当前真实状态：68,670 张全部已在 R2。2026-11-21 完成首次真实上传 597 张（`--limit 2` 验头确认 `image/webp` + immutable 缓存头后放量，失败 0）；期间修复隐藏 bug：`ThreadPoolExecutor` 漏 import（待上传 0 时不会触发，首次 apply 才暴露）。全量后清单曾漏记 1 条，重跑 `--apply` 自动补齐——断点续传按预期工作。

---

## 6. 红线 / 禁忌

1. **永不恢复 `CFID_5`**（218 个废弃文件，已从镜像仓库删除）。上游抓取、catalog 重建都必须排除。
2. **编码红线**：禁止用 PowerShell `Get-Content | Set-Content` 改写中文 UTF-8 文件（`index.html`、`app.js`、`style.css`、`catalog.json`）。用编辑器工具 / `write`、`edit`，或 Python 显式 `encoding='utf-8'`，或 Node `fs`。PowerShell 直接跑 Python 内联代码时注意引号转义，优先写临时脚本（放系统临时目录或 `.cache`）。
3. **不碰大二进制素材**：`public/assets/**`、`public/vendor/**` 除明确需求外不改；镜像仓库的 `.webp` 逐个校验后再动。
4. **不提交**：`.cache/`、`node_modules/`、token / OAuth 文件、wrangler 状态。`.gitignore` 已覆盖，别用 `git add -f`。
5. **版权与署名**：素材归 11 位作者，非商用；不得新增商用/付费/训练用途；未经明确要求不改作者署名、免责声明与「禁止商用」文案。
6. **UI 禁忌**（HANDOVER §3.5）：首页不放 `@cabal312512_` 作者胶囊；致谢公告栏不放爱心图标。
7. **外部写操作**（部署、push、R2/镜像上传、D1 写、删线上文件）默认先说明再执行；用户当次已明确授权则直接做。
8. **不打印 token**；不把 token 写进命令回显、日志、文档。
9. 改 `catalog.json` 后必须重新校验 `68,406 / 145 / 357 / 11` 四个总数。

---

## 7. 已知坑与待办（我核出来的，按优先级）

| # | 问题 | 影响 | 建议 |
|---|---|---|---|
| 7.1 | ~~文档漂移：README 写「4-Tier」~~ **已修复 2026-11-21**：README 改为 6 层链路图 + 4 个 Functions + 10.51 MB | — | 已处理（grep 无 `4-Tier`/`four tiers`/`10.32` 残留） |
| 7.2 | ~~jsDelivr `@main` 快照滞后~~ **已澄清 2026-11-21：是偶发 403，不是结构性问题**。同一 URL 复测 200（带 CORS，`max-age=604800`）；缺失路径正常 404；`data.jsdelivr.com` 同时段也 403 → 判定为解析层临时限流/抖动 | 单文件失败会自动逐层回退（`img.onerror` 与 `fetchSpriteBlob` 均走完 6 层），用户侧基本无感 | **不改代码**；若将来变成常态，再考虑去 `@main` / purge / 固定 commit |
| 7.3 | ~~R2 批量上传无脚本~~ **已补 2026-11-21**：`scripts/sync_r2.py`（见 §5.5）。已完成首次真实上传（597 张，失败 0） | 新增差分时按 §5.5 小批量起 | 先用 `--limit` 验头 → 再全量；清单漏记会由重跑自动补齐 |
| 7.4 | `_meta/cf_r2_status.json` 里 `buckets: []` **是假阴性**（该 OAuth scope 不含 r2），不是 bucket 不存在 | 容易误判基础设施 | 判断 R2 一律用 API `/r2/buckets` 或实测 URL |
| 7.5 | HEAD 行为**因接口而异**：`/api/geo`、`/api/download` 的 HEAD 返回 200；`/api/likes`、`/api/downloads` 返回 405 | HEAD 健康检查会误报 | 统一用 GET 探活 |
| 7.6 | ~~遥测胶囊 CDN / NET 两灯恒为 OK~~ **已修复 2026-11-21**：4 灯全部真实信号（FNC=共享请求结果、DB=persisted/source、CDN=tierHealth、NET=RTT+online），且共用一次请求、弹层 60s 缓存 | 现在可把 4 灯当真实状态用 | 若改探针口径，先跑 `node scripts/telemetry_lights.test.js`（20 断言） |
| 7.7 | 无构建、无 CI；有本地 Node 测试脚本（`scripts/*.test.js`，手动运行，含 UI 直角面板/CSS 完整性守卫）；`app.js` 单文件 5,662 行 | 回归风险靠人工 | 改动小步化：每次只动一个功能块 + 跑测试脚本 + 本地/线上抽样验证 + 更新版本号 |
| 7.8 | 下载计数口径 = 导出次数累计（含 ZIP 内张数），非访客数 | 指标易被误读 | 对外表述统一为「累计导出」 |
| 7.9 | `.cache\` 内有历史残留（chrome 配置、debug json、npm 缓存等） | 占空间/易混淆 | 清理前确认无引用；清理不影响仓库 |
| 7.10 | `CHANGELOG_ENTRIES` 是手写 6 语数组（11-26 已新增印尼语） | 发版忘记更新会显示旧日志 | 后续照旧：有面向用户的改动时同步加一条（6 语齐全） |
| 7.11 | **上游更新识别口径**：只认 `GameData/BLDA/Version/Version.json`（数据版本）；`MoeData/Version/Version.json`（App 版本）可能长期不变；GitHub 提交信息可能只是一个 `.`；GitLab 已停更；`moetalk.xiyihan.cn` 是旧快照 | 容易误判「上游没更新」 | 先比数据版本 → 再 diff `Char.json` 找新增页 → 按「页面首字段=目录后缀、第二字段+1=张数」定位目录与数量 |
| 7.12 | **R2 + API 全链路防刷架构（2026-11-22 第二批已落地）**：zone `somethingnicehere.com` 现已用满 **5/5 条免费自定义 WAF 规则**（规则 1–3 护 `ba-cdn`：脚本/空 UA、盗链、query 拦截；规则 4–5 护 `ba-api`：脚本/空 UA、伪造 Referer、未知路径、非 GET/POST/OPTIONS 及无/跨域 Origin 的 POST）+ 1 条限速（`ba-cdn` 每 IP 600 req/10s）；`r2.dev` 公共访问与 Worker `workers.dev`/`preview_urls` 均已关闭；Pages 已移除 `functions/` 实现 **100% 纯静态**。Cloudflare 免费 Zone Cache Rules 不会在 Worker Custom Domain 前生效，GET 由 Worker 内 `caches.default` 缓冲。预算提醒（$1）Cloudflare 无公开 API，仍需在 Dashboard → Billing → Billable Usage → Budget alerts 手动创建（**唯一未完成的手动待办**）。 | 防 `pages.dev` 裸奔刷配额、防 cache-busting 刷 R2 账单、防盗链、防脚本扫图与伪造请求 | **图片 URL 以后绝对不能加 query 参数**，否则会被 WAF 403；`r2.dev` 与 `workers.dev` 保持关闭；改 WAF 规则前先看 `.cache/zone-security-backup/*_waf_batch2_final.json`（已占满 5/5 配额，新增规则须合并旧规则） |

---

## 8. 我的工作方式（默认约定）

1. **开场**：读本文件 → 读 HANDOVER 相关章节 → `git status` + 线上版本号，先对齐「本地 / 远端 / 线上」三方状态。
2. **改动**：先只读定位（grep/read），再最小化修改；一次只解决一个主题；改完立刻 `node --check` + 本地预览；不确定就问，不猜。
3. **验证优先**：任何「已修复/已生效」结论都要有证据（命令输出、线上版本号、接口返回、抽样 200）。
4. **外部动作**：部署、推送、上传、删除等先说明范围与回滚方式；执行后按 §5.3 验收。
5. **收尾**：先向 `AGENT-WORKLOG.md` 追加一条（做了什么 / 涉及文件 / 验证 / 是否提交或部署），再把本次结论、线上快照、待办写回本文件 §9；工作树保持干净（或明确告知未提交内容）。
6. **不做的事**：不擅自重构已有可用代码、不擅自换技术栈/依赖、不改素材与文案、不「顺手」清理无关文件。

---

## 9. 状态日志（最新在最上）

- **2026-11-29 13:00 +08（批次 54，代码 `70a471f` / Pages `2a876255` / Worker `f254dcd7` / 版本 `20261129-01`）**：
  - 桌面端滚动掉帧根治 + 字体/图片资源极致瘦身 + 加载优化：
    - [style.css](public/css/style.css)：移除 `.top-nav.glass-panel`/`.stage-arrow`/`.stage-kbd-tip` 的 `backdrop-filter`，给 `#bg-particles` 加 `transform: translateZ(0)` 独立分层，去掉 `.hexa-pattern` 与 `.char-school-dot img` 的冗余 `mix-blend-mode: multiply`，移除 `.char-card` 滚动唤醒时的 `cardReveal` 动画并改为 `contain-intrinsic-size: auto 165px auto 215px`，并将 `pulseCue`/`shimmer`/`spritePop` 全部改为纯 `opacity` 合成层动画。
    - [app.js](public/js/app.js) & [index.html](public/index.html)：新增 `initPageScrollGuard()` 在页面滚动期间自动暂停 `#bg-particles` 与 3D 悬停 `getBoundingClientRect()`，`<head>` 预加载 `data/catalog.json`，脚本加 `defer`，非关键初始化错峰至 `requestAnimationFrame`，新增 `2026-11-29` 6 语更新日志与 `11.29` 徽标，版本升至 `20261129-01`。
    - 资源瘦身（原件已备份至 `.cache/perf_backup_20261129/`）：`Blueaka.woff2` 子集化至 Basic Latin ASCII（`5,762.8 KB → 7.4 KB`），11 张超大创作者头像统一优化至 `256×256`（`1,107 KB → 202 KB`），`maintainer.jpg` → `160×160`（`8.9 KB`），`hexa_back_01.webp` → `720×318`（`3.6 KB`）。
    - 验证与线上验收：8 组单测 **335 passed, 0 failed**，桌面（`1440×900` 全滚遍历 145 卡 301 图零破图）与手机（`390×844`）浏览器实测 0 应用报错；Pages `2a876255` 上线后 `/`、`css`、`js`、`Blueaka.woff2`、`CFID_6.jpg` SHA256 与本地逐字节一致（`C7413B5D7A9B2275` / `A25C5B4A255E8848` / `609E46F53F8E8959` / `A207F4AA02DF8756` / `FCFB8B9778C3F718`），`/api/downloads` HTTP `200`（D1 `382,703`）。

- **2026-11-27 12:49 +08（批次 53，代码 `6f064b8` / Pages `08bcef48` / Worker `f254dcd7` / 版本 `20261127-01`）**：
  - 公告栏桌面三栏对称排版 + 翡翠绿卡 HUD 装饰 + 手机端双蓝卡合并（三组弹窗按要求回退原样）：
    - [index.html](public/index.html) & [style.css](public/css/style.css)：桌面端 `.notices-dock-row` 为 `minmax(0, 1fr) clamp(416px, 32vw, 466px) minmax(0, 1fr)` 三栏等高居中（左使用声明、中绿卡、右 AI 提示），统一去除左竖线并以静态渐变/轻量 SVG 装饰四角 L 标、双线内框、头部刻度与背景光环水印（含 `contain: layout paint style`）；`<=699px` 手机端隐藏下卡重复头与上卡水印并将渐变衔接为 `#fcfdff`，合并成单张卡片；新增 6 语 `2026-11-27` [app.js](public/js/app.js) 日志，版本号升至 `20261127-01`。
    - 验证与线上验收：8 组单测 **334 passed, 0 failed**，桌面与手机实测零截断、零横向溢出、三弹窗回退完整无异常；Pages `08bcef48` 上线后 `/`、`css`、`js` SHA256 与本地逐字节一致（`E73F534C54C4F69B` / `4E5D463F68767C88` / `40A8EE017D281AC5`），`/api/downloads` 返回 HTTP `200`（D1 `362,681`）。

- **2026-11-26 17:29 +08（批次 52，代码 `a745fdc` / Pages `1be635cb` / Worker `f254dcd7` / 版本 `20261126-02`）**：
  - 印尼语深度复查消歧 + 本地开发服 `/api/geo` 补齐：
    - 消除 [app.js](public/js/app.js) 印尼语与简中描述中的事实/语义歧义：`digambar ulang` → `digambar dari nol`（避免「重绘临摹」误解）、`pencarian 6 bahasa` / `支持 6 语搜索` → `pencarian multibahasa` / `支持多语搜索`、`+ Keranjang` / `✓ Di Keranjang` → `+ Pilih` / `✓ Dipilih`（避免非商用站出现电商购物车歧义）、`Batal` → `Batal Pilih`、`D1 Menunggu` → `Menunggu D1`、`Bentangkan` → `Perluas`、`Meme / Sombong` → `Meme / Tengil`、`hak milik` → `hak cipta`、`Pengembangan Berkelanjutan` → `Koleksi Berkelanjutan`、`Kei (Baju Renang)` → `Kei (Swimsuit)`、`6-Tingkat` → `6 Tingkat`。
    - [dev_server.py](scripts/dev_server.py) `/api/geo` 补齐 `"ID": "id"`；[ui_sharp_panels.test.js](scripts/ui_sharp_panels.test.js) 增加占位符一致性与防回归守卫；版本升至 `20261126-02`。
    - 验证与线上验收：8 组单测 **333 passed, 0 failed**；Pages `1be635cb` 上线后 `/`、`css`、`js` SHA256 与本地逐字节一致（`6F14CB1E9F89902B` / `A50796B2E15F807B` / `5CEFCB90DAB5FC0C`）。

- **2026-11-26 17:19 +08（批次 51，代码 `5b6baf5` / Pages `a6705e75` / Worker `f254dcd7` / 版本 `20261126-01`）**：
  - 全站新增印度尼西亚语（`id` / Bahasa Indonesia）完整本地化 + 印尼 IP 自动切换：
    - 前后端 IP 映射同步加入 `ID: "id"`（[app.js](public/js/app.js) `/cdn-cgi/trace` + [geo.js](worker/src/geo.js) `/api/geo`）；新增 `#lang-select` `Indonesia` 选项与 `#credits-modal` `Indonesia` Tab；补齐 `I18N.id` 全部键值、11 条情绪标签、`Extra -> Lainnya` 学院名、6 层 `CDN_TIER_META` 说明、3 层印尼语免责声明、全部 9 条历史日志译文及 6 语 `2026-11-26` 新日志，同步更新 `README.md` 及测试守卫，版本号升至 `20261126-01`。
    - 验证与线上验收：8 组单测 **333 passed, 0 failed**，`geo.js` 7/7 映射断言与桌面/手机 `?country=ID` 浏览器实测全通过；已同步部署 Worker `f254dcd7-ebc7-43db-81c2-833a0f65b854` 与 Pages `a6705e75`，线上 `/`、`css`、`js` SHA256 逐字节一致（`8CD2406DC9C05752` / `A50796B2E15F807B` / `2E48FD811EBBB0AD`），`/api/geo` 返回 HTTP `200`。

- **2026-11-25 20:53 +08（批次 50，代码 `e111ca9` / Pages `4b45fd63` / Worker `c99b63ba` / 版本 `20261125-07`）**：
  - 全站 5 语与 README 修正「透明 PNG」误导表述：
    - 核实上游源图与 11 位作者目录抽样均系纯白底 `RGB` 方图后，将 [index.html](public/index.html)、[app.js](public/js/app.js)（5 语 `heroDesc`、`saveLongPressTip`、日韩 Credits 弹窗及 `2026-11-18` 更新日志）与 [README.md](README.md) 中的「透明 PNG / 保留透明背景 / Transparent Checkerboard」统一修改为「无损 PNG / lossless PNG / Checkerboard Grid」，版本号升至 `20261125-07`，并补充 [ui_sharp_panels.test.js](scripts/ui_sharp_panels.test.js) 守卫检查。
    - 验证与线上验收：8 组单测 **331 passed, 0 failed**；Pages `4b45fd63` 上线后 `/`、`css`、`js` SHA256 与本地逐字节一致（`35bdbcba811db00b` / `a50796b2e15f807b` / `e6f7a493c9bb5ffa`）。

- **2026-11-25 01:48 +08（批次 49，代码 `a22ff5e` / Pages `0f9b0c7f` / Worker `c99b63ba` / 版本 `20261125-06`）**：
  - 提示气泡实心蓝点 + 光晕同相呼吸重构 & 实时运营统计盘点：
    - [style.css](public/css/style.css) & [app.js](public/js/app.js)：`.hint-dot` 放大至 `7px` 并采用深湛蓝径向珠核渐变（`#38bdf8 → #0284c7 → #0369a1`，`opacity: 0.7 ↔ 1` 告别发虚），外环呼吸交给 `.hint-dot::after`（`opacity: 0.1 ↔ 1`、`scale(0.65 ↔ 1.38)`）；`syncHintDotBreathPhase()` 改为设置 `--hint-dot-delay` 自定义属性驱动核与晕同相；版本号升至 `20261125-06`。
    - 验证与线上验收：8 组单测 **330 passed, 0 failed**，桌面浏览器实测 4 组气泡蓝点饱和清晰；Pages `0f9b0c7f` 上线后 `/`、`css`、`js` SHA256 与本地一致（`610a2ee1870d9ded` / `a50796b2e15f807b` / `c41842584f72a598`）；同时实查 Cloudflare Web Analytics（11-19 中午开启至 11-25 01:44 累计 **44,320 visits**）、D1 导出 **326,196** / 点赞 **706**、Pages 已用部署 **29** 条记录。

- **2026-11-25 01:33 +08（批次 48，代码 `5283a84` / Pages `d28c8a0a` / Worker `c99b63ba` / 版本 `20261125-05`）**：
  - 提示气泡蓝点同步慢速呼吸灯效 + 保守性能调优：
    - [style.css](public/css/style.css) & [app.js](public/js/app.js)：为 `.hint-dot` 添加 `@keyframes hintDotBreath`（`2.4s ease-in-out infinite`，纯 GPU `opacity` 与 `transform` 缩放，`.hint-bubble.fade-out .hint-dot` 即时撤销 `animation` 与 `will-change`）；在 `triggerLangAttention()` 与 `triggerStepFlash()` 中调用 `syncHintDotBreathPhase()`（以 `-(performance.now() % 2400) / 1000` 设置负 `animationDelay`），确保语言、作者、分组与分割条 4 颗气泡圆点即便错时显形仍严格同相呼吸；
    - 零风险性能精简：将 4 组提示蒙层与分割条扫光的 `will-change` 从常驻挪至仅在 `.lang-flash`/`.hint-flash`/`.sets-flash`/`.splitter-flash`/`.bubble-flash` 期间启用（动画结束释放闲置显存纹理）；`#school-pills` 桌面端横向拖拽改在 `mousedown` 时按需挂载 `window` `mousemove`/`mouseup`/`blur` 并在 `endDrag()` 立刻卸载，平时零全局移动回调；`initParticles()` 的 `resize()` 在 `w === nextW && h === nextH` 时跳过重设画布位图；
    - 版本号升至 `20261125-05`，补充 [ui_sharp_panels.test.js](scripts/ui_sharp_panels.test.js) 静态守卫。
  - 验证与线上验收：8 组单测 **330 passed, 0 failed**；无头浏览器实测 4 颗 `.hint-dot` 均注入同钟负延迟且学院拖拽/手机收起正常、0 控制台应用报错；Pages `d28c8a0a` 上线后 `/`、`css`、`js` SHA256 与本地逐字节一致。

- **2026-11-25 01:11 +08（批次 47，代码 `266df62` / Pages `cad0396c` / Worker `c99b63ba` / 版本 `20261125-04`）**：
  - 根治 4 组提示框与气泡闪光抽搐/卡顿/错位 + 手机端「收起」副标题同步折叠 + WebP 复制文案联动 + `Ctrl+C` 文本复制防劫持：
    - **动画根因与根治**：旧 `@keyframes` 在主线程逐帧重绘大模糊 `box-shadow` 并在 `langDoubleFlash`/`splitterLuminousFlash` 内发生渐变色→纯色与 `180deg`→`90deg` 不可插值跳变，同时 `#thumb-splitter-bar` 的 `scale(1.018)` 会连带缩放其内部子节点 `#splitter-hint-bubble`，且 `.hidden` 元素刚解除 `display: none` 就与可见父框同转触发并残留底座入场动画。现全面改为静态 `::after` 发光遮罩（预光栅化边框与光晕）+ 纯合成器 `hudGlowPulse`（仅动画 `opacity`），分割条扫光改用 `translate3d`（零父级缩放），并由双帧 `requestAnimationFrame` 在气泡完成首帧布局绘制后与对应父框同一帧齐闪；
    - **手机荣誉墙折叠**：`syncSpotlightCollapseBtn()` 同步切换 `.spotlight-section.is-collapsed`，在 `<=679px` 下隐藏 `.section-hint`（`点击卡片即可筛选该作者绘制的角色`）并将 `.section-header` 底距归零；
    - **WebP 模式复制与快捷键防护**：`updateExportButtonLabels()` 联动更新 `#copy-png-btn`（支持原生 `ClipboardItem.supports("image/webp")` 时显示「复制 WebP」，受限于浏览器仅支持写入 PNG 时显示「复制图片」并附 tooltip 说明，复制完成后回写当前格式文案而非固定「复制 PNG」）；全局 `keydown` 在 `e.ctrlKey || e.metaKey || e.altKey`、可编辑区域及存在文本选区时不拦截 `C`/`D` 单键热键，彻底恢复 `Ctrl+C` 复制网页文字；
    - 版本号升至 `20261125-04`，同步更新 [lang_hint.test.js](scripts/lang_hint.test.js) 与 [ui_sharp_panels.test.js](scripts/ui_sharp_panels.test.js)。
  - 验证与线上验收：8 组单测 **329 passed, 0 failed**；桌面（`1440x900`）与手机（`390x844`）无头浏览器全部通过（WebP 下切换「复制图片」、`Ctrl+C` 选区复制不弹图、手机折叠隐藏副标题、0 应用报错）；Pages `cad0396c` 上线后 `/`、`css`、`js` SHA256 与本地逐字节一致。

- **2026-11-25 00:52 +08（批次 46，代码 `c34a429` / Pages `00e9ecaf` / Worker `c99b63ba` / 版本 `20261125-03`）**：
  - 荣誉墙手机顶栏优化 + 桌面学院栏鼠标拖拽 + 引导前两次全同步闪烁 + 深蓝按钮质感润色 + `11.25` 更新日志：
    - [index.html](public/index.html) / [style.css](public/css/style.css) / [app.js](public/js/app.js)：彻底移除 `.swipe-hint-pill` 及 5 语 `swipeHint`；手机端（`<=679px`）用 Grid + `.section-title-wrap { display: contents }` 将 `#toggle-spotlight-btn` 提到首行与标题齐平，全端新增 `.spotlight-collapse-btn` 胶囊外壳与随折叠旋转 180° 的 `.collapse-chevron` 箭头，并新增 `syncSpotlightCollapseBtn()`；
    - 为 `#school-pills` 在 `initHScrollAffordances()` 中新增桌面鼠标 `mousedown/mousemove/mouseup` 横向拖拽滚动，`>5px` 位移期间暂停平滑滚动并配合 capture 阶段 `suppressClickUntil` 防止松手误触选中学院；
    - 将 `runInspectorGuideSequence()` 上限由 `>= 3` 改为 `>= 2`，并将语言选择器、作者框、分组框与分割条 4 组「框 + 气泡」的延迟全部清零（去掉 `0.12s`/`0.06s` 错拍、分离 `bubbleFadeIn` 与 `transform`、分割条气泡新增 `splitterBubbleSyncFlash` 同步 26% 峰值）；
    - 对 `.cta-btn`、`.creator-tab.active`、`.action-pill-primary` 保留深蓝填充外形，仅收细高光边（`rgba(255,255,255,0.22)`）、去掉厚重塑料底唇、补充细致深蓝描边与平滑钴蓝渐变；新增 5 语 `2026-11-25` 更新日志（无红字行）并将兜底徽标及静态版本号更新为 `11.25` / `20261125-03`。
  - 验证与线上验收：8 组单测 **328 passed, 0 failed**；桌面端与移动端无头浏览器实测通过（鼠标拖拽有效且不误触、第 3 次打开角色不触发引导、移动端标题与收起同行 0 溢出）；Pages `00e9ecaf` 上线后 `/`、`css`、`js` SHA256 与本地逐字节一致。

- **2026-11-25 00:21 +08（批次 45，代码 `5004389` / Pages `b878f0c5` / Worker `c99b63ba` / 版本 `20261125-02`）**：
  - 更新日志内外蓝光 + 学院筛选栏全端单行与选中态精修：
    - `public/css/style.css`：将顶部更新日志胶囊圆点（`.hero-mini-chip.is-changelog.has-new-sprites .hero-mini-dot`）与弹窗最新红字条目前圆点（`.changelog-entry.is-latest .changelog-items li.is-new-sprites::before`）从 `#f59e0b` 琥珀黄改为 `#0ea5e9` Schale 蓝光，同时从 `@keyframes changelogDotBlink` 移除 `box-shadow` 重绘，确保动画仅作用于 `opacity` 与 `transform`；
    - 重构 `.school-pill` 与 `.school-pill.active`：去除塑料渐变、厚高光与底边唇以及徽章白色方框，改用 Schale 轻透冰蓝玻璃底（`#f3f9ff -> #e1f0ff`）、精细蓝框与顶栏丝线、`mix-blend-mode: multiply` 无框校徽、实心 `#0f76d8` 计数胶囊与 `:focus-visible` 蓝框（移动端 `36px`）；
    - 将 `.school-pills-grid` 全局设为 `flex-wrap: nowrap`（`.school-pill` `flex: 0 0 auto`），全设备永远单行并沿用现有 `.h-scroll-wrap` 两侧渐变遮罩与 `‹`/`›` 按钮；`public/js/app.js` 新增 `syncActiveSchoolPill()`，点击学院时原位更新 `.active` / `aria-selected` 并在靠近边缘遮罩时平滑对齐视野，避免重建 DOM 导致校徽闪动或滚动条复位。
  - 验证与线上验收：8 组单测 **327 passed, 0 failed**，本地桌面（`1440x900`）与手机（`390x844`）无头浏览器目视实测通过；Pages `b878f0c5` 上线后 `/`、`css`、`js` SHA256 与本地逐字节一致。

- **2026-11-25 00:04 +08（批次 44，代码 `dcac478` / Pages `752b5952` / Worker `c99b63ba` / 版本 `20261125-01`）**：
  - 更新日志「完全一致」文案统一：将 `public/js/app.js` `CHANGELOG_ENTRIES` 内 `2026-11-24`（「高度一致」→「完全一致」）与 `2026-11-23`（「一致」→「完全一致」）全部 5 语文案同步调整为对应精确表述，同步更新测试断言与静态版本号 `20261125-01`。
  - 验证与上线：8 组单测 **325 passed, 0 failed**，Pages `752b5952` 上线后 `/`、`css`、`js` SHA256 与本地逐字节一致。

- **2026-11-24 22:39 +08（批次 43，代码 `6e8580e` / 镜像 `ef6665f72` / Pages `301bc01c` / Worker `c99b63ba` / 版本 `20261124-11`）**：
  - V4.1 官网补全精筛再剔除 42 张 + 11.24 更新日志精修 + 手机语言单闪 + 窄屏禁商红框两行居中：
    - 按用户核定清单精确剔除 `42` 张外观高度一致图片（`CFID_6` 40 张、`CFID_1` 1 张、`CFID_4` 1 张），保留稀疏 `skip` 索引并同步更新镜像 `ef6665f72`、`按角色/`、`索引.csv`、`files.json`、`catalog.json`（总差分 **68,406**，`CFID_6` **61,435** / `CFID_1` **1,916** / `CFID_4` **893**）、`shared/valid_sprites.js`、R2 删 42 对象、Edge Cache 刷新与 D1 `sprite_likes` 删除 1 条孤立记录（`CFID_6/CharID_104-173/155.webp`）；
    - 更新 `2026-11-24` 5 语更新日志：红字汇总本日累计剔除 **`53`** 张（11 + 42），总数更新为 **`68,406`**，表述改为「外观疑似和官方原图高度一致的」及对应多语言表达；同步更新 `index.html`、`app.js`、`README.md` 与测试中的全站总计数字（`61,435/68,406` 四舍五入仍精确为 `90%`）；
    - 在 `public/css/style.css` 新增 `@media (max-width: 767px)` 规则将首访语言胶囊（`.lang-cluster.lang-flash`）与提示气泡（`.lang-hint-bubble.bubble-flash`）动画次数设为 `1` 次（桌面维持 4 次）；
    - 在 `public/js/app.js` 新增 `formatNonCommercialHtml()`（并在 `index.html` 与 5 语渲染中使用），配合 `.hero-nc-tail { display: inline-block; white-space: nowrap; }` 与 `.hero-nc-body` 居中布局，使窄屏换行时将「严禁转售牟利」（及各语种对应短语）整段移至第二行并保持两行居中，补充 `<=355px` 超窄屏字号收束。
  - 验证与线上验收：8 组单测 **325 passed, 0 failed**，`update_catalog --check` / `gen_valid_sprites --check` / `sync_r2 --check`（pending=0）及 D1 全库 537 条点赞路径检验全部通过；浏览器实测 `1280x800` 与 `360x800`（两行居中效果、0 控制台应用报错）；Worker `c99b63ba` 与 Pages `301bc01c` 上线后 `/`、`css`、`js`、`catalog.json` SHA256 与本地逐字节一致，已删路径 API 返回 `400`、`ba-cdn` 返回 `404`。

- **2026-11-24 04:14 +08（批次 42，代码 `b0e6ac9` / Pages `9328073a` / Worker `a7e5bf70` / 版本 `20261124-10`）**：
  - 荣誉墙卡片内部重设计 + 创作者别名核清与去平台前缀 + 平板金色双栏重构 + 11.24 日志精简并上线验收：
    - 移除卡片上「含表情命名」（`.named-tag`）徽标与带圆点文字徽标；`PLAT_ICON_SVGS` 将卡片顶部平台徽标统一换成 B 站小电视 / 贴吧熊掌（调整 `viewBox="3 2 18.5 18.5"` 放大至与 B 站/𝕏 视觉齐平）/ 双杠 𝕏 品牌图标，底部链接按钮保留平台名+↗；
    - 去掉所有卡片右上/左下折线角标，普通卡改用轻柔浅蓝星芒点缀（`.creator-card-sparkles`），金色卡额外配备斜向微光点阵、右上/左下双侧金星芒（`.creator-vip-sparkles` / `.creator-vip-sparkles-bl`）、头像虚线光环与底栏菱形徽记；新增 `.creator-stat-pill` 分段数据胶囊美化「张数 | 角色数」展示；
    - 核清并同步 [catalog.json](public/data/catalog.json) / [build_catalog.py](scripts/build_catalog.py) / [README.md](README.md) 创作者主名与别名，去除 `Tieba:` 前缀：`CFID_0` 改为 `Dame😢`、`CFID_2` 改为 `Maid yuuka / 近坊晨赌哭彤2f`、`CFID_9` 主名 `如墨` / 别名 `rumumu99 / @RuRumor999`；
    - 修复手机端 `.creator-vip-gold .creator-former` 居中错位（限定仅 `>= 1260px` 竖卡居中），将平板（`641–1259px`）金色 `span 2` 卡片重排为左栏身份信息 + 右栏占比胶囊与数据/外链对称双栏布局；精简 `2026-11-24` 5 语更新日志（红字标明补充剔除 `11` 张、总数 `68,448`）；核对朽神占比 `61,475 / 68,448 = 89.81%`，两处 `{pct}%` 四舍五入均精确为 `90%`。
  - 验证与线上验收：8 组单测 **323 passed, 0 failed**（`update_catalog --check` / `gen_valid_sprites --check` 通过）；CDP 实测 `1440 / 1280 / 912 / 768 / 390` 全端无横向溢出；Pages `9328073a` 发布后 `/`、`css`、`js`、`catalog.json` SHA256 逐字节一致，D1 累计导出 `318,546`，`ba-api` / `ba-cdn` 均 `200`。

- **2026-11-24 03:27 +08（批次 41，代码 `edac730` / Pages `a02fbeaf` / Worker `a7e5bf70` / 版本 `20261124-07`）**：
  - 绿卡标题对齐 + 荣誉墙与更新日志 **𝕏** 标识统一 + 11.24 更新日志精修并上线验收：
    - 在 `public/css/style.css` 对齐 `.creator-news-head` 与 `.creator-news-bubble` 左缘（基础 `5px`、桌面/平板/手机 `4px`），并将桌面 `.notices-dock-row .creator-news-banner` 改为 `grid-template-rows: auto auto;` + `gap: 3px 9px;` 收紧标题与气泡间距；
    - 在 `public/js/app.js` 新增 `platformLabelHtml(plat)`（将荣誉墙角标 `plat-x`、底栏外链 `creator-home-link` 及 Credits 弹窗中的 `X` 统一渲染为双杠 `X_BRAND_SVG`，并在 `renderChangelogModal()` 使用 `formatXBrandHtml(item.text)`）；同步更新 `CHANGELOG_ENTRIES[0]`（`2026-11-24` 5 语条目，红色保留本次补充剔除 `11` 张 / 两轮合计 `222` 张，总数 `68,448`）；
    - 未启用分组合并改名（按用户要求回退，保留原 `默认` / `组N` 与 `68,448 / 145 / 357 / 11`）；`public/index.html` 与 `ui_sharp_panels.test.js` 版本升至 `20261124-07`。
  - 验证与线上体检：8 组单测 **322 passed, 0 failed**（`update_catalog --check` / `gen_valid_sprites --check` 均通过）；Pages `a02fbeaf` 发布后 `/`, `css`, `js`, `catalog.json` SHA256 与本地一致，已删路径在 `ba-cdn` 与镜像均返回 `404`；Cloudflare 实测健康（R2 `68,448` 对象 / `1.06 GB`、`GetObject` 月累计 `1,672,733`；Worker 24h `31,345` 请求 `0` 错误；D1 `kivotos-archive-stats` `86 KB`，24h 读 `10,581` 行 / 写 `1,684` 行，总下载计数 `316,646`）。

- **2026-11-24 02:42 +08（批次 40，代码 `988b56e` / 镜像 `28d919bbd` / Worker `a7e5bf70` / Pages `3e022497` / 版本 `20261124-06`）**：
  - 补漏 8 组偏移复核剔除 11 张 + MomoTalk 绿卡重设计 + 遥测红灯与异步闪烁修复：
    - 经平移对齐复核，从 `CharID_172-178` / `CharID_176` / `CharID_187-233` / `CharID_33-217` 再剔除 11 张疑似官方外观图片（本地镜像、`按角色/`、`索引.csv` 68,069 行、`files.json` 68,666 条同步清理），`catalog.json` 与 `shared/valid_sprites.js` 更新为 **68,448** 张（`CFID_6` = **61,475** 张），同步更新 R2 删对象、Edge Cache purge 与 Worker `a7e5bf70`；
    - 在 `CHANGELOG_ENTRIES[0]` 新增 `2026-11-24` 5 语条目（含 `red: true` 补漏总数 `68,448`），兜底徽标升为 `11.24`，版本升至 `20261124-06`；
    - 彻底重构 `creator-news-banner`：去掉「（推特）」和「与差分更新」，在 5 语文案中通过 `formatXBrandHtml()` 将两处独立 `X` 渲染为官方双杠 **𝕏** SVG 字形；左置作者肖像槽（`assets/creators/CFID_6.jpg`，悬停微探头 + 在线绿点 + 𝕏 角标），中间用左指白底 MomoTalk 气泡框收束简介，右端保留轻量亮翠按钮与桌面端上方 `@RMorXS` 小签（平板 `<=1024px` 限制最大宽度 `560px` 且气泡 `fit-content`，手机 `<=679px` 隐藏 `@RMorXS` 标签避免臃肿）；
    - 修复遥测逻辑与闪烁：`NO-D1` 与 API `500+`/状态 `0` 错误改为 **`status: "error"` 红灯**（原为黄色 warn）；拆分 `.hud-dot.is-fnc/db/cdn/net.is-error`（与 `.is-warn`）的独立闪烁频率与相位延迟，解决四灯同时变红齐闪问题。
  - 验证与部署：8 组单测 **320 passed, 0 failed**（含全量 68,666 白名单校验、`update_catalog --check`、`gen_valid_sprites --check`、`sync_r2 --check` pending=0）；Pages `3e022497` 上线，`/`、`css`、`js`、`catalog.json` SHA256 一致，`previews_left=0`，API 对已删 11 路径返回 `400`、`ba-cdn` 返回 `404`。

- **2026-11-24 00:05 +08（批次 39，代码 `febcc78` / 线上 `a0cbd250` / 版本 `20261123-16`）**：
  - 累计导出小浮层（`.downloads-popover`）精修与窄屏作者列表修复：
    - 收窄浮层至 `206px`（同步更新 `positionDownloadsPopover` 兜底尺寸），移除会穿刺顶部尖角的 2px `::before` 绿条，将数值区改造成带左侧 2.5px 绿标的紧凑内嵌数字条（`1.14rem`、`border: 1px` 细边）并缩小关闭按钮至 `17px`、修正平板/手机端的绿调背景梯度；
    - 修复 `public/css/style.css` 中桌面 `.credits-modal-card .modal-table td` 在 `@media (max-width: 679px)` 之后因同优先级反覆盖移动端卡片的 bug（清除残留 `8px 9px` 内边距与仅在外链下方出现的残缺底边线），并新增 `@media (max-width: 520px)` 让作者卡片在窄屏手机上固定「头像+作者名 / 数量胶囊 / 左侧整齐外链按钮」三段结构；版本升至 `20261123-16`。
  - 验证与部署：8 组单测 **317 passed, 0 failed**；Pages `a0cbd250` 上线，`/`、`css`、`js` SHA256 与本地一致，`previews_left=0`。

- **2026-11-23 23:41 +08（批次 38，代码 `961c5bb` / 线上 `ca7a294c` / 版本 `20261123-15`）**：
  - 顶部介绍进一步细化表述：将 `public/js/app.js` 5 语 `heroDesc` 与 `public/index.html` `#hero-desc` 中「基本上不含官方原版素材」改写为「基本上不含外观完全一致的官方原版素材」（英：`essentially no raw official assets identical in appearance`、日：`見た目が完全に一致するゲーム公式の原版素材は基本的に含まず`、韩：`외형이 완전히 일치하는 공식 원본 리소스는 기본적으로 포함하지 않으며`、繁：`基本上不含外觀完全一致的官方原版素材`），其余文案不变；版本升至 `20261123-15`。
  - 验证与部署：8 组单测 **317 passed, 0 failed**；Pages `ca7a294c` 上线，`/`、`css`、`js` SHA256 与本地一致，`previews_left=0`。

- **2026-11-23 22:02 +08（批次 37，代码 `8780423` / 线上 `1769edb7` / 版本 `20261123-14`）**：
  - 顶部介绍补充「基本上不含」限定：将 `public/js/app.js` 5 语 `heroDesc` 与 `public/index.html` `#hero-desc` 中「不含官方原版素材」调整为「基本上不含官方原版素材」（英：`essentially no raw official assets`、日：`基本的に含まず`、韩：`기본적으로 포함하지 않으며`、繁：`基本上不含官方原版素材`），保持「亦不收录任何未实装的官方数据」表述不变；版本升至 `20261123-14`。
  - 验证与部署：8 组单测 **317 passed, 0 failed**；Pages `1769edb7` 上线，`/`、`css`、`js` SHA256 与本地一致，`previews_left=0`。

- **2026-11-23 21:58 +08（批次 36，代码 `c89c407` / 镜像 `9244b2dd6` / Worker `13332c47` / Pages `a473df72` / 版本 `20261123-13`）**：
  - 全库剔除 211 张 `CFID_6` 疑似官方外观图片并保持既有序号稳定：
    - 本地清理 `kivotos-expressions-mirror`、`MoeTalk_BA_Faces/按角色`、`索引.csv`（`68,080` 行）与 `files.json`（`68,677` 条，备于 `.cache/removed_official_211/` 与 `.cache/backup-20261123-b36/`）；
    - 为 `scripts/update_catalog.py`、`scripts/gen_valid_sprites.py`（`VALID_SPRITE_SKIPS`）与 `public/js/app.js`（`getSetIndices(set)`）加入稀疏缺口 `skip` 支持，避免 61 个目录文件重命名破坏 Edge Cache/jsDelivr/D1 点赞键；全库更新为 **68,459** 张（`CFID_6` = **61,486**）；
    - 文案与样式收口：去掉 `.hero-fan-note` 绿色发光（改回正常正文色）、去掉顶部介绍与关于弹窗 §3 第 2 段的「可能误混入…」两处括号（5 语同步），并在 `CHANGELOG_ENTRIES[0]`（`2026-11-23`）5 语顶部新增 `red: true` 红色条目说明剔除 211 张疑似官方外观图片（总数 `68,459`），版本升至 `20261123-13`；
    - 同步发布并清理外部存储：推送镜像仓、从 R2 桶 `kivotos-expressions` 删除 211 个对象并按 URL purge Cloudflare Edge Cache、清理 D1 `sprite_likes` 匹配的 5 条旧点赞记录、重部署 Worker `13332c47` 与 Pages `a473df72`（并 purge `ba.somethingnicehere.com` 首页与 `catalog.json` 缓存）。
  - 验证结果：8 组单测 **316 passed, 0 failed**（含稀疏路径白名单全量 68,677 校验、`update_catalog --check`、`gen_valid_sprites --check`、`sync_r2 --check` pending=0）；Pages SHA256 逐字节一致，`previews_left=0`，`/api/likes` 对已剔除路径返回 `400`、存留路径返回 `200`，`ba-cdn` 对已剔除路径返回 `404`。

- **2026-11-23 18:38 +08（批次 35，代码 `886f060` / 线上 `5a581bef` / 版本 `20261123-12`）**：
  - 误混入图片表述改写为「和官方的外观一致的」：在 `public/js/app.js` 5 语 `heroDesc`、`public/index.html` `#hero-desc` 与关于弹窗「3. 官方版权免责声明」4 语第 2 段中，将「个别官方图片」统一改写为「个别和官方的外观一致的图片」（英：`images identical in appearance to official ones`、日：`公式と見た目が一致する画像`、韩：`공식과 외형이 일치하는 이미지`、繁：`和官方的外觀一致的圖片`）。
  - 验证与部署：`node --check public/js/app.js` 与 8 组单测 **314 passed, 0 failed**；Pages `5a581bef` 上线，`/`、`css`、`js` SHA256 与本地/预览服逐字节一致，`previews_left=0`。

- **2026-11-23 18:21 +08（批次 34，代码 `f930fd3` / 线上 `cd7f6b26` / 版本 `20261123-11`）**：
  - 注意栏开头补足定语：在 `public/js/app.js` 5 语及 `public/index.html` 的 `spotlightCreditNotice` 中，保持括号内外其余原文不动，将开头调整为「若将这些图片用于较正式的公开投稿（……）」（英：`more formal public submissions`、日：`より本格的な公開投稿`、韩：`보다 본격적인 공개 투고`、繁：`較正式的公開投稿`）。
  - 验证与部署：`node --check public/js/app.js` 与 8 组单测 **314 passed, 0 failed**；Pages `cd7f6b26` 上线，`/`、`css`、`js` SHA256 与本地/预览服逐字节一致，`previews_left=0`。

- **2026-11-23 17:59 +08（批次 33，代码 `bc51b11` / 线上 `01cb53e5` / 版本 `20261123-10`）**：
  - 恢复顶部浅绿来源声明并补充可能误混入个别官方图说明：在 `public/js/app.js` 5 语 `heroDesc` 与 `public/index.html` `#hero-desc` 恢复 `.hero-fan-note` 浅绿微光句，并在紧随其后的正常正文颜色中追加括号补充（中：「（有可能不小心混入个别官方图片，但绝对没有未实装数据）」及英/日/韩/繁对应表述）；同时在 4 套关于弹窗模板「3. 官方版权免责声明」第 2 段补入可能误混入个别官方图片的括号说明（按要求不提未实装）。
  - 验证与部署：`node --check public/js/app.js` 与 8 组单测 **313 passed, 0 failed**；Pages `01cb53e5` 上线，`/`、`css`、`js` SHA256 与本地/预览服逐字节一致，`previews_left=0`。

- **2026-11-23 17:34 +08（批次 32，代码 `f3223fd` / 线上 `48f9c406` / 版本 `20261123-09`）**：
  - 撤回顶部简介绿色来源澄清句：从 `public/js/app.js` 5 语 `heroDesc` 与 `public/index.html` `#hero-desc` 移除「全库均为社区作者独立绘制或基于原立绘二创改绘，不含官方原版素材，亦不收录任何未实装的官方数据。」及对应译文，移除 `formatHeroDescWithNums()` 的 `[[...]]` 渲染与 `public/css/style.css` 的 `.hero-fan-note`；保留 `.hero-desc` 去 `max-width: 66ch` 排版修复及绿色 X 横幅 `creatorNewsDesc`「图片」改字。
  - 验证与部署：`node --check public/js/app.js` 与 8 组单测 **311 passed, 0 failed**；Pages `48f9c406` 上线，`/`、`css`、`js` SHA256 与本地/预览服逐字节一致，`previews_left=0`。

- **2026-11-23 16:57 +08（批次 31，代码 `e3a31de` / 线上 `884bc773` / 版本 `20261123-08`）**：
  - 顶部来源澄清与横幅改字：在 `public/js/app.js` 5 语 `heroDesc`（含 `public/index.html` 默认英文回退）加入 `[[...]]` 来源澄清句（「全库均为社区作者独立绘制或基于原立绘二创改绘，不含官方原版素材，亦不收录任何未实装的官方数据。」及对应 4 语译文），`formatHeroDescWithNums()` 渲染为 `.hero-fan-note` 浅绿微光文本（`#22c55e` + 柔和 `text-shadow`，无底色/下划线/粗体）；同时移除 `.hero-desc` 的 `max-width: 66ch` 解决左栏早折行问题，并将 5 语 `creatorNewsDesc` 的「差分」统一改为「图片」。
  - 验证与部署：`node --check public/js/app.js` 与 8 组单测 **312 passed, 0 failed**；Pages `884bc773` 上线，`/`、`css`、`js`、`catalog.json` SHA256 与本地逐字节一致，`ba-api` 与 `ba-cdn` 均 200，`previews_left=0`。

- **2026-11-23 02:50 +08（批次 30，代码 `a206422` / 线上 `e06cbacb` / 版本 `20261123-06`）**：
  - 金色 VIP 卡片角标花纹精修：移除 `public/js/app.js` 中 `.creator-vip-filigree` 原本横穿双弧的斜线 `M56 4L64 12` 与突兀圆弧端点，改绘严格与卡片 `12px` 圆角同心的双层细线（`viewBox="0 0 72 72"`，搭配 3 枚四角星芒），并在 `public/css/style.css` 对齐 `top: 0; right: 0` 及径向渐隐遮罩（`mask-image`），使线条两端自然融入金色卡面。
  - 验证与部署：`node --check public/js/app.js` 与 8 组单测 **310 passed, 0 failed**；Pages `e06cbacb` 上线，4 项核心产物 SHA256 与本地一致，`previews_left=0`。

- **2026-11-23 02:45 +08（批次 29，代码 `a6068f9` / 线上 `649bc59a` / 版本 `20261123-05`）**：
  - 注意栏措辞定稿：保持括号内与后续署名要求原文不变，将 5 语 `spotlightCreditNotice`（含 `public/index.html` 回退文本）开头统一调整为「若将这些图片用于公开投稿（……）」（英：`When using these images for public submissions (...)`、日：`これらの画像を公開投稿に利用する際（...）`、韩：`이 이미지를 공개 투고에 사용할 때(...)`、繁：`若將這些圖片用於公開投稿（...）`），消除此前缺失使用前提与分类重叠的问题。
  - 验证与部署：`node --check public/js/app.js` 与 8 组单测 **310 passed, 0 failed**；Pages `649bc59a` 上线，4 项核心产物 SHA256 与本地一致，`previews_left=0`。

- **2026-11-23 01:34 +08（批次 28 / 仅 Cloudflare Zone WAF + Cache Rules 加固，线上前端仍为 `e2b0ca50` / `20261123-04`）**：
  - 将 `ba-cdn` 原 WAF 规则 #1（爬虫/空 UA）与 #3（`?query`）合并并补充非 GET/HEAD/OPTIONS 拦截，释放 1 个免费 WAF 规则位新增「`ba-cdn` 合法差分路径白名单规则 #3」（仅放行 `CFID_0..4`/`CFID_6..11` 的 `/CharID_*.webp` 且禁止 `..`/`//`/`%`），在边缘 `403` 直接挡掉所有随机 404 扫描与 `CFID_5`，零回源 R2；`ba-api` 规则 #4/#5 原封保留。
  - 新增 Zone Cache Rule（`651e82c0b2434f358247918881addc54` / 规则 `4133a496` v4）：显式对 `ba-cdn` 启用全缓存 + `cache_key` 忽略查询参数 + `edge_ttl` 覆盖策略（`200` 缓 1 年、`404` 缓 **24h**、`500-599` 设为 `0s` 不缓存故障）。
  - 实测 29 项线上放行与拦截矩阵（含各 `CFID` 真实样图、Preview/localhost/空 Referer、代理 UA、`ba-api` 4 接口全部 `200`；随机路径/`/`/`wp-login`/`CFID_5`/`CFID_999`/`.png`/`?bust`/`POST`/跨站 Referer/Python UA/路径穿越全 `403`；合法前缀假图 `.../999999.webp` 首次 `404 MISS` 次次 `404 HIT`；`r2.dev` 仍 `401`）。

- **2026-11-23 01:13 +08（批次 27，代码 `a465e91` / 线上 `e2b0ca50` / 版本 `20261123-04`）**：
  - 署名文案范围收紧：按线上日文界面排查反馈，将 `public/js/app.js` 全部 5 语（`en` / `jp` / `kr` / `zh_cn` / `zh_tw`）及 `public/index.html` 回退文案中的 `spotlightCreditNotice` 统一修改为面向「二创视频或连载漫画/作品公开投稿」时注明原作者（去掉 `SNS投稿`、`公開 게시물`、`memes`、`表情包二创` 等日常随手发推/社交玩梗场景，不再给日常聊天/发推用户造成署名压力）。
  - 验证与部署：`node --check public/js/app.js` 与 8 组单测 **310 passed, 0 failed**；Pages `e2b0ca50` 上线，4 项核心产物 SHA256 与本地一致，`previews_left=0`。

- **2026-11-23 00:50 +08（批次 26，代码 `019d499` / 线上 `a48a2060` / 版本 `20261123-03`）**：
  - 桌面性能保守优化（零视觉改动）：`creatorNewBadgeGlow` 与顶栏 4 灯 `dotPulse1..4` / `dotFlashFast` 改为仅由 `opacity` 驱动的 GPU 合成动画；`vipGoldSheen` 改用 `translate3d`；移除卡片无效 `preserve-3d` 并将 `.char-card` / `.thumb-viewport` / `.thumb-cell` 升级为 `contain: layout paint style`；`.net-recheck-btn` 移除 `transition: all`；桌面端跳过 `creator-card-clone` 冗余节点、预构建 `_searchText`/`_creatorCounts` 与 `Intl.Collator`、`refreshAllScrollAffordances()` 单帧先读后写并共享 1 个 `ResizeObserver`、表情搜索防抖 55ms、高刷屏粒子 RAF 提前节流。
  - 上游原仓非官方核查：拉取 `ggg555ttt/MoeTalk` 完整 `GameData/BLDA/CharFace` Git 树（80,981 对象，`truncated=False`）比对 Blob SHA-1：11,059 个 `//官方差分` 文件与 218 个 `CFID_5`（`kivo.wiki` 废案）文件在本站全部 68,670 个归档文件（11 位 `CFID_0`–`CFID_4`/`6`–`11`，共 357 组）中**匹配数为 0**；仅 `CFID_1`（Velstadt-）少数命名含「原版差分去眼镜」为人工改图二创，另选人头像（149 张）与 13 校徽属 UI 标识。
  - 回归与部署：`node --check public/js/app.js` 与 8 组单测 **310 passed, 0 failed**；Pages `a48a2060` 上线，4 项核心产物 SHA256 与本地一致，`ba-api`（`/downloads` `276,088`）与 `ba-cdn` 均 200，`previews_left=0`。

- **2026-11-23 00:27 +08（批次 25，代码 `7d3eece` / 线上 `2fc9d317` / 版本 `20261123-02`）**：
  - 防线文案脱敏：将页面 6 阶防线弹层内全部可见 `"R2"` 字样（`Cloudflare ???` 节点名、停用层 5 语说明、`MoeTalk · jsDelivr` 的英/日/韩说明及 5 语 `cdnLockedBanner`）统一替换为 `???` 并由 `formatCdnRedactedHtml()` 渲染为红色 `.cdn-redacted-q`（`#dc2626`），同时清空 `public/js/app.js` 内已退役的 `R2_PUBLIC_BASE` 硬编码 `.r2.dev` 地址。
  - 验证与部署：8 组测试 **307 passed, 0 failed**（`ui_sharp_panels.test.js` 新增防线无可见 `R2` 及红色 `???` 样式守护）；Pages `2fc9d317` 上线，`/`、`css`、`js`、`catalog.json` SHA256 与本地一致且 `previews_left=0`。

- **2026-11-23 00:08 +08（批次 24，代码 `ee47e2b` / 线上 `539f1b0b` / 版本 `20261123-01`）**：
  - 补充 `2026-11-23` 5 语极简更新日志（界面排版与多语言声明文案优化），`public/index.html` 回退日期同步为 `11.23`，版本号升至 `20261123-01` 并更新 `changelog_pill.test.js` / `ui_sharp_panels.test.js` 断言（8 组测试 **305 passed, 0 failed**）。
  - 全站数据与链路巡检：`catalog.json`（145 角色 / 357 组 / 68,670 差分）与 `shared/valid_sprites.js` 1:1 一致；D1 `site_counters.downloads = 275,621`，`sprite_likes` 516 行 / 640 赞（min 1、max 17，0 条 `<=0` 且全部通过白名单核对）；Pages 7 项资源 SHA256 与本地一致，安全响应头、`ba-api` 各接口（`/downloads`、`/likes`、`/geo`、`/download` GET）与全部 5 条在役 CDN 均 `200`（`r2.dev` 返回 `401`）。

- **2026-11-23 00:00 +08（批次 23，代码 `b735a33` / 线上 `9f02c457` / 版本 `20261122-09`）**：
  - 文案与多语言校对：全 5 语（`en`、`jp`、`kr`、`zh_cn`、`zh_tw`）精确统一非商用声明（去除 `"AI"` 与包含重复项，润色 `jp`/`kr` 严禁售卖与商业用途措辞）；扩充 5 语公开二创署名场景示例（MoeTalk / MomoTalk 等常见二创形态）；4 语弹窗 `3. Official IP Disclaimer / 官方版权免责声明` 补全 NEXON Games / Yostar 权属、非官方声明与 `@cabal312512_` 撤稿联系。
  - UI 与桌面布局重排：`≤768px` 手机版保持原貌；移除 `✦` 分隔符并恢复左对齐；`formatHeroTitle()` 将各语言 `非官方 / 非公式 / Unofficial / 비공식` 设为克制蓝色渐变文字 `.hero-unofficial`；桌面 `≥1025px` 启用 `.notices-dock-row`（左 Notice `1.45fr` / 右 X 推文绿卡 `minmax(390px, 1fr)` 等高并排），绿卡改双行布局且 `.creator-news-badge`（`NEW`）仅做 1.8s 柔和外圈绿光脉冲。
  - 回归与线上核验：`node --check public/js/app.js` 与全套 8 组测试 **305 passed, 0 failed**；`verify-ui` 预览 `50dedbb2` 验证后已删（404，`previews_left=0`，纯静态总数 5）；线上 `9f02c457` 的 `/`, `css`, `js`, `catalog.json` SHA256 与本地逐字节一致；`ba-api`（`/downloads` `total=275,616`, `/likes`, `/geo`）与 `ba-cdn` 均 200。

### 2026-11-22 11:29 · 批次 22：6 阶图床路线浮层新增切线提示并还原 4 灯遥测浮层（版本 `20261122-05`）
- **位置修正**：按反馈还原 `#net-status-popover`（4 灯浮层恢复 `200px` 原精简样式，移除误加的 `.net-pop-tip` 与按钮）；改在 **6 阶图床路线控制台 `#cdn-modal`**（`.cdn-route-card`）正下方加入通栏直角 HUD 提示条 `.cdn-route-footer-tip`（5 语 `cdnRouteManualTip`：「提示：若图片加载或导出下载异常，可点击任意可用节点手动切换备用线路。」）。
- **桌面与移动端排版**：桌面端横跨左管道与右详情双栏底部（左 `3px` 蔚蓝强调线、淡蓝透明底、不与右上 `✕` 冲突、也不随点击不同节点而被底部状态条替换）；手机端（`≤679px`）自动收紧字号（`0.65rem`）、内边距（`6px 8px`）与顶部图标对齐，紧贴一列排布。
- **验证与部署**：8 套脚本 **300/300** 全绿；预发 `5c0b6c43`（`verify-cdn-tip`）验毕已删（404，`previews_left=0`）→ 生产 `89893940`（提交 `355c27d`），4 核心文件 SHA256 与本地一致，`ba-api`/`ba-cdn` 正常。

### 2026-11-22 11:22 · 批次 21：系统链路浮层补充切线提示与一键「切换线路」入口（版本 `20261122-04`）
- **浮层提示与入口**：在 `#net-status-popover` 状态行下方新增左竖线淡蓝 HUD 提示条 `.net-pop-tip`（5 语：`telemetryRouteHint`，提示下载或加载异常时可手动切换图床线路），底部操作栏改为左右对称的「切换线路」按钮（`#telemetry-switch-route-btn`，点击即关闭浮层并打开 `#cdn-modal`）+ 右侧「测速」按钮。
- **桌面与移动端排版**：桌面 `.net-status-popover` 宽度 `200px → 236px` 贴近相邻 `downloads-popover`（`246px`）；`@media (max-width: 679px)` 下适配为 `min(250px, calc(100vw - 20px))`，按钮 `min-height: 24px` + `flex-wrap: wrap` 防止窄屏及长文案换行挤压。
- **验证与部署**：8 套测试脚本 **300/300** 全绿；预发 `94316f15`（`verify-tip`）验毕已删（404，`previews_left=0`）→ 生产 `e98a8ce3`（提交 `8c60f8c`），4 核心文件 SHA256 与本地一致，`ba-api`/`ba-cdn` 校验正常。

### 2026-11-22 10:34 · 批次 20：Cloudflare 账号最小攻击面收口（全停无关 Workers / 清理全部旧 Functions 部署）
- **无关业务全停（均先备份于 `.cache/cf-account-backup/20261122_103130/`）**：解绑 `somethingnicehere.com` 与 `www.somethingnicehere.com` 自定义域、清空主站 Single Redirect 规则，关闭 `workers.dev`/`preview_urls` 并彻底删除 `something-nice-here`（连带摘除 5 个 Durable Objects 触发面）、`omnicivitas`、`puchiworkshop` 三个无关 Worker；账号下现仅存唯一 Worker `kivotos-archive-api`。
- **清零所有带旧 Functions 的 Pages 历史部署**：从 73 个部署中批量强制删除全部 **71 个 `uses_functions=true` 早期部署**（含 `c9effbbc` 等，失败 0），当前全项目仅余纯静态部署 `1ee1f3bd`（现网）与 `4ef420b1`（纯静态回滚锚点），彻底消除任何 `<hash>.pages.dev` 绕过 WAF 直连 D1 的可能。
- **Zone 传输安全收紧**：在确认 zone 仅剩 `ba-cdn` 与 `ba-api` 后开启 `always_use_https=on`、`min_tls_version=1.2`（保持 `fight_mode=false` / `security_level=medium` 以避免误伤内置浏览器与 CORS fetch）。
- **全链路实测**：归档站首页/trace/`ba-api`（D1 257,513）/四接口/`ba-cdn` 全部 200，`http://ba-api` 与 `http://ba-cdn` 均边缘 301；4 个 `*.workers.dev`、旧 `pages.dev` 哈希及 `somethingnicehere.com` 均已 404/403 不可用。

### 2026-11-22 03:04 · 批次 19：全站整体安全复核与 11.22 更新日志上线（版本 `20261122-03`）
- **清理残留旧预览 Functions**：巡检全部 73 个历史部署后发现批次 16 留下的预览 `695606cd`（`verify-20261122c`）仍公开运行无白名单的旧 Functions 并可直连生产 D1；已强制删除并实测 404，目前全项目 `previews_left = 0`（注：保留的 71 个历史生产部署 `<8位hex>.pages.dev` 为 `AGENTS.md` §10 回滚锚点，8 hex 随机命名不可枚举但仍带旧 Functions，如需彻底清理可在确认放弃极早期在线回滚后从 Dashboard 清理或给 preview 域加 Cloudflare Access）。
- **Worker 与 WAF 细节加固**：`worker/src/cors.js` 收紧协议校验，非 `localhost:8080`/`127.0.0.1:8080` 的所有 Origin/Referer **严格要求 `https:`**；`index.js` 对明文 `http://ba-api.somethingnicehere.com` 返回 `308` 升级 HTTPS（不动主站 `somethingnicehere.com` 全域设置）；`geo.js` 补全外域 Origin 403；`likes.js` 触发限流时先读 Edge Cache 省 D1；`likes.js`/`downloads.js` 复用 `readBoundedJson` 拒绝超长包体；`download.js` 异常响应补 `Cache-Control: no-store`。Zone WAF 规则 5 升级至覆盖 **全方法** 检查（外域 GET/OPTIONS、多 `Origin` 头及 `http://*.pages.dev` 均在边缘直接 403 拦截），最新规则备份于 `.cache/zone-security-backup/*_waf_final_polished.json`。
- **网站 22 号更新日志**：在 `CHANGELOG_ENTRIES` 顶部新增 `2026-11-22` 条目（5 语言简述加强防护与接口稳定性；按既定规范不加 `red: true`，胶囊自动更新为 `11.22` 并从新差分闪烁态自然复位），同步更新 `index.html` fallback 为 `11.22` 及 `?v=20261122-03`。
- **测试与上线**：8 套脚本 **298/298** 全绿，Worker Version `f1e3f2f6-b6b6-40eb-a1ba-763c35299b34`，Pages 预发 `35ea116f` 验后已删（404）→ 生产 `1ee1f3bd`（`uses_functions=false`，代码提交 `ddc4667`）；31 项线上/SHA256/WAF/纯静态/图床校验 0 失败。
- **回滚锚点**：Pages 上一纯静态生产 `4ef420b1` / 含 Functions 生产 `c9effbbc`；Worker Version `f1e3f2f6`。

### 2026-11-22 02:49 · 批次 18（第二批加固）：API 迁至 WAF 保护的独立 Worker + Pages 纯静态化（版本 `20261122-02` 上线）
- **独立 API Worker（`worker/`）**：新建独立 Worker `kivotos-archive-api` 绑定自定义域 `https://ba-api.somethingnicehere.com`，**关闭 `workers_dev` 与 `preview_urls`**（实测 `workers.dev` 返回 `404` 不可绕过），挂载生产 D1 `STATS_DB`。统一路由 `/api/downloads`、`/api/likes`、`/api/download`、`/api/geo`；新增 `worker/src/cors.js`（仅放行主站、`*.kivotos-unofficial-expressions.pages.dev`、`localhost`；`/api/download` 兼容内置浏览器 `navigate` 空 Referer 跳链而拦截 cross-site 非导航子资源请求）。
- **Zone WAF 5/5 与缓存结论**：在 `somethingnicehere.com` 新增 WAF 规则 4–5（备份 `.cache/zone-security-backup/20261122_024714_waf_batch2_final.json`），入口直接 403 拦截脚本/空 UA、伪造 Referer、未知路径、非 GET/POST/OPTIONS 及无/跨域 Origin 的 POST。实测验证 Cloudflare Zone Cache Rules 不会在 Workers Custom Domain 前运行（无 `CF-Cache-Status`），已清空实验规则并改用 Worker 内部 `caches.default`（GET 缓存 15–20s、POST 自动 purge）保护 D1 读。
- **前端与纯静态 Pages**：`public/js/app.js` 经 `API_BASE`（本地 `""` / 线上 `https://ba-api.somethingnicehere.com`）分流，所有 POST 改为 `Content-Type: text/plain;charset=UTF-8` 零预检简单请求，`syncActiveSpriteLike` 防抖提至 `500ms`，`/api/downloads` GET 平时走 `cache: "default"`；`index.html` 加 `ba-api` preconnect 并升至 `v=20261122-02`；**彻底移除 `functions/` 目录**，使 `*.pages.dev` 100% 纯静态（`uses_functions=false`，访问 `/api/downloads` 回退 SPA HTML）。
- **测试**：8 套本地脚本 **292/292** 全绿，`gen_valid_sprites.py --check` 通过，`worker` `--dry-run` 通过，`dev_server.py` 冒烟通过。
- **部署**：Worker Version `63fa8e10-f6d1-41d0-861e-0d4261fb4aa9`；Pages 预发 `2e7c3b72` 验毕已删（404）→ 生产 `4ef420b1`（`uses_functions=false`，对应代码提交 `6c14deb`）；线上 SHA256 与本地逐字节一致，D1 245,772，`ba-api` 全量功能/WAF 403/400/200/204 与 `ba-cdn` 校验 0 失败。
- **回滚锚点**：Pages 上一生产部署 `c9effbbc`（含旧 Functions，版本 `20261122-01`）；Worker Version `63fa8e10`；WAF 全量备份 `.cache/zone-security-backup/*_waf_batch2_final.json`。

### 2026-11-22 02:22 · 批次 17（第一批加固）：路径白名单 / query 校验 / 砍 geo 与 DDL 浪费 / 批量 ZIP 保护（版本 `20261122-01` 上线）
- **路径白名单**（`scripts/gen_valid_sprites.py` → `shared/valid_sprites.js`，放 `functions/` 外避免暴露路由）：按 `CFID_x/folder -> count` 精确校验 **357 组 / 68,670 张**（消除 26 个跨作者同名目录冲突，拒绝前导零），写入 `likes.js`（GET/POST）和 `download.js`（假路径 0 次出站 fetch 直接 400）；`update_catalog.py --apply` 自动联动重建；已核实线上 D1 `sprite_likes` 433 行全部合法。
- **Query 严格白名单 + 惰性 DDL**：`downloads.js` GET/POST 禁任何多余 query；`likes.js` GET 仅认单 `path`、POST 禁 query；`download.js` 仅认单 `path`/`name`；`geo.js` 仅 GET/HEAD/OPTIONS 且仅认 `country`。`downloads.js`/`likes.js` 改为仅捕获 `no such table` 时才建表，消除热路径 `CREATE TABLE IF NOT EXISTS` 双倍 D1 查询。
- **省配额与批量 ZIP 防误杀**：`app.js` 生产环境 `detectVisitorLanguage()` 优先走零成本 `/cdn-cgi/trace`（`?country=` 本地解析，并修复未写 sessionStorage 问题），仅 trace 不可达或本地才调 `/api/geo`；`buildZipBlob` 与 `downloadBasketDirect` 统一用 `concurrency = 4` + 大包（>120 张且走 `r2_cdn`）`22ms` 派发节奏控制；`fetchSpriteBlob` 与 `probeTierHealth` 遇 HTTP 429 不再把主图床判死降级；Cloudflare Zone 限速规则 `ba-cdn` 从 `200 req/10s` 放宽至 **`600 req/10s`**（已前后备份 `.cache/zone-security-backup/`）。
- **测试**：8 套测试脚本 **280/280** 全绿（changelog 35、banner 40、downloads 21、download proxy 25、lang_hint 11、新增 `likes_api.test.js` 28、telemetry 20、UI 100），`gen_valid_sprites.py --check` 通过，`wrangler pages functions build` 编译通过。
- **部署**：预发 `ed075b17`（21 项在线冒烟全绿后已清理删除）→ 生产 `c9effbbc`（版本 `20261122-01`，对应提交 `d86e922`）；线上核心文件 SHA256 与本地一致，D1 245,637、所有接口与 `ba-cdn` 校验通过。
- **回滚锚点**：上一生产部署 `d22152b6`（版本 `20261121-28`）。


### 2026-11-22 01:38 · 批次 16：API / WAF / 旧预览安全加固（版本 28，Functions/`_headers` 更新）
- `/api/download`：仅 GET；拒绝跨站（Sec-Fetch-Site/Origin）；600 次/分/IP 边缘限流；上游 8s 超时；文件名限 200 字符；移除失效的 r2.dev。
- `/api/likes`、`/api/downloads`：POST 增加跨站拒绝；JSON 响应加 nosniff；500 不再回传内部错误。
- WAF：防盗链 Referer 从 `contains` 改为精确/`ends_with`，伪装后缀与恶意 query 实测 403；空 Referer（直接打开/部分 WebView）仍放行。
- `_headers` 增加 HSTS、`X-Frame-Options: DENY`、Permissions-Policy；线上首页实测生效。
- 清理 **11 个旧 preview 部署**（保留最新干净预览 `695606cd` 与全部 production 回滚部署）；旧别名 `verify-20261121*` 已 404。
- 测试：UI 97、四灯 20、downloads 17、download proxy 18、横幅 40、日志 35、气泡 11 全绿。
- 部署：预发 `695606cd` → 生产 `d22152b6`；静态版本仍 28，核心静态文件 SHA256 未变；API/图床/WAF 复核正常。
- 回滚锚点：上一生产部署 `b3be5803`（版本 28 的静态+旧 Functions）。


### 2026-11-22 01:18 · 批次 15：清理网站“额度 / 无限下载”文案（版本 28 上线）
- 移除网站 5 语言里所有免费读取额度、Class B 配额、`10M` / `1,000 万`、`No limits` / `无限额` / `永不受限` 等表述。
- CDN 控制台：`r2_cdn` 说明去掉“配额保护”；已停用 R2 线路改为中性说明“已停用，不再承接流量”；更新日志删除“节省 D1 额度 / quota”表述；页头英文 `Free fan archive` → `Non-commercial fan archive`；README 同步清理。
- 用户可见效果：不再暴露后端免费额度或“无限下载”信号；功能与语义不变。
- 测试：UI **97**、四灯 20、downloads 16、横幅 40、日志 35、气泡 11 全过；CSS 平衡。
- 部署：预发 `99ca1c38` → 生产 `b3be5803`；线上版本 28、核心文件 SHA256 与本地一致；API/图床/WAF 复核正常。
- 回滚锚点：上一生产部署 `36698ca4`（版本 27）。


### 2026-11-22 00:34 · 批次 14：底部间距 / 四灯逻辑 / R2 不可用状态（版本 27 上线）
- **底部间距**：`.page-shell` 底部内边距桌面 76→**24px**、手机 86→**24px**；`.site-footer` 底部外边距 24→**16px**，footer 贴紧主内容。
- **四灯**：NET 阈值 800/2500ms → **250/800ms**（几百 ms 黄、>800ms 红、离线红）；CDN 新增 `cdnChainDown` 硬失败 + `allTiersDown` + 离线判定，整条图床链不可用 → **红灯快闪**；主层失败但镜像可用仍**黄灯 FALLBACK**。
- **R2 控制台**：改为现成“不可用”状态（LED 彻底熄灭、灰灯座、徽章“不可用”），移除锁图标方案；不再探测 r2.dev，仍不可选。
- 测试：UI **96**、四灯 **20**、downloads **16**、横幅 40、日志 35、气泡 11 全过；CSS 括号平衡/无粘连。
- 部署：预发 `45f53c94` → 生产 `36698ca4`；线上版本 27、核心文件 SHA256 与本地一致；API/图床/WAF 复核正常。
- 回滚锚点：上一生产部署 `36b948e4`（版本 25；版本 26 为纯本地未上线）。


### 2026-11-21 20:45 · 批次 13：r2.dev 退出自动降级 + downloads POST 加固（版本 25 上线）
- **r2.dev 退出自动链路**：新增 `RETIRED_CDN_TIERS = new Set(["r2"])` 与 `AUTO_FALLBACK_TIERS`；自动降级、逐文件回退、探针推进、导出取图全部改用 5 层可用链路；控制台仍按 `AUTO_CDN_TIERS` 渲染 6 行（**外观零变化**），r2 行不可选（点击只抖动提示）。
- **downloads POST 加固**：同源 Origin 校验（无 Origin 的 WebView 仍放行，跨站 Origin 403）、边缘缓存限流 **60 次/分/IP**（限流时返回 200 persisted:false，不报错）、delta 必须为 ≥1 数字（空 body/非法值 400）；GET 逻辑与计数展示不变。
- **用户影响评估**：POST 失败被前端静默忽略，导出/下载/ZIP 不受影响；仅极端高频导出（>60 次/分/IP）的计数可能少记。
- 测试：新增 `downloads_api.test.js` **16/16**；UI **91/91**、横幅 40、日志 35、气泡 11、四灯 18 全过。
- 部署：预发 `585d08f3` 通过 → 生产 `36b948e4`；线上版本 25、四个核心文件 SHA256 与本地一致；线上 API 实测：GET 200、合法 POST +1、空 body 400、跨站 403、OPTIONS 204、HEAD 405。
- 回滚锚点：上一生产部署 `a5aba611`（版本 24）。


### 2026-11-21 20:35 · 批次 12：Cloudflare 防刷加固（无代码变更、无需部署）
- **WAF 自定义规则（现 3/5 条）**：新增 `ba-cdn` 上「URL 带 query string 一律 Block」，专门拦 cache-busting 刷 R2；原空/脚本 UA、第三方 Referer 防盗链规则保留。
- **限速**：ba-cdn 每 IP 从 1000 次/10s 收紧到 **200 次/10s**（超限封 10s；免费 zone 仅 1 条限速规则）。
- **r2.dev 公共访问已关闭**；自定义域 `ba-cdn.somethingnicehere.com` 正常。前端防线逻辑复核后**无需改动**（`r2` 层在主链路健康时本就锁定、选中已被 `applyTierSelection` 拒绝；自动降级会快速跳过失效层；图片 URL 无 query 不会被误伤）。
- 兼容性实测：正常图片 200（页面/预览域/X/微信 UA/空 Referer）、第三方 Referer 403、空 UA 403、query 403、r2.dev 401、pages.dev 首页与 API 200。
- 备份：`.cache/zone-security-backup/<ts>_{waf_rules,rate_rules,r2_bucket,verify_after}.json`（回滚：PUT 回 ruleset / 重新启用 r2.dev）。
- **待办（需人工）**：Dashboard → Billing → Billable Usage → Budget alerts 建一个 $1 提醒（Cloudflare 无公开 API，脚本 404）。


### 2026-11-21 19:44 · 批次 11c：去掉角色面板右上角装饰（版本 24 上线）
- 移除角色信息面板（`.inspector-pane`）右上角的 HUD 小直角装饰。
- 部署：预发 `1c0030f7` 通过 → 生产 `a5aba611`；线上版本 24、核心文件 SHA256 与本地一致、接口正常（D1 234,955）。
- 回滚锚点：上一生产部署 `867ba3ec`（版本 23）。


### 2026-11-21 19:39 · 批次 11b：气泡动效复原（版本 23 上线）
- 按反馈**撤销批次 11 里的气泡性能改动**：删除「opacity 脉冲替代」与「关闭容器闪烁」的 ≤1024 覆盖，`lang/creator/sets/splitter` 气泡恢复原有的 `bubblePulseFlash` / `splitterBubblePulseFlash` 闪烁与容器 `setsDoubleFlash`。
- 批次 11 的其余改动**保留**：手机 toast 紧凑化、保存浮层去右上角装饰与警告区重排、礼花粒子/45fps 优化。
- 部署：预发 `dbfecc39` 通过 → 生产 `867ba3ec`；线上版本 23、核心文件 SHA256 与本地一致、接口正常（D1 234,903）。
- 回滚锚点：上一生产部署 `8d895d04`（版本 22）。


### 2026-11-21 19:37 · 批次 11：手机 toast / 保存浮层 / 动效性能（版本 22 上线）
- **手机保存提示（toast）**：改为右下角紧凑小卡（`width: min(348px, …)`、`env(safe-area-inset-bottom)` 安全区、标题/副标题单行省略、按钮与关闭收紧）；≤360px 窄屏自动换行并让按钮独占一行。
- **内置浏览器保存浮层**：去掉右上角小直角装饰；红色提示区改为「徽章 + 复制链接」同一行、正文占下一行的网格结构；预览区/按钮/错误条继续收敛，按钮桌面右对齐、手机整行。
- **动效性能（手机/平板）**：教程气泡闪烁从 `box-shadow` 重绘改为仅 `opacity` 脉冲；容器级 `hint-flash/sets-flash` 闪烁在 ≤1024 关闭；礼花粒子 48/64/88 → **36/50/88**，手机端只画矩形（星星仅桌面），并限制到 ~45fps（帧间隔 20ms）。
- 测试：`ui_sharp_panels` **87**、`changelog_pill` 35、`creator_x_banner` 40、`lang_hint` 11、`telemetry_lights` 18 全部通过；CSS 括号平衡/无粘连。
- 部署：预发 `493c7538` 通过 → 生产 `8d895d04`；线上版本 22、四个核心文件 SHA256 与本地一致、接口正常（D1 234,888）。
- 回滚锚点：上一生产部署 `2a82c982`（版本 21）。


### 2026-11-21 19:26 · 批次 10：UI 精修 + 内置浏览器助手 + 日语回退（版本 21 上线）
- **默认语言回退**：IP 检测失败/未知国家时默认 **日语**（`app.js` 初始 lang / 检测失败 / i18n 兜底 + `geo.js` 两条回退 + `<html lang="ja">` + 本地 dev mock）；单元验证 unknown/XX/异常 → jp，DE → en，SG+zh → zh_cn。
- **更新日志**：胶囊加载时的**双闪黄光已移除**（胶囊左侧琥珀点 0.26s 快闪保留）；日志弹层内**最新一天**的红色“新增差分”行左侧标记改为**琥珀色圆点、同样 0.26s 快闪**。
- **内置浏览器助手**：橙色提示条改为仅 `isInAppWebView()` 命中时显示；保存相册弹层重做为直角 HUD（红色提示区重排、方角按钮/预览/错误条、手机端按钮整行）；普通手机浏览器的「存入相册」入口与 toast 按钮已移除（普通浏览器保持直接下载）。
- **精修面板**：更新日志/下载浮层/注意栏/免责声明浮层全部直角化；免责声明语言 Tab 不再被裁切、右上角与绿横幅四角小直角装饰移除；下载浮层去掉冗余内部胶囊并收紧。
- **平板顶栏**：761–1200px 单行显示（左侧品牌、右侧所有控件紧凑靠右），≤780 隐藏 MoeTalk 文字（仅图标），窄平板换行居中兜底；品牌字标改为 **KIVOTOSUE**（连写、同字距）。
- 测试：`ui_sharp_panels` **78**、`changelog_pill` **35**、`creator_x_banner` **40**、`lang_hint` **11**、`telemetry_lights` **18** 全部通过；CSS 括号平衡/无粘连。
- 部署：预发 `83c4f3b9` 通过 → 生产 `2a82c982`；线上版本 21、四个核心文件 SHA256 与本地一致、接口正常（D1 234,829）。
- 回滚锚点：上一生产部署 `18868975-0fd6-469d-8038-c85f62201be8`（版本 08）。


### 2026-11-21 11:30 · 批次 9：创作者 X 链接 + 绿色公告横幅正式上线（版本 08）
- 部署：首次 `wrangler pages deploy` 遇 `fetch failed`（网络抖动），核对部署列表确认无半成品后重试成功；生产部署 `18868975-0fd6-469d-8038-c85f62201be8`。
- 线上验收：版本 `20261121-08`；`index.html` / `style.css` / `app.js` / `catalog.json` 与本地 **SHA256 逐字节一致**；首页含绿色公告横幅、X CTA `https://x.com/RMorXS`、动态 `{pct}` 文案（90%）；线上 catalog 中 CFID_6 链接 = Bilibili + X；5 语言文案齐全；直角居中布局/角标/手机断点样式齐全；四接口正常（D1 205,018）；OPTIONS 204；`_headers` 缓存策略正常。
- 回滚锚点：上一生产部署 `0e8c1dc6-e20f-4890-8fae-5e856251a3f0`（版本 06）。
- 本地预览服务已停止。


### 2026-11-21 11:28 · 批次 8：创作者 X 链接 + 绿色公告横幅（已推送，**未部署**）
- `CFID_6 人名or朽神RM` 增加 X 主页 `https://x.com/RMorXS`：数据写入 `catalog.json`（荣誉墙卡片 + 声明面板自动渲染），同步更新 `build_catalog.py` 覆盖配置与 README 表格，重建数据不会丢链接。
- 荣誉墙上方新增居中的直角 HUD 绿色公告框：X 图标 + NEW 徽章 + 标题/副文案 + 「前往 X 关注」按钮；文案按 catalog 动态计算「本站 {pct}% 的差分都出自他手」（当前 61,697/68,670 = **90%**），5 语言齐全；平板全宽、手机堆叠按钮独占一行。
- 测试：`creator_x_banner.test.js` **40/40**；回归 胶囊 34/34、语言气泡 11/11、四灯 18/18。
- 提交 `70a29cf` 已推送（推送时遇到一次 GitHub TLS 握手抖动，重试成功）；远端 7 个文件与本地 git blob **逐字节一致**。
- **未部署**：线上仍 `20261121-06`（部署 `0e8c1dc6`），等确认后再走预发→生产。


### 2026-11-21 02:46 · 批次 7：手机端语言气泡 6 秒自动消失（桌面不变）
- 首访语言提示气泡：**手机 / 紧凑移动视口**下显示 6 秒后自动淡出；桌面端保持原行为（一直显示到用户点击气泡或操作语言选择器）。
- 实现：新增纯函数 `langHintAutoHideMs(isMobile)`（移动 6000ms / 桌面 0）；`triggerLangAttention()` 里仅当返回值 > 0 才挂 `setTimeout(hideLangBubble, …)`，手动关闭时会 `clearTimeout` 防重复；沿用站点既有 `isTouchMobile()`（≤1024px 或移动 UA）判定。
- 测试：新增 `scripts/lang_hint.test.js` **11/11** 通过（移动 6s / 桌面 0 / 仅移动端排期 / 手动关闭清理 / 淡出保留）；`changelog_pill` **34/34**、`telemetry_lights` **18/18** 回归通过。
- 部署：预发 `bfe5ab58` 通过 → 生产 `0e8c1dc6`；版本 `20261121-06`。
- 线上验收：首页版本 06；`index.html` / `app.js` SHA256 与本地一致；JS 含纯函数/移动端排期/清理逻辑；接口正常。
- 回滚锚点：上一生产部署 `a8357e9d-4883-4dc9-8501-69dffbf1d8cd`（版本 05）。


### 2026-11-21 02:31 · 批次 6：胶囊提醒视觉修订（整体闪 / 更强 / 本体不黄 / 点闪更快）
- 按反馈调整：黄光**覆盖整个胶囊**（`::after` 改用 `inset:-3px` 全宽金色渐变 + 双层外发光，不再是左侧径向光斑）；双闪更硬更快（0.52s × 2、14% 即满亮，延迟 0.35s）。
- **胶囊本体恢复原色**（移除琥珀背景/描边/文字色覆盖），只有左侧圆点变琥珀色；点从 6px → 7px，闪烁周期 0.62s → **0.26s**，并带缩放与强光晕，更抢眼。
- 保持性能与无障碍：动效仍只动 `opacity/transform`，胶囊闪两次后停止；`prefers-reduced-motion` 下关闭闪烁但保留琥珀点。
- 测试：`changelog_pill.test.js` **34/34**；灯光回归 **18/18**；预发 `e4612ff8` 通过 → 生产 `a8357e9d`。
- 线上验收：版本 `20261121-05`；`index.html` / `style.css` / `app.js` SHA256 与本地一致；CSS 含全宽闪光/0.26s 点闪/琥珀点且无本体变黄规则；接口正常。
- 回滚锚点：上一生产部署 `936ac52a-3b23-41c5-8b94-309d138110d7`（版本 04）。


### 2026-11-21 02:24 · 批次 5：更新日志胶囊智能化（日期自动 / 红字差分 / 黄光提醒）
- 胶囊日期不再硬编码：自动取 `CHANGELOG_ENTRIES` 里**最新日期**（格式 `MM.DD`），当前 `11.21`；`index.html` 静态 fallback 同步为 `11.21`。
- 新增条目结构约定：新增差分那一行写成 `{ text: "...", red: true }`（本次 5 语各标 1 行），弹窗内该行**红色加粗**。
- 若最新条目含红字：胶囊加载时**双闪两下暖黄光**（纯 CSS `opacity/transform`，0.92s × 2，延迟 0.4s，合成层友好），左侧小点变琥珀色并**常驻快速闪烁**；否则自动恢复普通样式（下次日记若无红字即自动复位）。
- 无障碍/性能：`prefers-reduced-motion` 下关闭闪烁；动效只跑一次不循环（点闪烁为小元素 `opacity/box-shadow`），无 JS 定时器。
- 测试：`node scripts/changelog_pill.test.js` **31/31** 通过；灯光回归 **18/18** 通过；预发 `9727f27c` 验证通过后生产部署 `936ac52a`。
- 线上验收：版本 `20261121-04`；四个核心文件 SHA256 与本地一致；胶囊静态 fallback 11.21；JS/CSS 关键标记齐全；geo/downloads/likes/download 接口正常；D1 正常；新差分图床抽样 200。
- 回滚锚点：上一生产部署 `8271ad77-7a32-430b-bddf-6b23df867dbf`（见 §10）。


### 2026-11-21 02:06 · 批次 4：正式部署（预发测试 → 生产 → 全面验收）
- 先 `--branch=verify-20261121` 做 **preview 预发部署**（`cf025722`），验证上传/函数/静态产物流程；预发首请求 `/api/geo` 出现一次瞬态 404，复测即 200（传播延迟，非缺陷）。
- 生产部署两次：`6ad1b15d`（内容版）与 `8271ad77`（修正 `index.html` 静态 fallback 文案 68,073→68,670 后重部署）。**当前线上 = `8271ad77`**。
- 验收：首页 `?v=20261121-03`；`index.html` / `style.css` / `app.js` / `catalog.json` 与本地 SHA256 **逐字节一致**；线上 catalog 68,670/145/357/11（Kei 1257 + 组350 321、Seia 869 + 组351 276）；geo/downloads/likes/download 四接口正常；OPTIONS 204、HEAD 405（符合已知行为）；`_headers` 缓存策略生效；新差分 6 层链路全 200；D1 计数正常。
- 回滚锚点：旧生产部署 `27242bf3-53fd-4a16-a03a-fb779dbdedf5` 仍在（见 §10）。


### 2026-11-21 02:10 · 批次 3：真实信号指示灯 + 新增 597 张差分（代码/镜像已推送，**未部署**）
- **灯**：4 颗全部改为真实信号——FNC = 主页唯一一次 `GET /api/downloads` 的结果；DB = 同响应 `persisted/source`；CDN = 现有 `tierHealth`（真实图片加载 + 层级探针）；NET = 同请求 RTT + `navigator.onLine`。合并了 init 里两次重复请求（每页省 1 次 Functions 调用 + 1 次 D1 读）；弹层 60s 缓存、仅「测速」强制请求；非 200/断网时 DB 灯不再卡绿。`TELEMETRY_PURE` 纯函数 14 个逻辑断言 + 4 个静态断言，共 18/18 通过。
- **数据**：上游 11-21 00:55 提交（数据版本 `261121.005503`）新增 Kei `CharID_93-350`（321 张）与 Seia `CharID_132-351`（276 张）。下载校验 0 失败 → 镜像仓库提交并 push → R2 上传（2 张验头 + 595 张全量，失败 0；清单漏记 1 条后重跑补齐）→ `files.json`/`Char.json` 更新 → `update_catalog.py --apply` → 68,073→68,670 张、355→357 组、CFID_6 61,100→61,697。
- **站内数字**：`index.html` 版本号升 `20261121-03`；5 语 hero/credits/图床说明与 `CHANGELOG_ENTRIES` 全部更新为 68,670；README 同步。
- **未部署**：线上仍是 `20261121-02` 旧部署（本轮只 push 代码与镜像，未跑 wrangler deploy）。
- 回滚：见 §10。

### 2026-11-21 02:05 · 批次 2：线上全面体检 + 工作记录机制 + 首次本地提交
- 线上全面只读体检：9 个静态文件（index.html/style.css/app.js/catalog.json/fflate/favicon/校徽/音频/字体）SHA256 与本地**完全一致**；`/api/geo`、`/api/downloads`、`/api/likes`、`/api/download` 全正常；OPTIONS 预检 204；6 层图床探针全部 200；`_headers` 缓存策略生效（css/js/data must-revalidate、assets 30 天）；Pages 部署列表无新增。
- 观察（**只记录，未改**）：站点没有 `404.html`，Cloudflare Pages 对不存在的路径（含 `/assets/*`、`/api/*`）统一回退到 `index.html` + **200**；若需要真 404 语义，后续可加 `404.html`。
- 新增 `AGENT-WORKLOG.md`（交接变更流水，每次改动追加一条），并在 §1 登记位置、§8 增加更新规则。
- 首次本地提交（**未 push、未部署**）：HEAD 从 `eee3c1c` 前进 1 个本地 commit；线上版本仍 `20261121-02`。
- 回滚：见 §10（已按「已本地提交」状态更新）。

### 2026-11-21 01:45 · 修缮批次 1（只在本机，未 commit / 未 push / 未部署）
- `README.md`：4-Tier → **6-Tier**（补 T3/T4 自建镜像、T5/T6 上游兜底、Quota Guards）；项目结构补 `HANDOVER.md` / `wrangler.toml` / 4 个 Functions / `sync_r2.py`；体积 10.32 → **10.51 MB**；部署章节改为 4 个边缘接口 + D1 降级说明。
- 新增 `scripts/sync_r2.py`：R2 增量同步。默认只读计划模式、成功后追加清单（可续跑）、永不删除、硬跳过 `CFID_5`、`--apply` 才上传，另有 `--check` / `--verify` / `--only-file`。
- **修正 §7.2 的误判**：jsDelivr 403 复测为偶发抖动（同 URL 稍后 200），因此**没有**改 `app.js` 的镜像 URL；逐文件 6 层回退已覆盖该场景。
- 验证证据：`py_compile` OK；真实 plan = 本地 68,073 / 已上传 68,073 / 待上传 **0**；伪镜像测试覆盖「CFID_5 跳过、<100B 跳过、`--check` exit 1、无 token 拒绝 apply、待上传 0 时 apply 为安全 no-op、`--only-file` 过滤」；`--verify 3` 三个随机对象均 200；`index.html` / `app.js` / `style.css` SHA256 与备份一致；线上版本仍 `20261121-02`。
- 未提交内容：`M README.md`、`?? AGENTS.md`、`?? scripts/sync_r2.py`；回滚见 §10。
- 注意：`sync_r2.py` 尚无真实上传记录（当前 0 待上传）；首次真实使用按 §5.5 小批量起。

### 2026-11-21 01:10 · 首次接手巡检（只读）
- 通读 `HANDOVER.md`、`README.md`、`functions/*`、`scripts/*`、`catalog.json`、`index.html`、`app.js` 关键路径。
- 核实：仓库干净且 `HEAD == origin/main`；线上版本 `20261121-02` 与本地一致；Pages 最新部署 `2026-11-20T16:27:17Z`。
- 核实：D1 累计导出 **184,684**；likes / downloads / geo 三接口正常；主图床 `CF-Cache: HIT`。
- 核实：6 层链路代码与 6 个上游 base 一致；`_headers` 缓存策略；本地 dev_server 的 `/sprites/`（`索引.csv`）与 mock API。
- 发现并记录 §7 十项（文档 4→6 层、jsDelivr `@main` 403、R2 无同步脚本、cf_r2_status 假阴性等）。
- 本次仅新建本 `AGENTS.md`，**未修改任何其他文件**、未部署、未提交。

### 后续可选动作
1. ~~更正 README 4-Tier → 6 层~~ ✅ 已完成（批次 2）。
2. ~~修 jsDelivr `@main`~~ ❌ 已撤销：偶发故障，不改代码（见 §7.2）。
3. ~~补 R2 增量同步脚本~~ ✅ 已完成（批次 2 建立、批次 3 首次真实使用）。
4. ~~在 HANDOVER 补数据更新流程~~ ✅ 已完成（批次 3）。
5. ~~部署上线~~ ✅ 已完成（批次 4，生产部署 `8271ad77`，版本 `20261121-03`；回滚锚点 `27242bf3-…`）。

---

## 10. 回滚手册（2026-11-22 第二批加固后）

当前状态：批次 1–20 已提交并 push；**线上 Pages 仅余纯静态部署** `1ee1f3bd`（现网，`v=20261122-03`）与 `4ef420b1`（纯静态回滚锚点，`v=20261122-02`）；**全账号仅余唯一 Worker** `kivotos-archive-api`（Version `f1e3f2f6-b6b6-40eb-a1ba-763c35299b34`）。如需极早期代码请从私有 Git 提交恢复，被清理的 3 个旧 Worker / DNS / Redirect 备份在 `.cache/cf-account-backup/20261122_103130/`；WAF 备份在 `.cache/zone-security-backup/`。

| 变更 | 回滚方式 |
|---|---|
| 前端三件套 + catalog（`app.js` / `style.css` / `index.html` / `catalog.json`） | `git revert <commit>` 或 `git reset --hard <上一个提交>`；catalog 另有 `.cache\catalog_backup_*.json` |
| 独立 API Worker（`worker/`）与 WAF 规则 4–5 | 回滚代码后执行 `wrangler rollback` 或重新部署；WAF 用 `.cache/zone-security-backup/*_waf_before.json` 或 `*_rate_before.json` PUT 还原 |
| 新增脚本（`sync_r2.py` / `update_catalog.py` / `gen_valid_sprites.py`） | 随 commit 回滚即可；R2 上传不会因代码回滚自动删除 |
| R2 新增 597 个对象 | 只新增不覆盖。如需撤回：`wrangler r2 object delete kivotos-expressions/<CFID>/<folder>/<idx>.webp --remote`（逐个），或保留不管（未被 catalog 引用时不会被下载） |
| 镜像仓库 597 个文件 | `git revert` 镜像仓库提交 `feat(mirror): add CharID_93-350 …` 后 push |
| 线上 Pages 部署回滚 | `POST /accounts/170b42945c8a27a953e493f6ede010f7/pages/projects/kivotos-unofficial-expressions/deployments/4ef420b1/rollback`（回到纯静态 `20261122-02`，UUID 全称查 API）；更早代码需从私有 Git 检出再手动部署 |

```powershell
cd F:\TEST\Kivotos-Expression-Archive

# 撤销最近一次提交（保留改动）或回到任意提交
git reset --soft HEAD~1
git log --oneline -5          # 找到要回到的提交
git reset --hard <commit>

# 只还原某个文件
git restore --source=<commit> -- public/js/app.js

# catalog 从备份还原
Copy-Item .cache\catalog_backup_<ts>.json public\data\catalog.json -Force
```
- 基线锚点：`eee3c1c`；备份目录 `.cache\backup-20261121\` 与 `.cache\backup-20261121-b2\`。
- 部署方式：手动 `wrangler pages deploy`；Pages 项目**无 Git 自动部署**，push 不会触发上线（已验证 deployment_trigger=ad_hoc）。
