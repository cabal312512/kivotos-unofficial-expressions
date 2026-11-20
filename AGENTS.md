# AGENTS.md — 接手工作手册 / 状态台账

> **这份文件是什么**：本项目（Kivotos Expression Archive）的「一页速览 + 操作手册 + 状态日志」。
> 每次接手先读本文件，再读 [HANDOVER.md](./HANDOVER.md)（部署细节与 UI 禁忌的原始来源）。
> **每次收尾必须回来更新「9. 状态日志」与变化过的数字/版本。**
> 首次建立：2026-11-21（接手巡检，只读核查，未改动任何其他文件）。

---

## 0. 一分钟速览

- **是什么**：《碧蓝档案》非官方**表情差分归档站**。纯静态站 + Cloudflare Pages Functions + D1，6.8 万张 WebP 走 6 层 CDN 容灾；浏览器内无损转透明 PNG、打包 ZIP。
- **线上**：<https://kivotos-unofficial-expressions.pages.dev/>（Cloudflare Pages 项目 `kivotos-unofficial-expressions`）
- **仓库**：`cabal312512/kivotos-unofficial-expressions`（本目录），外加独立全量图床镜像仓库 `cabal312512/kivotos-expressions-mirror`
- **规模**：68,073 张差分 / 145 名角色 / 355 个差分组 / 11 位作者 / 13 个学校 / 5 种语言（EN·JP·KR·简·繁）
- **技术形态**：无构建、无框架、无测试、无 CI。前端 = `public/` 三个大文件；后端 = `functions/api/*.js` 四个边缘接口。

---

## 1. 路径地图

| 位置 | 作用 | 备注 |
|---|---|---|
| `F:\TEST\Kivotos-Expression-Archive` | 主站仓库（本目录） | 部署源 = `public/` |
| `F:\TEST\kivotos-expressions-mirror` | 独立全量图床镜像仓库 | 68,073 个 `.webp`，约 1.13 GB；CFID_5 已于 11-20 删除 |
| `F:\TEST\MoeTalk_BA_Faces` | 本地差分源数据 | `按角色\`（约 1.08 GB）、`索引.csv`（68,291 行，含 CFID_5） |
| `F:\TEST\MoeTalk_BA_Faces\_meta` | 上游元数据 + 凭据 | `Char.json` / `CharFaceInfo.json` / `CustomFaceAuthor.json` / `files.json` |
| `F:\TEST\MoeTalk_BA_Faces\_meta\cf_api_token.txt` | **Cloudflare API Token** | 只读引用，**禁止**写入仓库、日志或回复 |
| `.cache\`（gitignored） | 本机临时工作区 | `r2_done.txt`（68,073 条已上传 R2 清单）、`tools\node_modules\wrangler`(4.163.0)、本地点赞/下载计数 |
| `.cache\backup-20261121\` | 2026-11-21 修缮前基线 | README / app.js / index.html / style.css / AGENTS.md 原始副本 + anchor commit `eee3c1c` |
| `AGENT-WORKLOG.md` | 交接变更流水（每次改动追加一条） | 与 `AGENTS.md` 配套：手册 = 当前状态，worklog = 变更历史 |
| `public\` | 唯一部署产物 | 183 个文件，约 10.51 MB |

---

## 2. 架构（三层，别混）

**① 静态前端（`public/`）** —— 看图和导出 100% 不依赖后端
- `index.html` 690 行：骨架 + 顶栏 4 灯胶囊 + 6 层图床控制台 + 下载/遥测浮层 + 多模态窗
- `css/style.css` 6,902 行：Schale Daylight Glass 风格、响应式 Bottom Sheet
- `js/app.js` 5,535 行单文件 IIFE：**5 语言 i18n 内嵌**、虚拟滚动网格、6 层 CDN 自动降级、PNG/ZIP 导出、点赞、更新日志（`CHANGELOG_ENTRIES` 手写数组）
- `vendor/fflate.min.js`：浏览器端 ZIP（不要升级/替换）
- `data/catalog.json`：单行 minified JSON，前端唯一数据源

**② 边缘后端（`functions/api/`）**
- `geo.js`：`request.cf.country` → 语言；未知国家默认 `kr`
- `likes.js`：单差分点赞，D1 `sprite_likes` + 边缘缓存限流（20s 冷却 / 每 IP 每分钟 25 次）
- `downloads.js`：全站累计导出计数，D1 `site_counters`，POST 单次上限 2000
- `download.js`：仅供 App 内嵌浏览器用的附件代理（多上游依次尝试）
- ⚠️ 这四个接口**不支持 HEAD**（返回 405），健康检查一律用 GET

**③ 图床链路（`app.js` 中 `AUTO_CDN_TIERS`，实为 6 层）**
1. `r2_cdn`：`ba-cdn.somethingnicehere.com`（R2 + 自定义域 + 边缘缓存）← 默认主链路
2. `r2`：`pub-dd7c68047288490aaed41bf7e8b16858.r2.dev`（直连 R2，主链路健康时锁定，保读配额）
3. `mirror_jsdelivr`：自建镜像走 jsDelivr
4. `mirror_github`：自建镜像走 GitHub Raw
5. `jsdelivr`：上游 MoeTalk 走 jsDelivr
6. `github`：上游 MoeTalk 走 GitHub Raw
- 探针 = `CFID_6/CharID_104/0.webp`；单文件 404 只做逐文件回退，整源失败才推进 `autoTierIdx`；离线时不推进。
- 路径规则：`{CFID_n}/{CharID_x[-suffix]}/{idx}.webp`

---

## 3. 线上基础设施实况（2026-11-21 01:10 +08 实测，下次直接对比）

| 项 | 实测值 |
|---|---|
| 线上 HTML | 200；`style.css?v=20261121-02`、`app.js?v=20261121-02`（**与本地一致**） |
| Pages 最新生产部署 | `2026-11-20T16:27:17Z`（= 00:27 +08，对应 commit `eee3c1c`） |
| 仓库同步 | `HEAD == origin/main == eee3c1c`，工作树干净，共 39 个 commit |
| D1 累计导出 | **184,684**（`GET /api/downloads` → `source: d1`） |
| 点赞接口 | 200（样例 `CFID_6/CharID_104/0.webp` = 2） |
| /api/geo | 200（本机出口 IP 判定 `JP` → `jp`） |
| R2 | bucket `kivotos-expressions`；自定义域 `ba-cdn.somethingnicehere.com` 已启用；`r2.dev` 已启用 |
| 自定义域 CDN | 抽样 `CF-Cache: HIT`，`Cache-Control: immutable` 1 年，`Age≈62h` |
| Zone | `somethingnicehere.com` active（zone `3a83eae357357e65132ff4dee1508211`） |
| 图床抽样 | 2026-11-21 02:00 复测：6 层探针全部 200；CFID_0/1/4/6/9/10/11 共 6 张稀有作者样本均 200（§7.2 的 403 已消失） |
| 镜像仓库 | 68,073 文件 / 1,131,448,416 B；11 个 CFID 目录；工作树干净 |
| 本地源 | `索引.csv` 68,291 条（68,291 − CFID_5 的 218 = 68,073，与站点自洽） |

---

## 4. 数据契约（改数据前必读）

- `catalog.json` 顶层：`meta` / `creators` / `schools` / `characters`（**不是** students）。
- 每角色：`cid`、`key`、`names{en,jp,kr,zh_cn,zh_tw,pinyin}`、`schoolId`、`clubNames`、`avatar`、`totalSprites`、`creatorIds`、`sets[]`。
- 每组：`cfid`、`folder`、`group`（默认/旧版/组N）、`count`、`labels{idx: 表情名}`（仅 CFID_1、CFID_4 有名字）。
- 自洽校验：`sum(角色 sets[].count) == meta.totalSprites == 68,073`；已实测通过。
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

### 5.2 部署（手动，不要只依赖 GitHub 自动部署）
```powershell
$env:CLOUDFLARE_API_TOKEN = (Get-Content "F:\TEST\MoeTalk_BA_Faces\_meta\cf_api_token.txt" -Raw).Trim()
$env:CLOUDFLARE_ACCOUNT_ID = "170b42945c8a27a953e493f6ede010f7"   # 若提示缺 account
$env:PATH = "F:\TEST\Kivotos-Expression-Archive\.cache\tools\node_modules\.bin;$env:PATH"
cd F:\TEST\Kivotos-Expression-Archive
wrangler pages deploy public --project-name=kivotos-unofficial-expressions --branch=main
```
- `.cache\tools` 里已装好 **wrangler 4.163.0**（优先用，避免 `npx` 拉到未知新版）；若被清空：`npm i --prefix .cache\tools wrangler@4`。
- **cwd 必须是仓库根**，`functions/` 才会被一起部署；`wrangler.toml` 提供 `STATS_DB` 绑定。
- 部署前必须已 push，保证线上可回溯到 commit。

### 5.3 部署后验收（必做）
```powershell
# 1) 版本号是否生效（带 UA 防拦截）
$r = Invoke-WebRequest -Uri 'https://kivotos-unofficial-expressions.pages.dev/' -UserAgent 'Mozilla/5.0' -UseBasicParsing
[regex]::Matches($r.Content, '(style\.css|app\.js)\?v=([0-9A-Za-z_-]+)') | ForEach-Object { $_.Value }

# 2) 三个动态接口（GET）
Invoke-RestMethod 'https://kivotos-unofficial-expressions.pages.dev/api/downloads' -UserAgent 'Mozilla/5.0'
Invoke-RestMethod 'https://kivotos-unofficial-expressions.pages.dev/api/likes?path=CFID_6/CharID_104/0.webp' -UserAgent 'Mozilla/5.0'
Invoke-RestMethod 'https://kivotos-unofficial-expressions.pages.dev/api/geo' -UserAgent 'Mozilla/5.0'

# 3) 主图床抽样
Invoke-WebRequest 'https://ba-cdn.somethingnicehere.com/CFID_6/CharID_104/0.webp' -UserAgent 'Mozilla/5.0' -Method Head
```
- 失败回滚：Pages 控制台/API 可把旧 deployment 重新发布（`GET /accounts/{acc}/pages/projects/kivotos-unofficial-expressions/deployments`）。

### 5.4 重建 catalog（高风险，默认不做）
- 会连 GitHub 拉取上游元数据、重下 149 张头像与字体，可能改变 `catalog.json` 内容与素材。
- 执行前：确认工作树干净、`F:\TEST\MoeTalk_BA_Faces\_meta` 存在；执行后逐项 diff `catalog.json`（单行无法读 diff，用 Python 比对总数/差异项）。
- `npm run build:data` ≡ `python scripts/build_catalog.py`。

### 5.5 R2 增量同步（只在新增差分时需要）
```powershell
cd F:\TEST\Kivotos-Expression-Archive
python scripts/sync_r2.py                                # 计划模式（只读）：68,073 / 已上传 68,073 / 待上传 0
python scripts/sync_r2.py --limit 5 --show-commands 5    # 演练：只打印将要执行的 wrangler 命令
$env:CLOUDFLARE_API_TOKEN = (Get-Content "F:\TEST\MoeTalk_BA_Faces\_meta\cf_api_token.txt" -Raw).Trim()
python scripts/sync_r2.py --apply --limit 5              # 先小批量真实上传
python scripts/sync_r2.py --verify 5                     # 主图床 HEAD 抽查
```
- 脚本只用 Python 标准库，直接 `node .cache\tools\node_modules\wrangler\bin\wrangler.js`（绕开 `.cmd` 引号问题）。
- 安全机制：**默认只读**；只有上传成功后才向 `.cache\r2_done.txt` **追加**一行（中断可续跑）；**永不删除**任何对象/清单；硬性跳过 `CFID_5`；`--check` 有待上传时退出码 1；`--only-file` 用于重试失败清单。
- 当前真实状态：68,073 张全部已在 R2，`--apply` 是 no-op；**脚本尚未做过真实上传**。首次真实使用先 `--limit 1`，确认对象 `Content-Type: image/webp`、`Cache-Control: public, max-age=31536000, immutable`，再放大批量（建议 ≤200/批）。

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
9. 改 `catalog.json` 后必须重新校验 `68,073 / 145 / 355 / 11` 四个总数。

---

## 7. 已知坑与待办（我核出来的，按优先级）

| # | 问题 | 影响 | 建议 |
|---|---|---|---|
| 7.1 | ~~文档漂移：README 写「4-Tier」~~ **已修复 2026-11-21**：README 改为 6 层链路图 + 4 个 Functions + 10.51 MB | — | 已处理（grep 无 `4-Tier`/`four tiers`/`10.32` 残留） |
| 7.2 | ~~jsDelivr `@main` 快照滞后~~ **已澄清 2026-11-21：是偶发 403，不是结构性问题**。同一 URL 复测 200（带 CORS，`max-age=604800`）；缺失路径正常 404；`data.jsdelivr.com` 同时段也 403 → 判定为解析层临时限流/抖动 | 单文件失败会自动逐层回退（`img.onerror` 与 `fetchSpriteBlob` 均走完 6 层），用户侧基本无感 | **不改代码**；若将来变成常态，再考虑去 `@main` / purge / 固定 commit |
| 7.3 | ~~R2 批量上传无脚本~~ **已补 2026-11-21**：`scripts/sync_r2.py`（见 §5.5）。当前待上传 = 0，所以脚本尚无真实上传记录 | 首次真实使用要小批量验证 | 新增差分时：`--limit 1` → 校验响应头 → 逐步放量 |
| 7.4 | `_meta/cf_r2_status.json` 里 `buckets: []` **是假阴性**（该 OAuth scope 不含 r2），不是 bucket 不存在 | 容易误判基础设施 | 判断 R2 一律用 API `/r2/buckets` 或实测 URL |
| 7.5 | Functions 不支持 HEAD（`/api/*` HEAD → 405） | HEAD 健康检查会误报 | 统一用 GET 探活 |
| 7.6 | 遥测胶囊里 **CDN / NET 两灯在代码中恒为 OK**（设计：静态图床不受 Functions 配额影响），只有 FNC / DB 真实探测 | 别把 4 灯当 4 个真实健康指标 | 需要真实图床健康时看 6 层链路面板与抽样 |
| 7.7 | 无构建、无测试、无 CI；`app.js` 单文件 5,535 行 | 回归风险靠人工 | 改动小步化：每次只动一个功能块 + 线上抽样验证 + 更新版本号 |
| 7.8 | 下载计数口径 = 导出次数累计（含 ZIP 内张数），非访客数 | 指标易被误读 | 对外表述统一为「累计导出」 |
| 7.9 | `.cache\` 内有历史残留（chrome 配置、debug json、npm 缓存等） | 占空间/易混淆 | 清理前确认无引用；清理不影响仓库 |
| 7.10 | `CHANGELOG_ENTRIES` 是手写 5 语数组 | 发版忘记更新会显示旧日志 | 有面向用户的改动时同步加一条（5 语齐全） |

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

### 待用户确认的候选动作
1. ~~更正 README 4-Tier → 6 层~~ ✅ 2026-11-21 已完成并随批次 2 本地提交（未 push）。
2. ~~修 jsDelivr `@main`~~ ❌ 已撤销：复测为偶发故障，不改代码（见 §7.2）。
3. ~~补 R2 增量同步脚本~~ ✅ 2026-11-21 已完成并随批次 2 本地提交（未 push）。
4. 待定：本地 commit 是否 push 到 GitHub；**部署上线需单独批准**（push 与部署是两件事）。
5. 可选：在 `HANDOVER.md` 中补一条指向 §5.5 的 R2 上传流程说明。

---

## 10. 回滚手册（2026-11-21 修缮批次）

当前状态：**已本地提交**（最新本地 commit 的父节点 = `eee3c1c`），**未 push、未部署**；线上版本仍 `20261121-02`。

| 文件 | 状态 | 说明 |
|---|---|---|
| `README.md` | M（已提交） | 纯文档更正（6 层图、项目结构、体积、部署说明） |
| `scripts/sync_r2.py` | 新增（已提交） | R2 同步脚本；**未执行过真实上传**（当前待上传 0） |
| `AGENTS.md` | 新增（已提交） | 状态手册 |
| `AGENT-WORKLOG.md` | 新增（已提交） | 变更流水 |

```powershell
cd F:\TEST\Kivotos-Expression-Archive

# 撤销本地提交，改动保留在工作区
git reset --soft HEAD~1
# 或：彻底丢弃本地提交与改动，回到接手基线
git reset --hard eee3c1c

# 只还原某个文件到基线
git restore --source=eee3c1c -- README.md
```
- 基线锚点：`eee3c1c`；备份目录 `.cache\backup-20261121\`（含 5 个原始文件与线上版本快照）。
- 线上零影响：未部署、未 push；线上 HTML 仍 `20261121-02`。
- R2 若出错：脚本只**新增** key、不覆盖不删除；按 `.cache\r2_sync_failed.txt` 重试，必要时用 `wrangler r2 object delete kivotos-expressions/<key> --remote` 删除新增对象（本批次未使用该命令）。
