# AGENTS.md — KivotosUE 项目唯一操作手册

> **文档分工（单一事实源，禁止重复维护）**
> - 本文件 (`AGENTS.md`)：**当前现状 + 核心铁律 + 架构地图 + 标准工作流**（只放当下有效信息，不堆历史流水）。
> - [AGENT-WORKLOG.md](./AGENT-WORKLOG.md)：**变更流水账**（每次发版或阶段性改动必须追加一条，严禁停更）。
> - [HANDOVER.md](./HANDOVER.md)：精简入口页（仅指向本文件与流水账，不再复制内容）。

---

## 1. 一页速览

- **项目**：KivotosUE（《碧蓝档案》非官方表情差分归档站），纯静态 Cloudflare Pages 前端 + 独立 WAF 保护 API Worker + D1 + 5 有效层 CDN 容灾，浏览器内无损转 PNG / 流式打包 ZIP。
- **线上地址**：
  - 前端：`https://kivotos-unofficial-expressions.pages.dev/`（Pages `kivotos-unofficial-expressions`，`uses_functions=false` 纯静态）
  - API：`https://ba-api.somethingnicehere.com`（Worker `kivotos-archive-api`，`workers_dev` / `preview_urls` 已关，绑定 D1 `STATS_DB`）
  - 主图床：`https://ba-cdn.somethingnicehere.com`（R2 bucket `kivotos-expressions`，Zone `3a83eae357357e65132ff4dee1508211`，Account `170b42945c8a27a953e493f6ede010f7`；`r2.dev` 已关闭）
- **仓库**：主站 `cabal312512/kivotos-unofficial-expressions`（private）；镜像图床 `cabal312512/kivotos-expressions-mirror`（`F:\TEST\kivotos-expressions-mirror`）。
- **当前规模**：**69,986** 张差分 / **145** 名学生 / **361** 个差分组 / **11** 位作者 / **13** 所学院 / **6** 种语言（EN·JP·KR·ID·简·繁）。
- **技术形态**：零构建原生 ES Modules（`public/js/app.js` + 7 个 `public/js/modules/*.js` 子模块）+ 日期门控圣诞季节模块（`public/js/seasonal/`，12.15–12.28 飘雪，12.25–12.26 互动贺卡）；本地回归测试 `npm test`（`9` 套件）。

---

## 2. 核心铁律（必须严格遵守）

### 2.1 设计与审美铁律
1. **禁止无用功堆料与名词自嗨**：严禁在 CSS 里堆叠一堆肉眼几乎看不出效果的细碎修饰、又用天花乱坠的高级词自我感动；所有改动必须带来**肉眼一眼可辨、有明确结构/轮廓/对比度提升**的真实视觉价值，并兼顾性能。
2. **大胆直观、没灵感先查参考**：设计陷入平庸时，主动上网查阅优秀大厂官网、Awwwards 或高水准二次元游戏（如终末地/蔚蓝档案等）的真实 UI 范式，不要闭门造出干巴巴的普通圆角矩形。
3. **尊重区域几何与色彩语言**：整体清爽蓝白基调；大/中型浮层统一使用精密八边切角 HUD；中间三联公告卡（含绿框）保持利落**直角 HUD 几何**，禁止擅自把直角组件改成平庸圆角；下载浮层与画师公告卡用清亮翠绿，其余主体蓝白。
4. **明确视觉禁忌**：
   - 彻底杜绝 AI 味单侧粗色条（如 `border-left: 3px solid ...`）与厚重塑料底边（如 `border-bottom: 2px` 糖果按钮）；
   - 首页不放 `@cabal312512_` 作者胶囊，致谢公告栏不放爱心图标；
   - 对外可见文案保持克制正式，严禁出现 `R2`、`额度`/`quota`、`透明 PNG`（全库均为白底无损 PNG）、夸张营销口号。

### 2.2 性能红线（实测教训）
1. **严禁固定浮层内无限循环旋转 SVG**：在 14k 节点 DOM 上会触发 ~250ms/s Blink `Layerize`（实测 144Hz 笔记本风扇狂转）；非必要循环动画一律改为一次性入场或交互触发，且弹窗打开时必须通过 `body:has(> .modal-overlay:not(.hidden))` 暂停所有背后无限动画与背景 Canvas rAF（确保选择器与真实类名严格一致）。
2. **桌面/iOS 2D Canvas 严禁 `willReadFrequently: true`**：会迫使桌面浏览器退回 CPU 软栅格化（烧 ~170ms/s `Paint`）；仅**独立 Android Chrome** 的圣诞主画布与离屏素材为绕开 60Hz Accelerated 2D 管线阻塞才配对启用软渲染。
3. **谨慎使用 `backdrop-filter` 与 `filter: drop-shadow`**：不要把 `backdrop-filter` 放进带 `clip-path` 的父容器内部（会触发 Chromium Backdrop Root 导致模糊失效），也不要在其内部放高频动画子节点；滚动容器与动画元素上严禁叠加 `filter: drop-shadow()`。

### 2.3 工程、数据与安全红线
1. **永不恢复 `CFID_5`**（218 个废弃文件）；所有上游同步与 catalog 重建均硬排除。
2. **图片 URL 严禁加 `?query` 参数**：Zone WAF 已用满 5/5 免费规则，带 query 的图床请求会被边缘直接 403；`r2.dev` 与 `workers.dev` 保持关闭。
3. **编码与凭据安全**：Windows 下严禁用 PowerShell `Get-Content | Set-Content` 写含中日韩文字的 UTF-8 文件；`F:\TEST\MoeTalk_BA_Faces\_meta\cf_api_token.txt` 仅在内存中读取给 wrangler，**严禁**打印、回显、记录或提交；不提交 `.cache/`、`node_modules/`。
4. **发版闭环必做项**：改前端同步更新对应 `?v=YYYYMMDD-NN` 与单测守卫 → `node --check` + `npm test` 全部通过 → push 至 `origin/main` → 手动 wrangler 部署 → 线上 `HTTP 200` + SHA-256 逐字节校验 → **追加 `AGENT-WORKLOG.md`**。外部写操作（部署/push/R2/D1）未经当次授权不擅自执行。

### 2.4 会话稳定与工具纪律
1. **不往主会话灌图片、不碰用户本机 Chrome**：禁止在主会话 `read_file` 读取截图/大量二进制媒体，也禁止通过脚本私自启动用户本机 `chrome.exe` 干扰桌面。
2. **内置 `browser` 子代理按需使用**：确需视觉验收网页时，只委托内置 `browser` 子代理（默认轻量 `flash`，若用户指定模型/档位则按指定传入）；不需要视觉验证时不要多余启动。
3. **控制单轮输出体积**：单次写入/回复保持紧凑（≤150–200 行），避免超长单轮输出导致流超时卡死。

---

## 3. 路径与架构地图

| 路径 | 职责 |
|---|---|
| `public/index.html`、`public/css/style.css` | 纯静态页面骨架、响应式样式、八边切角 HUD 浮层、`_headers`（CSP/COOP/缓存） |
| `public/js/app.js` + `public/js/modules/*.js` | 核心前端（`i18n`/`telemetry` 预载；`changelog`/`credits-content`/`cdn-meta`/`celebration`/`particles` 懒加载） |
| `public/js/seasonal/` | 独立圣诞模块：`christmas-loader.js`（12.15–12.28 门控）、`christmas-card.js`（12.25–12.26 贺卡）、`christmas-{fx,sprites,sound}.js` |
| `public/data/{catalog,labels}.json` | 角色/画师/差分组索引（仅首屏 `cid=175/CFID_1` 内联标签，其余 71 组按需拉 `labels.json`） |
| `worker/` + `shared/valid_sprites.js` | 独立 API Worker（`downloads`/`likes`/`download`/`geo` + 精确 Origin/CORS + 真域名 Edge Cache + 69,986 路径白名单） |
| `scripts/` | `dev_server.py`（本地 `127.0.0.1:8080`）、`run_tests.js`（`npm test`）、`update_catalog.py`、`gen_valid_sprites.py`、`sync_r2.py` |
| `F:\TEST\MoeTalk_BA_Faces\_meta` | 上游元数据（`Char.json`/`CharFaceInfo.json`/`files.json`）与 `cf_api_token.txt`（只读） |

---

## 4. 标准工作流

### 4.1 本地开发与回归测试
```powershell
cd F:\TEST\Kivotos-Expression-Archive
python scripts/dev_server.py          # 本地预览 http://127.0.0.1:8080
node --check public/js/app.js         # 改过哪些 JS 就校验哪些
npm test                              # 跑全量 9 套单测（须全绿）
```
- 改 `style.css` / `app.js` / `modules/*.js` 时同步升 `index.html`、`app.js`（`MODULE_VER` 与 import）及测试中的 `?v=YYYYMMDD-NN`；仅改季节脚本时只升 `christmas-loader.js` 版本即可。

### 4.2 部署与线上校验（仅在用户要求发布时执行）
```powershell
$env:CLOUDFLARE_API_TOKEN = (Get-Content "F:\TEST\MoeTalk_BA_Faces\_meta\cf_api_token.txt" -Raw).Trim()
$env:CLOUDFLARE_ACCOUNT_ID = "170b42945c8a27a953e493f6ede010f7"

# 1) 纯静态 Pages（不含 functions）
cd F:\TEST\Kivotos-Expression-Archive
npx --yes wrangler pages deploy public --project-name kivotos-unofficial-expressions --branch main --commit-dirty=true

# 2) 仅当改动 worker/ 或 shared/valid_sprites.js 时单独部署 Worker
Push-Location worker; npx --yes wrangler deploy; Pop-Location
```
- 部署后必须校验线上 `/`（注意 Pages 会将 `/index.html` 308 重定向至 `/`）及所有改动路径返回 `HTTP 200` 且 SHA-256 与本地逐字节一致；如动了 Worker，用 GET 探活 `ba-api.somethingnicehere.com/api/downloads`（附合法 `Origin`/`Referer`）。

### 4.3 上游更新检查与增量同步
- 上游仓库为 `ggg555ttt/MoeTalk`（`GameData/BLDA/CharFace/CFID_*`）；判断是否有新增社区差分看 `GameData/BLDA/CharFace/CFID_*` 变更（官方 `CHxxxx` 不计入本库）。
- **官方原图去重分层原则（先组级快筛，不盲目精筛）**：默认每个 `CharID_X-Y` 差分组内都是同一类图（上游大概率不会把不同组的图混放一起）。先做**组级简单检查/基底粗判**：若整组明显为纯二创自绘（非官图基底），直接跳过逐张精筛与核对 HTML，不做无用功；**仅对以官图为基底的差分组**再做逐张精筛并生成核对 HTML。
- 增量顺序：更新镜像仓库与本地源/`_meta/files.json` → `python scripts/sync_r2.py`（先只读核对再 `--apply`）→ `python scripts/update_catalog.py --apply`（自动同步 `catalog.json`/`labels.json`/`shared/valid_sprites.js`）→ 如新增全新 `CFID_12+` 须同步更新 Zone WAF 规则 #3 白名单 → 测试并发布。

---

## 5. 长期已知坑点与约束

1. **HEAD 探活差异**：`/api/geo`、`/api/download` 支持 HEAD 200，`/api/likes`、`/api/downloads` 返回 405；健康检查一律用 GET。
2. **`_meta/cf_r2_status.json` 的 `buckets: []` 是假阴性**（OAuth scope 不含 R2），判断 R2 状态以实际 API/URL 为准。
3. **Zone WAF 已占满 5/5 免费规则**：新增 WAF 逻辑前须先合并现有规则，勿超配额；Cloudflare 免费 Zone Cache Rules 不在 Worker Custom Domain 前生效，GET 读缓存由 Worker 内 `caches.default` 承担。
4. **CDN 6 层架构中 `r2`（`r2.dev`）已退役**：自动链路实际为 5 层（`r2_cdn → mirror_jsdelivr → mirror_github → jsdelivr → github`），控制台仍保留展示位但不可选。
5. **计数口径**：D1 `site_counters` 统计的是**累计导出图片张数**（含 ZIP 内张数），非访客数；对外表述统一为「累计下载/导出」。
6. **待办（仅 1 项需控制台手动）**：Cloudflare Billing 预算提醒（如 \$1 告警）无公开 API，需在 Dashboard 手动配置。
