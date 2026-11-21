# Kivotos Expression Archive — 项目交接文档 (Handover Guide)

> 本文档面向完全没有历史上下文的开发者或 AI 助手，阅读后即可直接接手本地开发、图床同步、线上部署与故障排查。

---

## 1. 项目定位与核心架构

- **项目名称**：Kivotos Expression Archive（碧蓝档案 / Blue Archive 非官方表情差分归档站）
- **线上主域名**：`https://kivotos-unofficial-expressions.pages.dev/`
- **GitHub 主仓库**：`cabal312512/kivotos-unofficial-expressions`
- **本地工作目录**：
  - 主站仓库：`F:\TEST\Kivotos-Expression-Archive`
  - 图床镜像仓库：`F:\TEST\kivotos-expressions-mirror`（对应 GitHub `cabal312512/kivotos-expressions-mirror`）
  - 本地表情源数据：`F:\TEST\MoeTalk_BA_Faces`
- **技术栈**：
  - **前端**：纯静态 HTML / CSS / Vanilla JS（`public/` 目录），无构建打包步骤；使用 `vendor/fflate.min.js` 在浏览器端完成 PNG 转换与 ZIP 打包下载。
  - **后端**：独立 Cloudflare Worker `kivotos-archive-api`（`worker/` 目录，绑定自定义域 `https://ba-api.somethingnicehere.com`，位于 `somethingnicehere.com` Zone WAF 之后，`workers_dev = false`、`preview_urls = false`）+ Cloudflare D1 数据库（仅用于点赞与全站累计下载量统计）；Cloudflare Pages 已保持 **100% 纯静态**（已移除 `functions/`）。
  - **静态资源与图床**：6.8 万+ 表情立绘走多重独立 CDN 镜像分发（不消耗 Cloudflare Workers/Functions 额度）。

---

## 2. 部署与验证流程（极其重要）

> ⚠️ **注意**：不要只依赖 GitHub 自动部署！请使用本地 `cf_api_token.txt` 通过 Wrangler 手动部署，并在部署后实测线上 HTML。

### 2.1 凭据位置
- **Cloudflare API Token**：`F:\TEST\MoeTalk_BA_Faces\_meta\cf_api_token.txt`

### 2.2 部署命令（PowerShell）
每次修改前端或 Worker 后，如改过静态前端 **务必先更新 `public/index.html` 中 `style.css?v=...` 和 `app.js?v=...` 的版本号**以破除浏览器和 CDN 缓存，然后按需部署：

```powershell
# 1. 语法检查与本地回归测试
cd F:\TEST\Kivotos-Expression-Archive
node --check public/js/app.js
Get-ChildItem scripts\*.test.js | ForEach-Object { node $_.FullName; if ($LASTEXITCODE -ne 0) { exit 1 } }

# 2. 提交并推送到 GitHub
git add <精确修改的文件>
git commit -m "描述你的改动"
git push

# 3. 加载 Token 并分别部署纯静态 Pages / 独立 API Worker
$env:CLOUDFLARE_API_TOKEN = (Get-Content "F:\TEST\MoeTalk_BA_Faces\_meta\cf_api_token.txt" -Raw).Trim()
$env:CLOUDFLARE_ACCOUNT_ID = "170b42945c8a27a953e493f6ede010f7"

# 3a. 部署纯静态前端到 Cloudflare Pages（不含 functions）
& ".\.cache\tools\node_modules\.bin\wrangler.cmd" pages deploy public --project-name=kivotos-unofficial-expressions --branch=main --commit-dirty=false

# 3b. 如改动 worker/ 或 shared/valid_sprites.js，单独部署独立 Worker
Push-Location worker
& "..\.cache\tools\node_modules\.bin\wrangler.cmd" deploy
Pop-Location
```

### 2.3 部署后必做线上验证
部署完成后，必须请求 `https://kivotos-unofficial-expressions.pages.dev/` 核对 HTML 中的新版本号和关键元素是否已真正生效（注意需带 `User-Agent: Mozilla/5.0` 避免被拦截）。

### 2.4 本地开发预览
```powershell
cd F:\TEST\Kivotos-Expression-Archive
python scripts/dev_server.py
# 默认监听 http://127.0.0.1:8080
```

---

## 3. 关键业务规则与避坑指南

1. **严禁恢复 `CFID_5`（废案 / OLD）**：
   - `CFID_5`（共 218 个文件）已被站长明确彻底废弃并从 `kivotos-expressions-mirror` 删除，**绝对不要**从任何上游仓库重新抓取或导入 `CFID_5`。
2. **文件编码红线（Windows PowerShell）**：
   - 严禁使用 PowerShell 的 `Get-Content ... | Set-Content ...` 修改包含中文/日文/韩文的 UTF-8 文件（如 `public/index.html`、`public/js/app.js`），否则会导致多字节字符变成乱码（mojibake）。
   - 修改代码请使用编辑器工具或明确指定 `encoding='utf-8'` 的 Python 脚本。
3. **动态接口额度与静态资源隔离**：
   - 网站核心功能（浏览角色、预览表情、浏览器端转 PNG、批量导出 ZIP）全部为静态资源 + 客户端计算，**Pages 前端完全纯静态、零 Worker 消耗**。
   - 即使 `ba-api.somethingnicehere.com` 独立 Worker 或 D1 的免费每日限额耗尽，受影响的也仅是“点赞”、“全站累计导出计数”和内置浏览器代理下载，看图和浏览导出功能 100% 正常运行。
4. **顶部系统状态指示器（4 绿光点胶囊）**：
   - 位置：桌面端位于顶栏 `WebP` 按钮右侧，移动端同样紧邻 `WebP` 按钮右侧（`.nav-fmt-group` -> `#net-status-btn.net-status-pill`）。
   - 状态表现：正常时 4 颗绿光点各自异步呼吸闪烁；异常/超限时对应光点变红并快速闪烁。
   - 弹出浮层（`#net-status-popover`）：无圆角直角 HUD 风格，箭头通过 `--caret-x` 动态居中对齐按钮；文案保持极简，不加广告化或冗长废话。
5. **UI 禁忌**：
   - 首页不展示 `@cabal312512_` 作者胶囊（`.hero-mini-chip.is-author` 已移除，仅保留反馈入口）。
   - 首页致谢公告栏左侧不展示心形图标（`.respect-icon` 已移除）。
6. **数据更新识别与增量流程**：
   - 上游是否更新只看 `GameData/BLDA/Version/Version.json`（**数据版本**）；`MoeData/Version/Version.json` 是 App 版本，可能长期不变；提交信息也可能只是一个 `.`。
   - **增量顺序**：镜像仓库加文件 → `python scripts/sync_r2.py --apply`（先 plan/limit）→ `python scripts/update_catalog.py --apply`（会自动同步更新 `shared/valid_sprites.js` 白名单，也可用 `python scripts/gen_valid_sprites.py --check` 单独校验）→ 本地预览 → 升 `index.html` 两处 `?v=` → push → 手动 wrangler 部署 → 线上验收。详见 `AGENTS.md` §5.5/§5.4。

---

## 4. 关键文件索引

| 文件路径 | 职责说明 |
| :--- | :--- |
| `public/index.html` | 页面骨架、顶栏 4 绿光点胶囊、直角状态弹窗、CSS/JS 缓存版本号 |
| `public/css/style.css` | 全局样式、`.net-status-pill` 胶囊灯、`.net-status-popover` 直角浮层与响应式规则 |
| `public/js/app.js` | 核心交互逻辑、5 国语言 i18n 字典、状态探针 `probeTelemetryStatus()`、弹窗定位 `positionNetStatusPopover()` |
| `public/data/catalog.json` | 全站角色、画师（11 位）与差分索引数据 |
| `worker/` | 独立 API Worker（`ba-api.somethingnicehere.com`，含 `downloads`/`likes`/`download`/`geo` 与严格 CORS/Origin 防护） |
| `shared/valid_sprites.js` | 从 `catalog.json` 生成的 357 组 / 68,670 路径白名单（被 Worker 与测试共同导入） |
| `scripts/dev_server.py` | 本地静态 + 同源 API 预览服务器（`localhost` 下前端自动走相对 `/api/*`） |
