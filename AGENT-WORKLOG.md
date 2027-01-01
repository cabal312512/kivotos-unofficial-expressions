# AGENT-WORKLOG.md — 交接变更流水

> **用途**：本项目可能在不同 AI 助手 / 人之间接力维护。每次动过项目，就在下面**追加一条**（≤10 行），让下一个接手的人知道「这次改了什么、验证了什么、有没有上线」。
> **规则**：只追加、不改历史；最新在最上面；时间用 Asia/Shanghai；不写 token / 密钥 / 内部凭据。
> **配套**：[AGENTS.md](./AGENTS.md) 记录「当前状态手册」；本文件记录「变更流水」。

---

## 当前快照

- **线上版本**：核心 `style.css?v=20270102-06` / `app.js?v=20270102-06` + 圣诞 `christmas-loader.js?v=20270102-06` + 12.31 生日 `rm-birthday.js?v=20270102-06`（Cloudflare Pages 纯静态生产环境）+ 独立 API Worker `kivotos-archive-api`（`ba-api.somethingnicehere.com`，Version `24d04eb3-2d17-4e95-bd42-81e28edc4a99`）
- **最新远端提交**：本批次（`origin/main`）
- **当前规模**：69,986 张差分 / 145 角色 / 361 组 / 11 作者 / 6 语

---

## 2027-01-02 03:48 · 批次 104：检查器分类栏 6 语去 `Expression` 改「类」与纯 `1/2/3` 序号展示、全站横滑箭头高级感精修 + 手机端 GPU 丝滑三段引导（作者 A → 分类 A → 分类 B，版本 `20270102-06`）
- 完成了什么：① 检查器分类前缀 6 语全面移除 `Expression`/`表情`/`표정`/`Ekspresi` 并改用「类」称呼（`分类`/`分類`/`Type`/`分類`/`분류`/`Tipe`），释放手机端横向空间；② 分类胶囊去掉「默认 / Set 346 / 组247」等编号，改为纯序号 `.set-pill-idx`（`1`/`2`/`3`…）搭配保留的 `.set-pill-count` 数量角标，底层 `catalog.json` 元数据、`data-set-group` 与导出文件名完整保留（运行中 ZIP 提示同步为 `角色 · 1/2/3`）；③ 精修全站 6 枚 `.h-scroll-arrow` 横滑按钮：在保留原通透柔雾青蓝光晕与尺寸的基础上，换用光学居中 `1.85` 纤细矢量箭头并修复 `.school-scroll-wrap .h-scroll-arrow` 同权重覆盖 `:hover` 阴影导致的顶部白缝错位问题（悬停为 `border-box` 同心青蓝发光球）；④ 新增手机端零气泡三段顺滑引导（**作者 A → 分类 A → 分类 B**，单次会话按需各触发一次，触碰/点击/切角/关抽屉即时取消并遵循减弱动态）：方案 A 采用纯 GPU 合成层 `@keyframes ctrlPeekGlide`（`translate3d` 亚像素满帧滑移，彻底杜绝 `scrollLeft` 整像素步进与 `has-left` 引发的 `padding-left` 重排反推），方案 B 为分类未选中胶囊一次性天蓝晶光波纹。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/i18n.js,js/seasonal/rm-birthday.js}`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：全部 15 个 JS 文件 `node --check` 通过、`npm test` 9/9 套件 **582 passed, 0 failed**；内置浏览器桌面悬停箭头同心柔晕与手机 `390×844` 三段衔接（`611ms` 作者 A → `1683ms` 分类 A → `2794ms` 分类 B → `3735ms` 清零）实测全过；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20270102-06`），线上 `/` 与全部改动静态文件 HTTP 200 且 SHA-256 逐字节一致。

## 2027-01-02 00:28 · 批次 103：Hero 规模数字条单行防折行省略号处理 + 精简「画师」标签 + 手机端四胶囊上下间距收紧（版本 `20270102-01`）
- 完成了什么：① 将 `.hero-stats-strip` 改为单行块级省略号容器（`display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`），内部 `.hero-stat-item` 改为 `inline` 消除原子换行，超窄屏溢出时自然截断为省略号不折行；② 去掉数字规模条画师单位中的「社区/community/社群/komunitas」（`zh_cn` 改为「位画师」、`zh_tw`「位畫師」、`en`「artists」、`id`「ilustrator」），使 `360px` 及以上主流手机 6 语均可完整单行展示；③ 手机端（`<=679px`）收紧四枚胶囊与上下区域的间距：`.hero-grid` 网格间隙由 `22px` 收至 `13px`，`.hero-status-bar` `margin-top` 由 `10px` 收至 `7px`、`gap` 收至 `6.5px`，`.hero-noncommercial-note` 顶距由 `12px` 收至 `10px`（保持 `NO COMMERCIAL` 红徽章与上方说明无重叠）。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/i18n.js,js/seasonal/rm-birthday.js}`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：全部 15 个 JS 文件 `node --check` 通过、`npm test` 9/9 套件 **582 passed, 0 failed**；内置浏览器实测 `390×844` / `360×740` / `280×740` 全单行零折行且间距匀称；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20270102-01`），线上 `/` 与全部改动静态文件 HTTP 200 且 SHA-256 逐字节一致。

## 2027-01-01 23:35 · 批次 102：Hero 标题与精简规模条重排、三枚状态胶囊统一精修（含「反馈Bug」蓝鸟光泽胶囊）、累计下载张数浮层重构与性能/边界审计（版本 `20270101-09`）
- 完成了什么：① 移除迷你抽卡签字区中下方黄色小星星（`.gacha-sign-star`）；② 优化 Hero 标题区：主标题收轻为 `600` 字重 + 清亮蔚蓝墨色（`#1c447c`），采用无框横向规模条（`69,986 | 145 | 11`，6 语对齐）配单句精简说明；③ 全面统一三枚 Hero 状态胶囊（更新日志、累计下载、反馈Bug）：更新日志蓝点换为精巧角点日志图标（新图提醒时图标呼吸发光）、累计下载与更新日志统一瓷白双层同心工艺且彻底消除悬停 `translateY` 抖动，替换原长反馈链接为浅天蓝「反馈Bug」非链接容器胶囊（左侧无圈经典旧推特蓝鸟采用纯 CSS SVG mask 裁切 + GPU 合成层流光、中部淡出竖线、右侧无框浅天蓝雾面实心纸飞机按钮点击才跳转 `@cabal312512_`，并略扩右侧点击热区）；三枚胶囊纳入不可拆分 `.hero-meta-chips` 分组，不孤立折行，移动端无变形自然排布（`fitHeroMetaChips()` 记忆化缓存防重排与 ResizeObserver 重入）；④ 重构 `#downloads-popover` 为双分区翠绿立绘叠卡遥测卡（去右上关闭叉、6 语口径由「次数」更正为「张数」、右侧立绘叠卡纹样 + 底部 `PNG + WebP + ZIP` 微标），修复 `--hud-caret-bg` 选择器权重覆盖、拓宽至 `212px` 保障线上 `508,011` 至千万级全语种零重叠零截断、切语/异步拉数自动重定位并清理冗余死代码。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/{gacha-mini,i18n}.js,js/seasonal/rm-birthday.js}`、`scripts/{changelog_pill,ui_sharp_panels}.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：全部 15 个 JS 文件 `node --check` 通过、`npm test` 9/9 套件 **582 passed, 0 failed**；内置浏览器覆盖桌面/平板/手机及 6 语实测零报错零裁切；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20270101-09`），线上 `/` 与全部改动静态文件 HTTP 200 且 SHA-256 逐字节一致。

## 2027-01-01 21:20 · 批次 101：迷你抽卡默认签名弯月星星替换为阿罗娜小鲸鱼 + 新增 2027-01-01 更新日志（版本 `20270101-02`）
- 完成了什么：① 将 `public/js/modules/gacha-mini.js` 中第 15 号简笔画自动签名由弯月与星芒替换为「阿罗娜小鲸鱼」矢量涂鸦（圆润微笑鲸身、分叉尾鳍、收拢腹鳍与双弧喷水，20 款签名保持 10 连笔 + 10 简笔画结构及连续 10 次不重复窗口）；② 在 `public/js/modules/changelog.js` 顶部新增 `2027-01-01` 更新日志（「更新一下」及 6 语对应文案，保留下方 `2026-12-31` 永久生日装饰卡片完好），同步更新 `i18n.js` `LATEST_CHANGELOG_META` 与 `index.html` 回退日期为 `01.01`，并升级静态资源缓存版本至 `v=20270101-02`。
- 关键文件：`public/{index.html,js/app.js,js/modules/{gacha-mini,changelog,i18n}.js,js/seasonal/rm-birthday.js}`、`scripts/{changelog_pill,ui_sharp_panels}.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：全部 15 个 JS 文件 `node --check` 通过、`npm test` 9/9 套件 **580 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20270101-02`），线上 `/` 与全部改动静态文件 HTTP 200 且 SHA-256 逐字节一致。

## 2027-01-01 17:26 · 批次 100：迷你抽卡全设备真实余宽自适应 + 紧凑态直角「招募」切换槽位过渡 + 默认签名连续 10 次不重复（版本 `20270101-01`）
- 完成了什么：① 移除 `syncGachaVisibility()` 中 `window.innerWidth > 1024` 硬门槛，改为在桌面、平板、折叠屏、手机全设备上按真实排版宽度计算剩余空间 `freeSpace`：空间够放 `142px` 抽卡框（如 `540px` Surface Duo、`712px` Galaxy Tab、`912/960px` Surface Pro 与宽屏桌面）自动右侧内联显示且隐藏切换按钮，仅在抽屉实际可见时才懒加载 `gacha-mini.js`；② 空间不足时在 `.insp-head-aside` 复制署名与张数下方显示零圆角、无角饰、轻哑光浅天蓝按下态的「招募」小按钮（6 语同步），点击后左侧角色信息卡与迷你抽卡框平滑同槽交叉滑入/滑出切换（再次点击复原，拉宽窗口自动无损归位，切角/关抽屉自动复原，极窄屏自动 `--gacha-fit-scale` 防挤碰，收起/关抽屉自动暂停签字区动画，补齐触屏签字防滚与点击 3★ 紫卡弹小图预览）；③ `gacha-mini.js` 的 `pickRandomSignature()` 升级为 `AUTO_SIGNATURE_NO_REPEAT = 10` 滑动 9 次去重窗口，确保 20 款默认签名任意连续 10 次不重复；④ 同步将 3 份旧单测中的 `?v=2026` 硬编码升级为跨年正则 `/\?v=20\d{6}-\d{2}/`。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/{gacha-mini,i18n}.js,js/seasonal/rm-birthday.js}`、`scripts/{ui_sharp_panels,changelog_pill,creator_x_banner,lang_hint}.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：全目录 JS `node --check` 通过、`npm test` 9/9 套件 **580 passed, 0 failed**（含 1,000 次连续抽签任意 10 连窗口零重复单测）；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20270101-01`），线上 `/` 与全部改动静态文件 SHA-256 逐字节一致。

## 2026-12-31 23:59 · 批次 99：迷你抽卡 10 款仿真艺术连笔签名 + 10 款精致简笔画逐笔丝滑落笔 + 奖励页顶部金点精修（版本 `20261231-08`）
- 完成了什么：① 重写 `public/js/modules/gacha-mini.js` 点击自动签名库为 20 款高水准矢量路径——10 款仿真艺术连笔钢笔签名（`ARTISTIC_SIGNATURES`：`Sensei`/`Arona`/`Schale`/`Rin`/`Kivotos`/`Hina`/`Yuuka`/`Mika`/`Plana`/行草风，具备斜体大写起笔、紧致连笔小字与抬笔下划线/点缀）+ 10 款精致简笔画（`DOODLE_SIGNATURES`：沙勒光环、笑眼小猫、蝴蝶结、翘尾小胖鸟、弯月星芒、长耳小兔、72° 对称五瓣樱花、折纸飞机航迹、热气咖啡杯、三峰迷你皇冠）；② 新增 `splitSignatureSubpaths()` 将多笔画拆分为按长度比例接续的纯 CSS `stroke-dashoffset` 过渡（零 JS `rAF` 循环、收细至 `1.75`/`3.9` 钢笔细锋），呈现真实的抬笔—换笔—依次落笔手感；③ 将奖励页顶部因斜切子像素变形的 `<i>` 方块替换为整数像素对齐的 `26×6` 矢量 4 枚匀称柔辉金点（`.gacha-rew-dots` SVG），消除锯齿与大小不一问题。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/gacha-mini.js,js/seasonal/rm-birthday.js}`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **580 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261231-08`），线上 `/` 与全部改动静态文件 SHA-256 逐字节一致。

## 2026-12-31 23:45 · 批次 98：迷你抽卡点击自动签名升级为 12 款精致随机花体/图案签名与丝滑运笔动效（版本 `20261231-07`）
- 完成了什么：替换 `public/js/modules/gacha-mini.js` 原单调波浪线默认签名，新增 12 款手绘精调单笔矢量签名（`AUTO_SIGNATURES`：花体连笔、沙勒光环飘带、五角星尾迹、连笔爱心、猫耳涂鸦、无穷飘带、高管对勾、花体 S、音符旋涡、纸飞机回环、双峰皇冠、三叶草花环），通过 `pickRandomSignature()` 均匀随机抽取且连续两次不重复；收细笔触（`1.95` 主笔 + `4.4` 柔辉），按真实路径长度自适应平滑运笔时长（`360–520ms` 配合 `cubic-bezier(0.32, 0.04, 0.24, 1)` 与 `140ms` 落笔微停，减弱动态下优雅降速），补充 `scripts/ui_sharp_panels.test.js` 240 次随机不重复与全覆盖运行时单测。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/gacha-mini.js,js/seasonal/rm-birthday.js}`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **580 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261231-07`），线上 `/` 与全部改动静态文件 SHA-256 逐字节一致。

## 2026-12-31 22:01 · 批次 97：检查器「复制署名/张数」去框靠上微沉为无框可点链接 + 彻底移除顶栏「拓展差分档案馆」副标胶囊（版本 `20261231-06`）
- 完成了什么：① 去除 `.insp-head-aside` 内「复制署名」与「张数」两处外框/底色/阴影，改为靠上自然对齐左侧学生信息卡内部文字高度（桌面 `padding-top: 7px` / 手机 `6px` / 极窄屏 `5px`）；「复制署名」采用无框天蓝可点链接 + 青蓝图标 + 细虚线下划线（悬停实线右→左滑入、点击翠绿 `.is-copied` 反馈与不可见热区扩展），下方张数改为克制浅灰蓝纯文字；② 彻底移除顶部导航栏 `.brand-pill`（「拓展差分档案馆」/ `EXPRESSION ARCHIVE`）的 HTML、桌面与平板 CSS 规则及 6 语 `brandTag` i18n 键值。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/i18n.js,js/seasonal/rm-birthday.js}`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **579 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261231-06`），线上 `/` 与全部改动静态文件 SHA-256 逐字节一致。

## 2026-12-31 21:44 · 批次 96：迷你抽卡奖励页补回精简黄点标题与原图居中下沉比例 + 全 5 阶段背景精修（版本 `20261231-05`）
- 完成了什么：① 迷你 10 连抽卡 Stage 4 奖励浮层顶部居中补回精简斜切金黄点阵（`.gacha-rew-dots`，4 枚小圆角金点 + 1 枚感叹微柱呼应「報酬獲得！」），并将中间 6 卡奖励带（`.gacha-rew-band`）微幅下沉至贴合原图比例（顶部标题区 ~23% / 中部卡片带 ~50% / 底部双按钮 ~27%）；② 打磨全部 5 个阶段的背景质感（零 `backdrop-filter`/零新增循环动画）：封面新增淡天蓝晶面斜切与极细光环弧、签字屏蓝/粉双态补足纸背柔光与多层次斜光线/星尘菱形、档案屏强化亮白斜光与四角青粉双轨速度线、结果页细化多面晶体三角光影、奖励浮层优化柔冷光晕与发光蓝白带缘。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/gacha-mini.js,js/seasonal/rm-birthday.js}`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **579 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261231-05`），线上 `/` 与全部改动静态文件 SHA-256 逐字节一致。

## 2026-12-31 15:03 · 批次 95：修复下载成功后礼花消失并误报 `opts is not defined` 回归缺陷（版本 `20261231-04`）
- 完成了什么：① 修复批次 92 全局替换误改 `public/js/modules/celebration.js` 中全屏下载礼花 `launchConfetti()` 引用未定义 `opts.colors` 的回归缺陷，还原为 `CONFETTI_COLORS` 并补齐 `if (!ctx) return;` 与 `launchCardConfetti()` 的 `opts = opts || {}` 兜底；② 在 `public/js/app.js` 中为 `celebrateDownload()` 包裹 `try/catch` 与 `.catch(() => {})` 异常隔离，杜绝装饰特效异常向上抛出误报已完成下载失败；③ 在 `scripts/ui_sharp_panels.test.js` 增加端到端 `celebrateDownload` / `launchConfetti` / `launchCardConfetti` 多帧运行时单测，并同步校验全站 111 个 `els` 绑定、109 个 i18n 键与全部 JS 模块语法。
- 关键文件：`public/{index.html,js/app.js,js/modules/celebration.js,js/seasonal/rm-birthday.js}`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：全部 JS `node --check` 通过、`npm test` 9/9 套件 **579 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261231-04`），线上 `/` 与全部改动静态文件 SHA-256 逐字节一致。

## 2026-12-31 13:21 · 批次 94：绿卡双端统一去斜线 + 偏下左延嫩绿流光 + 修复流光盖住对话框层叠问题（版本 `20261231-03`）
- 完成了什么：① 移除手机端（`<=679px`）`.creator-news-banner` 的单斜线背景与隐藏 `::after` 覆写，使桌面与手机双端统一采用无斜线缓动流光背景；② 调整 `.creator-news-banner` 底色与 `::after` 流光为更清亮新鲜的嫩绿色调（`#4ade80`/`#86efac`/`#bbf7d0` 系），并通过底右宽幅椭圆柔光让绿色在卡片偏下方自然向左多延伸；③ 修复 `display: contents` 使 `.creator-news-body`/`.creator-news-actions` 原 `z-index: 1` 失效导致 `::after` 盖在纯白对话框上的层叠缺陷：为 `.creator-news-banner` 增加 `isolation: isolate`、将 `::after` 压至最底层 `z-index: -1`，并为 `.creator-news-head`/`.creator-news-bubble`/`.creator-news-handle` 直接补齐 `position: relative; z-index: 1`。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/seasonal/rm-birthday.js}`、`scripts/{creator_x_banner,ui_sharp_panels}.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **577 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261231-03`），线上 `/` 与全部改动静态文件 SHA-256 逐字节一致。

## 2026-12-31 13:02 · 批次 93：抽卡结果页 3★ 紫卡悬停精巧差分小图浮框 + 中间三联公告卡去斜线与绿卡动态右→左流光（手机绿卡保持原斜线，版本 `20261231-02`）
- 完成了什么：① 为迷你 10 连结果页的 3★ 紫色卡片新增悬停精巧方框浮层（`.gacha-r3-popover`，`68×68px` 无文字，珠光紫粉细边 + 对角星芒 + 指向小尖角 + 一次性斜向扫光），实时复用 `#stage-img` 展示当前角色当前分组当前选中的表情差分（零额外请求），离焦/切态/滚动/缩放自动隐藏；② 清除中间三联卡中左蓝卡（`MEMO // 01`）、右蓝卡（`MEMO // 02`）与桌面端绿卡的全部背景斜线及斜线色块，桌面端绿卡改为右侧向左侧渐变变浅的柔和翠绿流光（`.creator-news-banner::after` 配合 `8.5s` 纯 GPU `transform`/`opacity` 涌动，弹窗打开与减弱动效自动暂停），同时手机端（`<=679px`）绿卡保持原有单斜线外观不变。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/gacha-mini.js,js/seasonal/rm-birthday.js}`、`scripts/{creator_x_banner,ui_sharp_panels}.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **577 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261231-02`），线上 `/` 与全部改动静态文件 SHA-256 逐字节一致。

## 2026-12-31 01:58 · 批次 92：12.31 永久生日纪念更新日志 + 桌面端迷你《蔚蓝档案》10 连模拟抽卡（版本 `20261231-01`）
- 完成了什么：① 将 `2026-12-31` 更新日志独立爆改为永久生效的生日纪念卡片（`.changelog-entry.is-birthday`，6 语标题固定为「朽神老师生日快乐喵！🎉」、首条新增 6 语生日祝福且保留中文「朽神」）：顶部左右双弧衔接彩旗、玫瑰金渐变日期分隔线、可点击吹灭/重燃的矢量生日蛋糕（独立 GPU 摇曳烛火 + 青烟 + 许愿轻提示 + 卡片内礼花，复用 `celebration.js` 新增 `allowInModal`/`colors` 选项并在关窗自动释放）与可戳破后飘回的蓝/粉气球，关闭日志弹窗零渲染开销；② 新增桌面端懒加载迷你 10 连模拟抽卡模块 `public/js/modules/gacha-mini.js`（仅桌面 `>1024px` 且 `.inspector-head` 余宽充足时靠右浮现、「复制署名/张数」自动贴在其左侧，手机端零加载），采用与全站一致的清淡单层微圆角瓷白浮起卡片（`142×60px`），按官方标准概率（前 9 抽 3%/18.5%/78.5%，第 10 抽保底 3%/97%）完整还原 5 段流程：居中信封封面（无青辉石）→ 签字纸（随蓝/粉配色呼吸律动签字区 + 右上斜切跳过）→ 不可操作的 `2×5` 左倾竖向白纸档案自动过渡 → `2×5` 斜切竖卡结果页（深灰底栏金星 + 单枚蓝色斜切按钮）→ 轻透冷灰蓝奖励浮层（6 枚神名文字/招募券竖卡 + 底部居中蓝/黄双斜切按钮）。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/{changelog,celebration,gacha-mini}.js,js/seasonal/rm-birthday.js}`、`scripts/{changelog_pill,ui_sharp_panels}.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 全部通过、10 万次十连概率校验吻合官方口径、`npm test` 9/9 套件 **577 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261231-01`），线上 `/` 与改动静态文件 SHA-256 逐字节一致。

## 2026-12-30 23:34 · 批次 91：加固主标题单行自适应缩放（纯 CSS `cqi` + 真实渲染宽度测量 + 最小字号兜底，版本 `20261230-05`）
- 完成了什么：修复真机与视口缩放时 `.hero-heading` 短暂/持续右溢问题：① `html` 补齐 `-webkit-text-size-adjust: 100%; text-size-adjust: 100%`，`.hero-grid` 改为 `minmax(0, ...)`、`.hero-main` 启用 `container-type: inline-size`，主标题改用 `clamp(0.76rem, 5.15cqi, 1.24rem)`（桌面 `5.1cqi`）在 JS 执行前即纯 CSS 贴合单行；② 新增 `.hero-heading-inner` 内联包裹层，`fitHeroHeading()` 改测真实 `getBoundingClientRect().width`（而非 `scrollWidth`），并补齐首屏 `init()` 抢先测量、常驻 `window.resize` / `visualViewport.resize` / `orientationchange` 与模块级 `ResizeObserver`（监听 `.hero-banner`/`.hero-main`/`.hero-status-bar`），若真机系统强制锁死最小字号则自动兜底等比 `scale()` 杜绝右溢。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/seasonal/{christmas-loader,rm-birthday}.js}`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **570 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261230-05`），线上文件 SHA-256 逐字节一致，内置浏览器 `390×844` 与 `360×740` 实测单行零右溢。

## 2026-12-30 23:22 · 批次 90：主标题单行自适应缩放、手机端荣誉墙上下间距收紧与顶部徽标真正居中（版本 `20261230-04`）
- 完成了什么：① 主标题 `.hero-heading` 设为 `white-space: nowrap`（`.hero-main` 补 `min-width: 0`）并新增 `fitHeroHeading()`（联动 `applyI18n()`、`ResizeObserver` 与 `document.fonts.ready`），在 6 语任意屏幕宽度下均自动微缩保持单行无孤字折行；② 手机端（`<=640px`）收紧荣誉墙上下留白（`.spotlight-section { margin: -5px 0 -6px; }` + `.creator-strip { padding: 3px 14px 4px; }`），上下视觉间距统一缩至 ~12px；③ 手机端全屏检查器顶栏 `.sheet-top-bar` 由 `flex: space-between`（受左右按钮宽度不对称影响偏右 ~16px）改为 `grid-template-columns: 1fr auto 1fr`，使中间 `✦ KIVOTOSUE ✦` 严格几何居中。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/seasonal/{christmas-loader,rm-birthday}.js}`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **570 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261230-04`），线上静态核心文件 SHA-256 逐字节一致。

## 2026-12-30 23:05 · 批次 89：检查器 2|1+3 控制台全面重构、手机端全屏沉浸+硬件返回栈、主标题与缩略图卡片精修 + 12.31 更新日志（版本 `20261230-03`）
- 完成了什么：① 重构 `#inspector-pane` 为 `2|1 + 3` 架构并移除缩放拖动、3D 折叠滑条、背景色块、标签/情绪筛选、复制 PNG、加入打包、轮播、四角直角、引导提示气泡、下载完成弹窗与荣誉墙标题行/收起功能；左列拆分为自适应贴合学生卡 `.insp-identity-card` + 外置靠右精巧「复制署名/张数」组 `.insp-head-aside` + 独立横向「作者/分组」滑轨卡 `.set-controls`（双端均保留 `< >` 按钮）+ 底部统一操作栏 `.deck-action-bar`（`PNG|WebP` 滑块移入、全选本组完整显示、整组 ZIP 移入且仅暂停时隐藏 `↓`、单张按钮精简为 `PNG`/`WebP`）；右列 `1:1` 满幅展示框取消多余裁切保留爱心波纹；下区缩略图网格改为对称居中并精修瓷白+浅天蓝微光环铭牌卡片，默认展示联邦学生会长默认组 `#177` 且网格滚条位于最顶；② 手机端检查器改为 `100dvh` 全屏覆盖配通栏天蓝向下渐变顶栏（`← 返回` + `✦ KIVOTOSUE ✦` + `×`）及多弹窗/断点安全 `popstate` 实体返回键支持；单行手机顶栏（隐藏 Logo、左置线路选择与四点遥测）并优化 `#cdn-trigger-btn` 字重比例与平板省略防护；③ 主标题去掉右上直角与左蓝粗线，新增无框 `✦ KIVOTOS · UE` 天际眉线与平滑渐隐长基线，修复 `text-shadow` 导致的「非官方」发白问题；④ 性能与边界审计修复：缓存虚拟网格 padding、消除重复 reflow、防冷加载格式竞态、窄屏 ZIP 运行态防溢出；新增 6 语 `2026-12-31` 更新日志（大幅改动外观）。
- 关键文件：`public/{index.html,css/style.css,js/app.js,js/modules/{i18n,changelog,particles}.js,js/seasonal/{christmas-fx,christmas-loader,rm-birthday}.js}`、`scripts/{ui_sharp_panels,changelog_pill,creator_x_banner}.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 全部通过、`npm test` 9/9 套件 **570 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261230-03`），线上静态核心文件 SHA-256 逐字节一致。

## 2026-12-30 13:08 · 批次 88：上游开源致谢卡重设计（移除衍生标签 + 光环气泡轻插画 + 品牌图标链接）与角色卡片铭牌区精修（版本 `20261230-02`）
- 完成了什么：① 重设计 Hero 右侧 `.upstream-card`：彻底移除 6 语「基于 Raun0129/MolluTalk 衍生」（`upstreamBased`）与废弃 `.pill-tag`；改为一体式通透瓷白流光卡面（无横线/斜线），右上绘制原创 MoeTalk 双层光环 × 悬浮对话气泡 SVG 轻插画（仅悬停轻动、静止零开销，`<=480px` 自动隐藏避免挤碰长语种眉标），头像配瓷白双框与天蓝 Git 分支角标，眉标改为无圆点冰蓝磨砂胶囊、`ggg555ttt / MoeTalk` 改用浅灰蓝与深海→晴空蓝渐变层级字色，4 枚链接补齐 GitHub/GitLab/Bilibili/Tieba 品牌矢量图标并保留底部圆角虚线更新提示框；② 精修 145 张 `.char-card` 的 `.char-meta` 铭牌区：角色主名去死黑粗体改为深海蓝 `600`，右侧 `//` 斜杠换为蓝档标志性微光环 `— ○`（选中点亮实心 `— ●`，复用原 DOM 零新增节点），副名区改为无满宽硬切线的内嵌圆角浅蓝玻璃槽（全程零 `backdrop-filter` / `will-change`）。
- 关键文件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/modules/i18n.js`、`public/js/seasonal/rm-birthday.js`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 全部通过、`npm test` 9/9 套件 **572 passed, 0 failed**；桌面 `1280×800` 与手机 `390×844` / `360×740`（`zh_cn`/`en`/`id`）验收通过；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261230-02`），线上静态文件 SHA-256 逐字节一致。

## 2026-12-30 12:18 · 批次 87：修复筛选闪屏/顶栏消失/荣誉墙重载、手机舞台拖动断触 + 新增 12.31 朽神生日帽与悬停礼花 + 12.30 更新日志（版本 `20261230-01`）
- 完成了什么：① 修复手机端 `.stage-viewport` 拖动几像素就断触：补齐 `touch-action: none; overscroll-behavior: contain`（`.stage-arrow` 设 `touch-action: manipulation`）与 `activePointerId` 单指锁定、非被动 `touchmove` 兜底及 `lostpointercapture` 清理；② 根治手机端筛选时粘性顶栏消失重现与电脑端整屏轻闪：移除 `renderRoster()` 无 `view-transition-name` 的全页 `document.startViewTransition(draw)`，并将学院边缘居中改为纯横向 `els.schoolPills.scrollTo({ left })` 杜绝纵向联动；③ 根治电脑端点击作者时整个荣誉墙重播入场动画：新增 `syncActiveCreatorCards()` 在点击/清空/重置时原地同步 `.active` 与 `aria-pressed`（含手机克隆卡），不再重写 `innerHTML`；④ 新增日期门控 `public/js/seasonal/rm-birthday.js`（仅 12 月 31 日生效，支持 `?bday=1`/`0`，其余日期零加载）：在绿卡头像佩戴精致摆正 SVG 迷你生日帽（桌面 `20×22.5px` / 手机 `18×20px`，`rotate(9deg)` 绿框内无裁切），并复用 `celebration.js` 新增 `launchCardConfetti()` 实现悬停绿卡时以头像为中心 360° 喷发礼花且画布 `z-index: 3` 严格压在头像 `z-index: 4` 之下不遮挡头像；⑤ 新增 6 语简明 `2026-12-30` 更新日志并同步 `LATEST_CHANGELOG_META` 与首屏兜底日期 `12.30`。
- 关键文件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/modules/{celebration,changelog,i18n}.js`、`public/js/seasonal/rm-birthday.js`、`scripts/{changelog_pill,ui_sharp_panels}.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 全部通过、`npm test` 9/9 套件 **572 passed, 0 failed**；桌面 `1280×800` 与手机 `390×844` 实机验收全过；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261230-01`），线上静态文件 SHA-256 逐字节一致。

## 2026-12-28 22:41 · 批次 86：为 2026-12-28 更新日志补加「优化外观」（6 语，版本 `20261228-05`）
- 完成了什么：在 `public/js/modules/changelog.js` 的 `2026-12-28` 条目下补充 6 语「优化外观。」说明并升级静态缓存版本至 `20261228-05`（本批次未修改 `style.css`，仅完成只读结构与死代码审查）。
- 关键文件：`public/js/modules/changelog.js`、`public/index.html`、`public/js/app.js`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **570 passed, 0 failed**；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261228-05`），线上文件 SHA-256 逐字节一致。

## 2026-12-28 22:28 · 批次 85：全站无错位同心瓷晶按钮统一、荣誉墙眉栏重构、多语顶栏防挤出、Chromium 双箭头修复与批选悬浮条精修（版本 `20261228-04`）
- 完成了什么：① 全站消除深色按钮/徽章/胶囊「外深边 + 仅顶白内线」造成的视觉下坠错位，统一改为无深框 + 四周等厚同心微光内环（覆盖 `.cta-btn`、`.nav-credits`、`.action-pill-primary`、下载须知 `01`/`02`、进度徽标、`#035`、`.play-btn.playing`、`.basket-count`、`.hero-nc-stamp` 等全站组件），红宝石「禁止商用」胶囊在零错位前提下保留饱满圆润吹制玻璃高光；② 金色 VIP 卡片外框降暗调为温润香槟金 `#e4b449` + 均匀同心内缘，横版（`641px–1259px`）维持经典双栏并温和内移右侧内容区、`✦ 全站约 90% 图片 ✦` 居中避开右上星芒；③ 移除冗余 `#clear-creator-filter` 按钮，重构 `.section-header` 为瓷晶横条 + 6 语精简一行标题（`作者荣誉墙`，降重 `600`）+ 冰晶四角星徽标 `.section-emblem`，并修复 `680px–960px` 窄屏收起按钮折行问题；④ 修复手机端（`360px`/`390px`）顶栏 6 语下 `#open-credits-btn` 溢出（`nav-fmt-group` 跨列释放首行空间、隐藏窄屏 `.geo-badge`）与 Chrome 152 `<select>` 双箭头（独立 `.select-wrap select::picker-icon { display: none; }`）；⑤ 精修 `#basket-dock` 紧凑瓷晶外观与图标，并去除桌面 `.basket-dock.glass-panel` 覆盖冲突与实时 `backdrop-filter` 模糊（改 `contain: layout style`）及 `.basket-actions .cta-btn.btn-sm` 悬停优先级遮挡。
- 关键文件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/modules/i18n.js`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 全部通过、`npm test` 9/9 套件 **570 passed, 0 failed**；桌面与 `360×740`/`390×844` 多语验收通过；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261228-04`），线上静态文件 SHA-256 逐字节一致。

## 2026-12-28 18:24 · 批次 84：全站瓷晶视觉统一与交互体验打磨（筛选栏/145 晶体计数/检查器单行压缩/无外滚/角色卡双区铭牌/页脚，版本 `20261228-03`）
- 完成了什么：① 修正首屏「禁止商用」红宝石胶囊桌面垂直同心居中；② 重构筛选栏：移除 `CharID` 排序并改为全语种 `Count ↓` / `A-Z` 滑动切换、精简 6 语搜索占位文案并加磨砂放大镜、作者筛选改为学园栏首行内嵌头像令牌、桌面单行/手机两行紧凑排布，`145` 计数重构为单数字四向晶边切换徽章（筛选态淡出淡入两阶段错峰轮播，滚动/弹窗/后台自动暂停，非动画态零 `will-change`）；③ 精修检查器：头部去 `CharID`/副名并统一手机端 HUD 关闭按钮、作者行与分组+ZIP 行均压为单行去多余计数/外链/左右滑动标签、桌面彻底消除检查器外层滚动条、手机底部操作栏去冗余 `默认 #000` 并压进单行（360px 多语零换行截断）；④ 3 处引导气泡恢复圆润胶囊外观并改用克制 `5px/4px` 纯透明度闪烁小蓝点（严格每次访问仅显示一次）；⑤ 角色卡片升级为紧致双区瓷白+浅天蓝副名铭牌，数量角标改为零 `backdrop-filter` 的清透半透明玻璃质感；⑥ 统一舞台/滑条/情绪筛选与站点页脚瓷晶样式，移除 `#active-creator-avatar` 空 `src` 避免首屏多余请求。
- 关键文件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/modules/i18n.js`、`scripts/ui_sharp_panels.test.js`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 全部通过、`npm test` 9/9 套件 **570 passed, 0 failed**；桌面 `1280×800` 与手机 `390×844` / `360×740` 多语实机验收通过；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261228-03`），线上静态文件 SHA-256 逐字节一致。

## 2026-12-28 12:15 · 批次 83：精简重写 2026-12-22「优化失败」更新日志为正常简明表述（版本 `20261228-02`）
- 完成了什么：将 `public/js/modules/changelog.js` 中 2026-12-22 条目 6 语首段由原无标点长段改为正常简明的排查总结，保留末段调低亮度提示，缓存版本升至 `20261228-02`。
- 关键文件：`public/js/modules/changelog.js`、`public/index.html`、`public/js/app.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 全绿；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261228-02`），线上核心文件 SHA-256 逐字节一致。

## 2026-12-28 11:57 · 批次 82：上游新增 688 张纯二创差分入库（时 +347、爱丽丝 +341）+ 手机端「禁止商用」胶囊排版收紧居中 + 更新日志 12.28（版本 `20261228-01`）
- 完成了什么：① 同步上游 `ggg555ttt/MoeTalk`（`75b908b`）新增 `CFID_6` 两套纯二创差分：`CharID_84-355`（飞鸟马时 +347）与 `CharID_94-354`（天童爱丽丝 +341），全库更新至 **69,986** 张 / **361** 组（镜像仓 `12ca29e8f`、本地 `按角色/` 与 `_meta/files.json`、R2 688 张增量全量同步、`catalog.json`/`labels.json`/`shared/valid_sprites.js` 重建、6 语站内计数与 `2026-12-28` 红点加图更新日志同步）；② 优化移动端「禁止商用」胶囊：新增 `fitHeroNcCapsule()` 测算折行后实际文字宽度收紧外胶囊左右留白，外框改为上下等距 `padding: 9px 10px 9px`（极窄屏 `8.5px 8px 8.5px`），顶部小红宝石胶囊微抬至 `top: -13px`（`-12.5px`）避免压字；③ 在 `AGENTS.md §4.3` 写入「先组级粗判、纯二创跳过逐张精筛」去重分层原则。
- 关键文件：`public/{index.html,css/style.css,js/app.js,data/catalog.json,js/modules/{i18n,changelog,cdn-meta,credits-content}.js}`、`shared/valid_sprites.js`、`scripts/{changelog_pill,creator_x_banner,invariants,ui_sharp_panels}.test.js`、`README.md`、`AGENTS.md`。
- 验证与线上情况：`node --check` 6 个 JS 全过、`npm test` 9/9 套件 **568 passed, 0 failed**；镜像仓与主仓均推送 `origin/main`；已部署 API Worker（`24d04eb3-2d17-4e95-bd42-81e28edc4a99`）与 Cloudflare Pages（`v=20261228-01`），线上静态核心文件 SHA-256 逐字节一致、新图 CDN 抽检 200、`/api/downloads` 与新路径白名单验证通过。

## 2026-12-27 23:54 · 批次 81：恢复「禁止商用」胶囊圆弧吹制玻璃高光并校准桌面/移动垂直居中（版本 `20261227-02`）
- 完成了什么：① 恢复并精修 `.hero-nc-stamp::before` 的 `999px` 圆弧吹制玻璃镜面高光与底缘内折射反光，找回饱满圆润的果冻宝石质感（保留去掉 `drop-shadow` 与单份 SVG 变量等零损性能优化）；② 精确校准垂直对齐：桌面外框 `min-height: 30px` + `padding: 3px` 配合内层 `22px` 红宝石胶囊实现上/下/左 `3px` 等距同心白边，修正图标与中文字体基线 `-0.5px` 视觉偏差，移动端补足顶缘镶嵌胶囊下方留白（`padding-top: 14.5px`）使正文居中。
- 关键文件：`public/css/style.css`、`public/index.html`、`public/js/app.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件全绿；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261227-02`），线上核心文件 SHA-256 逐字节一致。

## 2026-12-27 23:45 · 批次 80：首屏「禁止商用」双层晶透红宝石胶囊重构 + 移动端顶缘镶嵌排版与渲染性能优化（版本 `20261227-01`）
- 完成了什么：① 重设计 `.hero-noncommercial-note`：保留胶囊外形并改为玫瑰冰晶磨砂玻璃底 + 内嵌独立通透莓果红小胶囊（`#ff708e → #f43f5e → #e11d48` 吹制玻璃高光），胶囊尾端/两侧点缀玫瑰水晶四角星芒；② 移动端（`<=640px`）改为小红宝石胶囊居中镶嵌于玻璃胶囊顶缘（去除外圈 `2px` 白光环描边），使下方正文拥有完整宽度；③ 渲染性能优化：用单层 `radial-gradient` 合并顶部镜面高光省去 `.hero-nc-stamp::before` 伪元素与子级层叠上下文、移除 `.hero-nc-icon` 的 `filter: drop-shadow` 离屏滤镜、复用单份 `--nc-sparkle-svg` 资源、补充 `contain: layout style` 并移除 `box-shadow` 过渡重绘。
- 关键文件：`public/css/style.css`、`public/index.html`、`public/js/app.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件全绿；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261227-01`），线上核心文件 SHA-256 逐字节一致。

## 2026-12-26 02:54 · 批次 79：注意卡 `01`/`02` 水印统一回归右下角 + 手机合并卡 `01` 上 `02` 下顺排（版本 `20261226-05`）
- 完成了什么：① 移除 `.notice-card-ai .notice-card-watermark` 左上定位，使桌面与手机两张注意卡的 `01`、`02` 编号水印全部回归右下角；② 手机端（`<=699px`）合并注意卡调整顺序为 `01`（署名说明）在上、`02`（AI 说明）在下，同步切换顶部眉栏与四角 L 折角归属。
- 关键文件：`public/css/style.css`、`public/index.html`、`public/js/app.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件全绿；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261226-05`），线上核心文件 SHA-256 逐字节一致。

## 2026-12-26 02:45 · 批次 78：绿卡手机端头像垂直居中、`NEW` 与对话框左对齐及标题去黑去粗（版本 `20261226-04`）
- 完成了什么：① 手机端（`<=679px`）绿卡头像跨两行垂直居中（`grid-row: 1 / 3`），`NEW` + 标题行右移至第 2 列贴近对话框并与对话框左缘对齐，紧凑微调 `NEW`/标题/右上键帽字号防止小屏挤压；② 全局优化 `.creator-news-title` 字重（`800 → 600` 消除英文假粗发黑）、字色（`#022c22 → #065f46`）与字距。
- 关键文件：`public/css/style.css`、`public/index.html`、`public/js/app.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件全绿；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261226-04`），线上核心文件 SHA-256 逐字节一致。

## 2026-12-26 02:30 · 批次 77：全量细节自检修复（圣诞帽悬停同步 + 按钮扫光对比度 + 箭头位移优先级）+ 12.26 极简更新日志（版本 `20261226-03` / 圣诞 `20261226-01`）
- 完成了什么：① 修复绿卡头像圣诞帽 `.xmas-green-hat` 在卡片悬停时仍残留 `translateY(-2px) scale(1.06)` 导致与新头像 `scale(1.04)` 错位 2px 的问题，现严格同步 `scale(1.04)`；② 微调关注键帽 `::before` 棱镜扫光白色峰值（`0.78 → 0.58`）保障悬停实心绿底白字对比度，并修正桌面端悬停按钮箭头位移（`2px → 3px`）；③ 新增 6 语极简 `2026-12-26` 更新日志（「改动了一点外观。」）并同步 `LATEST_CHANGELOG_META` 与首屏兜底日期 `12.26`。
- 关键文件：`public/js/seasonal/christmas-{fx,loader}.js`、`public/css/style.css`、`public/js/modules/{changelog,i18n}.js`、`public/js/app.js`、`public/index.html`、`scripts/{changelog_pill,ui_sharp_panels}.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件全绿；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261226-03` / `20261226-01`），线上 6 个改动文件 SHA-256 逐字节一致。

## 2026-12-26 02:20 · 批次 76：三联公告卡全面重设计（方案 B 机械键帽 + 斜切几何 + 对角 `01`/`02` 水印 + 按钮棱镜扫光）+ 文档体系重构（版本 `20261226-02`）
- 完成了什么：① 中间绿卡全面重构：舍弃旧点阵/斜纹/双框/星形水印，改画桌面双平行 `108°` 阶梯薄荷斜带（手机保留单条 `108°`）+ 右侧裁切大号几何 `𝕏` 水印；头像加粗翠绿框与硬投影并去左上红绿杂点；`NEW` 改透亮浅薄荷印章+强化贴边呼吸绿光（修高 DPI 1px 缝）；对话框改纯白硬投影+双层精准三角尖嘴+右下折角；`@RMorXS` 改为去框青碧等宽裸标（`ID // @RMorXS`），「前往 X 关注 →」改为零塑料感直角白底硬投影机械键帽并承载 GPU 合成翠白棱镜扫光（开弹窗暂停）；手机改为紧凑 2 行并将关注键帽置右上；② 左右两张注意卡去旧杂纹与短蓝线，改画清晰天蓝眉栏 + 桌面左卡 `72°` 翼面与 `48%–67%` 平行双线斜带、右卡 `72°`/`108°` 轴对称翼面（手机合二为一去斜线保持清爽通栏分隔）、对角 `01`（右下）/`02`（左上）线框编号水印，并将「严禁用于非法用途」文案颜色恢复正常正文色；③ 彻底重构 `AGENTS.md`、收口 `HANDOVER.md`、补齐 `AGENT-WORKLOG.md` 断档。
- 关键文件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`scripts/{creator_x_banner,ui_sharp_panels}.test.js`、`AGENTS.md`、`HANDOVER.md`、`AGENT-WORKLOG.md`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件全绿；已推送 `origin/main` 并部署 Cloudflare Pages（`v=20261226-02`），线上核心文件 SHA-256 逐字节一致。

## 2026-12-26 00:14 · 批次 75：三联公告卡去角部短横线 + 用户名/注意徽标初改（版本 `20261226-01`）
- 完成了什么：清除中间三张公告卡（含手机合并态）边框内侧冗余的 `38px × 2px` 左上/右下短横线，移除 `@RMorXS` 左侧 AI 竖条并调整「注意」小框（随后于批次 76 按反馈进一步优化对齐与重构绿框右侧）。
- 关键文件：`public/css/style.css`、`public/index.html`、`public/js/app.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`npm test` 9/9 通过；提交 `b9edbd7` 已推送并部署 Pages `dd01d8e7`，线上 SHA-256 逐字节一致。

## 2026-12-25 23:00–23:57 · 批次 74：圣诞弹窗延至 12.26 + 档期推迟至 12.15–12.28 + 顶栏无边框白雪花停雪图标 + 移除语言提示气泡（版本 `20261225-07` → `20261225-10`）
- 完成了什么：① 圣诞贺卡弹窗生效期延长至 12.25–12.26；② 圣诞整体动画/圣诞帽档期从 12.01–12.28 推迟为 12.15–12.28；③ 顶栏新增 24 小时静音按钮 `#xmas-snow-mute-btn`（`localStorage` 单键 `kivotos_xmas_fx_mute_until`，桌面靠左紧贴 `KIVOTOSUE`、手机第二行紧贴线路按钮左侧），打磨为无边框发光白晶雪花 + 1.55px 浅冰蓝自绘斜线，悬停补成对称浅蓝 `×` 并触发 6 臂径向炸散、移开复原（纯 GPU 合成层，开弹窗自动暂停）；④ 彻底删除首屏选语言提示气泡 `lang-hint-bubble`；⑤ 新增 6 语 `2026-12-25` 极简更新日志（「虽然有些晚了」）；⑥ 核查上游 `ggg555ttt/MoeTalk` 提交 `4f1a95c`（12-24）仅含官图新角色，无 `CFID_*` 新增。
- 关键文件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/modules/{i18n,changelog}.js`、`public/js/seasonal/christmas-{loader,card,fx}.js`、`scripts/{lang_hint,changelog_pill,invariants,ui_sharp_panels}.test.js`。
- 验证与线上情况：`npm test` 9/9 通过；提交 `d88d214` / `5214553` / `b2be225` / `ed85871` 已推送并部署 Pages `b9ebfc62`，线上 SHA-256 一致且内置浏览器子代理验收通过。

## 2026-12-25 02:39–19:01 · 批次 73：圣诞节限定互动贺卡弹窗上线 + 144Hz 性能根治（版本 `20261225-01` → `20261225-06`）
- 完成了什么：① 新增 `public/js/seasonal/christmas-card.js` 与圆头像 `xmas-card-avatar.webp`：蓝白三段半透明磨砂切角贺卡弹窗、社交消息样式 6 语「老师，圣诞快乐！🎉」气泡、右侧可点击物理雪景水晶球（28 粒子碰撞 + 完整 8 乐句 *We Wish You a Merry Christmas* WebAudio 演奏 + 软限幅增益提升），关闭后彻底自毁 DOM/样式/画布/音频并衔接下雪；取消曾试做的当日 3 倍密度与 5 连爆；② 针对 144Hz 混合显卡本风扇狂转与全屏瞬黑做 Chrome CDP 采样根治：移除弹窗内无限旋转 SVG（`Layerize 249.9 → 4.4 ms/s`）、桌面画布移除 `willReadFrequently: true`（`Paint 172.9 → 0.9 ms/s`）、将 `.xmas-glass-backdrop` 移出 `clip-path` 父层恢复模糊且去 `filter: drop-shadow`、修正 `style.css` 弹窗暂停背景动画的 4 条失效选择器（使声明/日志弹窗主线程降至 `0–0.8 ms/s`）。
- 关键文件：`public/js/seasonal/christmas-{card,loader,fx}.js`、`public/js/seasonal/xmas-card-avatar.webp`、`public/css/style.css`、`public/js/app.js`、`public/js/modules/particles.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`npm test` 9/9 通过；提交 `60b7512`..`362a9e3` 已推送并部署 Pages，线上 6 文件 SHA-256 一致。

## 2026-12-16 – 2026-12-23 · 批次 72：12.16 小更新日志 + 安卓 Chrome 60Hz 圣诞动画卡顿深挖与根治（版本 `20261216-02` → `20261223-03`）
- 完成了什么：① 补写 2026-12-16 6 语「小更新」日志（`eef15bb`）；② 针对安卓 Chrome 高亮度下圣诞画布与画师荣誉墙同步冻结/瞬移展开多轮真机控制变量排查（初判 LTPO 降频并写搞笑版 12.22「优化失败」长段日志 `838657a`）；③ 结合刷新率监控与 Chrome 实验项最终锁定真因：高亮度智能刷新率回落 60Hz 触发独立 Android Chrome 硬件加速 2D Canvas 管线阻塞，现仅对独立 Android Chrome 启用主画布与离屏素材配对软件 2D 上下文并优化限帧与插值（`18fb34b`），实测锁 60Hz 与满亮度均完全流畅且零影响 PC/iOS/内置浏览器；新增 2026-12-23 6 语正常总结日志（`d8b9f58`）。
- 关键文件：`public/js/seasonal/christmas-{fx,sprites,loader}.js`、`public/js/modules/{changelog,i18n}.js`、`public/css/style.css`、`public/index.html`、`scripts/{changelog_pill,ui_sharp_panels}.test.js`。
- 验证与线上情况：`npm test` 9/9 通过；提交 `eef15bb`..`d8b9f58` 已推送并部署上线。

## 2026-12-16 19:24 · 批次 71：彻底修复红底取消按钮悬停顶部白弧残留与 125% DPI 下 0.5px 亚像素偏移（版本 `20261216-01`）
- 完成了什么：① 排查出 `#cancel-set-zip-btn` 悬停仍显偏斜的两大真因：其一 `.set-zip-cancel-btn:hover` 变实心红底 `#dc2626` 时未覆盖常态的实心白顶线 `box-shadow: inset 0 1px 0 #ffffff`（同批排查出 `.save-sheet-card .save-copy-link-btn:hover` 有完全相同漏改），悬停顶部出现一条生硬白弧视觉上把红框与叉号往下压；其二 `10×10` SVG 在 Windows 125% DPI 下缩成非整数 `12.5px` 导致右下偏移 `+0.5px`；② 为两处实心红悬停按钮清掉白内阴影改用柔和红投影（全表脚本校验 `0` 处残留），并将 `#cancel-set-zip-btn` 及全站关闭/清空按钮 SVG 统一为 1:1 整数 `viewBox` 偶数尺寸（`12×12` / `14×14` / `10×10`，`.hud-pop-close` 调为 `20×20`），在 100%/125%/150% DPI 下均实现整数像素严格居中。
- 关键文件/组件：`public/css/style.css`、`public/index.html`、`public/js/app.js`、`public/js/seasonal/christmas-loader.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`SOLID_HOVER_WHITE_INSET_LEAKS: 0`、`node --check` 与 `npm test` 9/9 套件 **573 passed, 0 failed**；提交 `9575fdf` 已推送并部署 Pages `3da2db51`（`v=20261216-01`），线上 4 个更新文件 SHA256 逐字节一致。

## 2026-12-15 21:55 · 批次 70：Google 站点名 `KivotosUE` 结构化数据、192×192 固定路径图标与 12.15 简短更新日志（版本 `20261215-02`）
- 完成了什么：① 在 `public/index.html` 中新增 Google 官方 `WebSite` JSON-LD 结构化数据（`name: "KivotosUE"`，`alternateName: ["KIVOTOSUE", "Kivotos Expression Archive"]`）、`<link rel="canonical">`、更新 `og:site_name` 为 `KivotosUE`，并优化 `<title>` 与 `description` 消除搜索结果重复与截断；② 将正圆透明阿罗娜图标重构为 Google Favicon 规范的 48 倍数 `192×192`（`public/assets/ui/favicon.png`）并改为固定无参路径，同时生成根目录多尺寸正圆 `public/favicon.ico`（48/32/16）避免爬虫 404；③ 新增 2026-12-15 简短 6 语更新日志并同步 `i18n.js`、`index.html` 与 `changelog_pill.test.js`。
- 关键文件/组件：`public/index.html`、`public/favicon.ico`、`public/assets/ui/favicon.png`、`public/js/modules/changelog.js`、`public/js/modules/i18n.js`、`public/js/app.js`、`public/js/seasonal/christmas-loader.js`、`scripts/changelog_pill.test.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：JSON-LD 合法性、`node --check` 与 `npm test` 9/9 套件 **573 passed, 0 failed**；提交 `eb2f7b1` 已推送并部署 Pages `1d05f18a`（`v=20261215-02`），线上 7 个更新文件 SHA256 逐字节一致。

## 2026-12-15 11:27 · 批次 69：全站对外文案收敛与去口号化清理（版本 `20261215-01`）
- 完成了什么：① 通过 `gh repo edit` 将 GitHub 仓库简介移除 `Schale Daylight Glass` 与过时数字，改为正式简明描述（6 语检索、69,298 张、145 位学生）；② 清理 `README.md` 与 `package.json` 中的 `Schale Daylight Glass`、`Zero-Lag`、`Buttery`、`animated Kivotos halo rings` 等夸张/跑题表述及重复部署条目，改为克制正式的技术说明；③ 清理 `public/index.html` 中 `Deep Schale Navy` 悬停提示、`ROUTE // NODE MATRIX` / `ARCHIVE // REVISION LOG` / `NOTICE // BEFORE DOWNLOAD` 弹窗眉标与 `Shittim Crystal` 注释，以及 `public/js/modules/changelog.js` 中 2026-11-27 条目的「夏莱 / Schale」字样；全站对外文件扫描 `0` 残留。
- 关键文件/组件：`README.md`、`package.json`、`public/index.html`、`public/js/app.js`、`public/js/modules/changelog.js`、`public/js/seasonal/christmas-loader.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **573 passed, 0 failed**；提交 `4de7cf7` 已推送并部署 Pages `b50a353f`（`v=20261215-01`），线上 4 个更新文件 SHA256 逐字节一致。

## 2026-12-14 21:44 · 批次 68：线路按钮清亮嫩绿调色去雾 + 阿罗娜圆形透明 Favicon 与 README 徽标更新（版本 `20261214-08`）
- 完成了什么：① 消除主链路绿按钮「雾蒙蒙」感：将 `.cdn-tier-name` 宽大模糊白晕 `text-shadow: 0 0 10px` 收紧为利落 `0 1px 0` 高光，并将 `.tier-r2_cdn` 底色渐变与 `startCdnDotTide` 动态潮汐层切换为更清亮嫩绿（`--tier-wash-rgb: 86, 246, 148` / `washRgb: 98, 250, 156`）与高对比翠绿点阵（`24, 206, 102`），同时为其余路线配清透 `washRgb`；② 将阿罗娜头像 4× 超采样裁切为透明底正圆抗锯齿 `public/assets/ui/favicon.png`（带极淡天蓝外环，深浅标签页均利落不发方），同步生成 `apple-touch-icon.png` 并刷新 `favicon.jpg`，更新 `public/index.html` 与 `README.md`。
- 关键文件/组件：`public/assets/ui/favicon.png`、`public/assets/ui/apple-touch-icon.png`、`public/assets/ui/favicon.jpg`、`public/index.html`、`README.md`、`public/css/style.css`、`public/js/app.js`、`public/js/seasonal/christmas-loader.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **573 passed, 0 failed**；提交 `74b014f` 已推送并部署 Pages `1272bd25`（`v=20261214-08`），线上 6 个更新文件 SHA256 逐字节一致。

## 2026-12-14 21:32 · 批次 67：全站关闭/取消按钮 SVG 绝对居中、手机更新日志与弹窗零闪屏、线路按钮选中动态渐变层与悬停深色闪屏修复（版本 `20261214-07`）
- 完成了什么：① 将 `#cancel-set-zip-btn` 及全站共 11 处独立图标型 `✕` 按钮（含搜索清空、手机抽屉关闭、Toast 关闭、5 个 HUD 弹窗关闭与 2 个浮层关闭）统一替换为对称居中矢量 SVG（`viewBox="0 0 12 12"` + `inline-flex` 居中），彻底消除字体基线导致的偏斜；② 修复手机端 `#changelog-modal` / `#credits-modal` 刚点开时的卡顿闪屏：移动端关闭 `.modal-card.hud-modal` 首帧透明度动画（`animation: none`）、取消 `.changelog-list` 与 `.modal-body` 的 `translateZ(0)` 全高图层同步上传、为 `.changelog-entry:not(.is-latest)` 启用 `content-visibility: auto`，并在 `app.js` 中缓存更新日志与版权弹窗已渲染 DOM、延后 `200ms` 拉取下载计数；③ 加深 `.cdn-tier-item.is-selected::before` 从左到右渐变淡出底色，并在 `startCdnDotTide` 单 `<canvas>` 内叠加同步路线速率的呼吸/右推连续半透明渐变潮汐层（附 `13.2ms` 高刷节流）；④ 根治鼠标移入未选中线路按钮时的瞬间深色闪屏：为 `.cdn-tier-item::before` 全状态锁定实心 `background-color: #ffffff` 并移除跨渐变层的 `transition: background`，杜绝外框深色在过渡期穿透。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/seasonal/christmas-loader.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **573 passed, 0 failed**；桌面/手机浏览器截图实测通过；提交 `d49254c` 已推送并部署 Pages `02dfae56`（`v=20261214-07`），线上 4 个更新文件 SHA256 逐字节一致。

## 2026-12-14 12:30 · 批次 66：圣诞飘雪屏幕外渐进过渡 + 全部 15 款圣诞贴纸与雪花矢量精修（版本 `20261214-06`）
- 完成了什么：① 彻底移除开场在屏幕内直接预播雪花（`spawnSnowflake(true)`），所有雪花均严格从屏幕最上方之外（`y = -size * 1.15 - rand(4, 22)`）飘入；进站等待 6 秒后先仅落 1–2 片稀疏雪花，经 `0 → 5.5s` 二次缓入（`0.08 → 1.0`）慢慢变密，第 `5.5s` 起再经 `2.2s` 缓入逐步飘出圣诞贴纸（总非音乐时长平滑延至 `21.0s`），贴纸烘焙安排在 `5.5s` 纯雪空闲窗内零卡顿；② 在不堆叠额外元素前提下全面精修全部 10 款圣诞贴纸（`192×192` 离屏预烘 + 改为先画干净矢量再统一叠加一次轻外投影，彻底消除内部糊边，运行时仍仅单次 `drawImage` 零额外开销）：修圣诞帽弧线与居中绒边、修圣诞树自底向上层叠顺序、修礼盒丝带与对称蝴蝶结、修铃铛曲线与尖叶、修拐杖糖 `source-atop` 锐利斜纹（告别圆头虚线糖块）、修雪人圆角礼帽与细节、修圣诞袜 `clip()` 严丝合缝色块、修姜饼人无内部接缝统一轮廓、修花环树叶层次与蝴蝶结、修驯鹿弯角与圆润五官，并修正雪花光斑球缩放比例；高清 15 格拼图实测核验通过后发布。
- 关键文件/组件：`public/js/seasonal/christmas-{sprites,fx,loader}.js`、`public/index.html`、`public/js/app.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **573 passed, 0 failed**；提交 `a1cffd1` 已推送并部署 Pages `61d5db38`（`v=20261214-06`），线上 5 个更新文件 SHA256 逐字节一致。

## 2026-12-14 12:16 · 批次 65：测速按钮对齐、推特内置浏览器底栏穿透与灰边、筛选栏排版与 6 秒圣诞延迟（版本 `20261214-05`）
- 完成了什么：① 修复系统链路「测速」按钮点按/悬停偏斜与顶边白弧：更换中心对称 `12×12` 双弧刷新图标（`transform-origin: 50% 50%`）、定高 `24px` 绝对居中、去掉悬停实心白内阴影与弹簧过冲缩放；② 彻底修复手机推特内置浏览器一进入就能看到底部未展开角色卡与展开后底部露出一截灰边：移动端未打开的 `.inspector-pane` 补齐 `visibility: hidden; opacity: 0; pointer-events: none;`，并将定位从 `top: auto; height: calc(100dvh - 10px)` 改为 `top: calc(10px + env(safe-area-inset-top)); bottom: 0; height: auto;` 严格贴合遮罩底边；③ 移除 `145 / 145` 徽标蓝点，移动端 `<=640px` 排序胶囊与计数字标强制单行对齐，同时修复桌面/中屏（`761px–1200px`）作者筛选胶囊换行时右侧控件下坠且 `.seg-control` 规则误伤 `.sort-seg` 高度的问题；④ 圣诞下雪与物品掉落启动前新增 `startDelayMs: 6000`（进站 6 秒后开始，圣诞帽立即挂载，对音效与彩蛋零影响）。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/seasonal/christmas-{loader,fx}.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **573 passed, 0 failed**；360×800 手机浏览器实测四项全过（0px 底边灰缝、单行对齐、6 秒延迟生效）；提交 `3ba512f` 已推送并部署 Pages `8ea82098`（`v=20261214-05`），线上 5 个更新文件 SHA256 逐字节一致。

## 2026-12-14 02:45 · 批次 64：线路按钮改单画布定点微点阵潮汐 + 修复右上/右下切角彩边（版本 `20261214-04`）
- 完成了什么：① 撤销批次 63 的双平铺位移点阵（避免两层点面错开蠕动与未裁切 `.cdn-tier-item::after` 白底盖住右上/右下切角彩边）；② 在仅唯一选中项 `.cdn-tier-item.is-selected .cdn-tier-fx` 内使用单个极小 2D `<canvas>`（约 0.04MP、每帧 <0.1ms、`contain: strict` + `5.1px` 精确内切角，弹窗关闭与切后台立即停帧），保持每个微点原地固定、按 3 频干涉波场实时做大小与形状形变（圆点 ↔ 倾转微胶囊 ↔ 菱形微晶），按 `CDN_TIDE_CONFIG` 逐级加快速度（`1.0×→4.1×`），并自动按实测按钮尺寸生成桌面/手机（5 行 `9.2px` 细密）点阵，彻底删除白底 `::after` 盖层使全部 8 条彩色切角边完整锐利；③ 经本地桌面端（1280×820）与手机端（390×844）实测截图逐角验真后发布。
- 关键文件/组件：`public/js/app.js`、`public/css/style.css`、`public/index.html`、`public/js/seasonal/christmas-loader.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **573 passed, 0 failed**；提交 `0e3a30e` 已推送并部署 Pages `363ef953`（`v=20261214-04`），线上 4 个更新文件 SHA256 逐字节一致。

## 2026-12-14 02:34 · 批次 63：真机手机端三大性能与排版根因彻底修复（版本 `20261214-03`）
- 完成了什么：① 彻底消除手机端 `#cdn-modal` 卡顿：移除全部 ~550 个内联 SVG `<rect>` 节点与 ~110 路每帧 CPU `transform-box: fill-box` 动画及冗余嵌套 `clip-path`，重构为纯 GPU 合成层双晶格微点阵干涉（每线路 2 张极小静态 SVG 纹理 `::before`/`::after` + 互质周期 `3.1s`/`4.7s` 按 `--tide-scale` 逐级提速，手机端自动切换 `10.5px`/`14.5px` 更小更密平铺，0 内联 SVG、0 `mask-image`）；② 彻底消除手机端打开版权等浮层时的卡顿白闪：把 `body:has(> .modal-overlay:not(.hidden)) .page-shell *` 全局通配符（每次开关重算 ~3600 节点样式）替换为仅精准匹配 ~17 个真实无限动画选择器，并在移动端（`<=1024px`）关闭开窗白色扫光闪层（`hudOpticalSweep`）及 12 层径向渐变外框重绘；③ 彻底修复真机手机上版权浮层往右偏歪：将 `.modal-overlay` 从隐式 `auto` 列宽 `display: grid` 改为 `display: flex; justify-content: center; overflow: hidden;`，并在 `.modal-card` / `.hud-chassis` / `.hud-plate` / `.hud-stage` / `.modal-tabs` / `.modal-body` / `.modal-section` 全链路补齐 `min-width: 0; max-width: 100%; box-sizing: border-box;` 防止真机 CJK 系统字体撑破视口宽度；补齐维护者头像显式尺寸与懒加载。
- 关键文件/组件：`public/css/style.css`、`public/js/app.js`、`public/js/modules/credits-content.js`、`public/index.html`、`public/js/seasonal/christmas-loader.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **573 passed, 0 failed**；提交 `74a43ad` 已推送并部署 Pages `568bf704`（`v=20261214-03`），线上 5 个更新文件 SHA256 逐字节一致。

## 2026-12-14 02:08 · 批次 62：手机端切换线路半调微点阵独立精修（更小更密，版本 `20261214-02`）
- 完成了什么：修复手机端（`<=679px`）因按钮扁宽比例（`~340×31`）触发桌面 `248×44` SVG `slice` 放大裁切导致点阵偏大偏疏的问题；为移动端新增专属 `360×31` `1:1` 精细 5 行错位微点阵（点径 `2.75→1.35px`、水平步距 `10.2px`、绕 `14px` 手机 LED 自然避让），桌面端保持原 `248×44` 观感不变，版本号升至 `v=20261214-02`。
- 关键文件/组件：`public/js/app.js`、`public/index.html`、`public/js/seasonal/christmas-loader.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 `npm test` 9/9 套件 **573 passed, 0 failed**；提交 `80810c3` 已推送并部署 Pages `d3f852f1`，线上 3 个更新文件 SHA256 逐字节一致。

## 2026-12-14 02:02 · 批次 61：浮层光学边框与性能优化 + 方案 C 半调微点阵线路按钮 + 整组 ZIP 暂停/取消 + 圣诞音效与移动端提示卡精修（版本 `20261214-01`）
- 完成了什么：精简 5px/4px 方向光瓷白切角浮层边框，将弹窗阴影迁至静态伪元素并暂停弹窗背后（含顶栏/主体/底部悬浮栏）及隐藏遥测气泡内的无限动画彻底消除弹窗滚动掉帧；小组件改圆角精修、统一双端画师名单、缩短标题为「使用须知」、修复版权按钮 `(i)` 图标与搜索框双 `×`、美化学院胶囊/搜索框/底部悬浮栏/`145/145` 徽标与全站圆角悬浮滚动条、为作者与分组条开启桌面鼠标拖拽并精简标签文案；切换线路采用方案 C 预计算半调微点阵潮汐（圆形/菱形/微胶囊 3 频干涉形变、文字区保持清晰浓度、按线路等级 `--tide-scale` 逐级加快节奏、精修字重），并收紧 6 语路线文案消除移动端详情框滚动条与抖动；整组 ZIP 新增打包中暂停/继续与取消按钮且跨语种同步状态；独立重画移动端内置浏览器圆角暖橙提示卡（扁平圆图标 + 轻透非加粗复制键）；圣诞模块升级高清贴图（`160px`/`112px`、`dprCap: 2.0`）、普通下落缩短至 `15s`（首击即续期）、手动音效重构为 6 句自然乐句并加快自动演奏（`BEAT = 0.33s`）；新增 `2026-12-14` 更新日志（「优化外观」）。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/modules/{i18n,changelog,cdn-meta,credits-content}.js`、`public/js/seasonal/christmas-{loader,sprites,sound,fx}.js`、`scripts/{changelog_pill,ui_sharp_panels}.test.js`。
- 验证与线上情况：`node --check` 12 个 JS 全过、`npm test` 9/9 套件 **573 passed, 0 failed**；提交 `11ced52` 已推送并部署 Pages `ffe7cd57`（`v=20261214-01`），线上 11 个变更静态文件 SHA256 逐字节一致、`/api/downloads` 返回 `200 persisted=true`。

## 2026-12-13 14:15 · 批次 60：全部 7 个浮层统一升级精密八边切角 HUD 外观（版本 `20261213-02`）
- 完成了什么：将版权与免责声明、切换线路、更新日志、使用须知弹窗、内置浏览器保存浮层、累计下载与系统链路 7 个浮层全面重画并移除所有 AI 味单边色条；5 个大/中型弹窗采用纯整数像素同心双轨 45° 切角壳体（`1px` 外框 + `3px` 瓷白内槽 + `1px` 闭合内轨 + 仅播 1 次开窗扫光 + 悬停 90° 旋转微切角关闭键），2 个小气泡浮层简化为 `1px` 单轨连续切角边框与精准焊接尖角（累计下载整体翠绿白、系统链路清爽蓝白）；切换线路补齐 6 语紧凑顶栏并实现主体蓝白 + 多处边框/光晶/节点/详情微标随所选线路动态联动变色、修复半透明透底与开窗 5 次重绘抖动；优化移动端作者名单为紧凑双行微切角卡片；`2026-12-13` 更新日志补充 6 语「优化外观。」。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/modules/{i18n,changelog}.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`npm test` 9/9 套件 **573 passed, 0 failed**，`node --check` 全过；提交 `d048f3b` 已推送并部署 Pages `08e41b20`（`v=20261213-02`），线上 5 个变更文件 SHA256 逐字节一致、缓存与 CSP 响应头正常、`/api/downloads` 返回 `200 persisted=True`。

## 2026-12-13 12:16 · 批次 59：删除桐藤渚组 214 误混入图片（`0.webp`）+ 更新日志胶囊改 3.2s 呼吸灯（版本 `20261213-01`）
- 完成了什么：将桐藤渚 `CFID_6/CharID_131-214/0.webp`（`#000`）备份至 `.cache/removed_unrelated_20261213/` 后，从镜像仓库（提交 `2e7d65e84`）、本地源（`按角色/`、`索引.csv`、`_meta/files.json`）、`.cache/r2_done.txt`、R2 及 Cloudflare Edge Cache 同步剔除，并核查 D1 `sprite_likes`（0 条残留）；通过 `update_catalog.py --apply` 稀疏跳过 `0`（全库 `69,299 → 69,298`，桐藤渚 `1,610 → 1,609`，`CFID_6` `62,328 → 62,327`）并同步重建 `shared/valid_sprites.js` 与全站 6 语计数；新增 `2026-12-13` 6 语红字更新日志（「删了一张混进去的无关图片。」）；将更新日志胶囊左点与弹窗内最新红字圆点从 `0.26s` 急闪改为与切换线路 LED 一致的 `3.2s` 平缓呼吸灯（含扩散光环与柔光晕，纯 `opacity`/`transform` 合成层）。
- 关键文件/组件：`public/data/catalog.json`、`shared/valid_sprites.js`、`public/css/style.css`、`public/index.html`、`public/js/app.js`、`public/js/modules/{i18n,changelog,cdn-meta,credits-content}.js`、`README.md`、`package.json`、3 个测试脚本。
- 验证与线上情况：`npm test` 9/9 套件 **574 passed, 0 failed**，`sync_r2 --check` pending=0；提交 `5461849` 已推送并部署 Worker `1bac96bf-e23f-4590-a1ac-c6ffce8fb43d` 与 Pages `0b2ebb63`，线上核心文件 SHA256 逐字节一致，已删路径 `ba-cdn` 返回 `404`、`ba-api` 返回 `400`，邻近 `1.webp` 均 `200`。

## 2026-12-12 20:29 · 批次 58：首次下载版权与使用确认浮层 + 提示卡精简 + 12.12 更新日志（版本 `20261212-01`）
- 完成了什么：新增小巧夏莱直角 HUD 首次下载确认弹窗 `#download-confirm-modal`（6 语全量适配，覆盖单图下载/`D` 快捷键、整组 ZIP、多选直接批量、多选 ZIP 全部 4 类下载入口），基于页面内存状态每次访问仅首次弹出；确认点击内同步解锁音频并立即放行待下载任务，取消/`Esc`/点遮罩/跳转完整声明均不标记已确认；弹窗纳入 `isAnyOverlayModalOpen()` 与 `particles.js` 暂停后台 rAF 并补齐全端响应式排版；同步将弹窗与主页 `MEMO // 01` 提示卡括号示例统一精简为「如 MoeTalk / MomoTalk 剧场、二创视频或图文等」（CSS Grid `align-items: stretch` 保证三栏等高不挤压中间绿卡）；新增 `2026-12-12` 更新日志（「更新了一下。」）并同步 `LATEST_CHANGELOG_META` 与 `12.12` 胶囊徽标。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/modules/{i18n,changelog}.js`、`scripts/{changelog_pill,invariants,ui_sharp_panels}.test.js`。
- 验证与线上情况：`npm test` 9/9 套件 **574 passed, 0 failed**，`node --check` 全部通过；提交 `557711c` 已推送并部署 Pages `31c0a69a`，线上 10 个核心静态文件 SHA256 逐字节一致、`/api/downloads` 200 正常。

## 2026-12-09 21:02 · 批次 57：语言胶囊微调 + Phase 4 原生 ES Module 拆解 + Phase 5 工具链防毁损重构 + 全 5 阶段复盘修补（版本 `20261209-05`）
- 完成了什么：
  - **语言胶囊精修**：收紧 `.lang-cluster`（`min-height: 28px`），`.geo-badge` 改为 `18px` Flexbox 居中微徽标（`line-height: 1; letter-spacing: 0` 解决单汉字「简」偏斜与偏大），`#lang-select` 加 `field-sizing: content` 消除 `Auto` 右侧空白。
  - **Phase 4（零构建 ES Module 拆解 & 死 CSS 清理）**：将单体 `app.js`（`313.7 KB → 173.8 KB`）拆为 7 个零循环依赖子模块：`modules/i18n.js` 与 `modules/telemetry.js` 通过 `<link rel="modulepreload">` 零瀑布流预载；`modules/changelog.js`（29 KB）、`credits-content.js`（21 KB）、`cdn-meta.js`（12 KB）、`celebration.js`（8 KB，音频解锁保持在同步点击手势内以兼容 iOS/Safari）、`particles.js`（6 KB，首帧 rAF 后加载）全部按需懒加载；合并重复的 `positionAnchoredPopover`、移除死 DOM 查找 `cdnModePill` 与 5 组无引用 `@keyframes`。
  - **Phase 5（Python 数据管线安全化 & 仓库卫生）**：抽离公共库 `scripts/catalog_utils.py`，修复 `build_catalog.py` 原本丢失 `skip` 稀疏跳过数组、未拆 `labels.json`、未重建 `valid_sprites.js` 的高危数据毁损缺陷；修复 `sync_r2.py` 多线程写 `.cache/r2_done.txt` 未加 `MANIFEST_LOCK` 竞态；修复 `dev_server.py` 路径穿越前缀判断（改 `os.path.commonpath`）与 Windows `.js` ES Module MIME 头；清除根目录过期 `wrangler.toml` D1 绑定；统一 `README.md` `69,299` / 6 语口径。
  - **全 5 阶段复盘修补（`cec421a`）**：抽查发现并修复 3 处懒加载标签边界隐患——切组胶囊点击补齐 `hydrateActiveSetLabels(set)`、虚拟网格 `datasetKey` 加入 `L0/L1` 标记确保标签到位后立即刷新缩略图文字、`ensureSetLabels` 遇临时网络失败不再缓存空 `{}` 以支持恢复后重试；同时单图/批量直存下载前同步等待 `ensureSetLabels` 确保文件名带情绪标签。
- 验证与线上情况：`npm test` 9/9 套件 **573 passed, 0 failed**（直接 ESM `import()` 实测全部 7 个模块导出与渲染 + 真实 `fflate.min.js` 流式 `Zip`/`ZipPassThrough` 解压实测通过），`py_compile` 与 `update_catalog`/`gen_valid_sprites`/`sync_r2` `--check` 全过；提交 `69167c9` + `cec421a` 已推送并部署 Pages `60161460`，全 10 个核心 HTML/CSS/JS/模块 SHA256 逐字节一致。相对于基线 `1c92ae6`，非圣诞期首屏线上传输 `-52.8%`（`467.3 → 220.5 KB`）、首屏解析 JS `-45.1%`（`435.0 → 238.8 KB`）；圣诞期首屏线上传输 `-48.4%`、解析 JS `-24.4%`。

## 2026-12-09 20:40 · 批次 56：Phase 1–3 全栈性能优化、浏览器语言零网络检测、Worker 缓存根因修复与不变量测试体系（版本 `20261209-03`）
- 完成了什么（零外观变化）：
  - **Phase 1（测试与不变量）**：新增 [invariants.test.js](scripts/invariants.test.js)（205 项断言：全量 359 组 `catalog.json`↔`valid_sprites.js` 双射、`skip` 越界/唯一性、默认 `cid=175/CFID_1/35`、6 语 I18N 键与占位符对齐、`labels.json` 拆分一致性、`detectBrowserLanguage` 矩阵、零内联 `on*=` 事件属性、`_headers` CSP/COOP）与统一入口 [run_tests.js](scripts/run_tests.js)（`npm test` 跑全 9 套件 565 项断言）；补强 `downloads`/`likes`/`download_proxy` 单测。
  - **Phase 2（Worker 生产故障根治 + `_headers`）**：根治 Cloudflare Analytics 中 `169,626` 次 `cache.local` + `3,299` 次 `rate.local` 5xx（将 `.local` 伪域换为真实请求源 `cacheOriginFor(request)` + `/__cache`·`/__rate`，并通过 `ctx.waitUntil` 异步写入）；全响应恒定追加 `Vary: Origin` 与 `Strict-Transport-Security`；`readBoundedJson` 升级流式字节上限；`downloads` 上限 `2000 → 5000`（覆盖优香 2,874）且严检 `typeof delta === "number"`；`download` 代理取消非 OK 上游流、拦截 `200 text/html`、保留 `Content-Length`、修复纯中文名 ASCII 回退；`geo` 修正为 `Cache-Control: private, max-age=300` + `Vary: Accept-Language`；`public/_headers` 补齐 `/`·`/index.html` `must-revalidate`、`/vendor/*` `immutable`、`/css/*`·`/js/*` 7d+SWR、COOP 与无 `'unsafe-inline'` `script-src` 的严格 CSP（同步移除 `app.js` 两处内联 `onclick` 改事件委托）。
  - **Phase 3（前端加载/内存/CSS/圣诞模块极致优化）**：`update_catalog.py` 将 71 组非首屏标签拆入按需加载的 `public/data/labels.json`（仅首屏 `CFID_1/CharID_175` 内联零 CLS，`catalog.json` `184.2 KB → 103.4 KB`）；自动语言检测改为零网络阻塞同步读取 `navigator.languages`（默认英语，无首屏 `/cdn-cgi/trace` 或 `/api/geo` 请求）；`app.js` 升级原生 `<script type="module">` + `document.readyState` 安全启动；清理 18 个死 I18N 键；`fflate.min.js`（32 KB）改为 ZIP 按需加载（`ensureFflate`）；新增 `christmas-loader.js`（890 B）在 12/1–12/28 外跳过拉取 ~86 KB 圣诞脚本；二次瘦身创作者头像（`205 → 72 KB`）、`favicon.jpg`（`39 → 13 KB`）、`xmas-green-hat.webp`（`12 → 4.5 KB`）并预加载 `Blueaka.woff2`；修复移动单图冗余 `dataUrl` 泄漏、复用 4-slot PNG Canvas 池、流式 `fflate.Zip` 打包、虚拟网格回收清空 `img.src` + LRU 预载缓存、`#confetti-canvas` 归零、弹窗打开时暂停 `#bg-particles` 与圣诞画布 rAF、修复移动/平板 `backdrop-filter` 优先级泄漏、桌面容器 `contain`、圣诞音频切后台 `suspend()` 及跨窗口停音。
  - **后续待办（未动，待用户确认）**：Phase 4（`app.js` 按原生 ES Module 拆分为清晰子模块）与 Phase 5（Python 数据管线公共库整理与旧脚本清理）。
- 关键文件/组件：`worker/src/{index,cors,downloads,likes,download,geo}.js`、`public/_headers`、`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/js/seasonal/{christmas-loader,christmas-fx,christmas-sound}.js`、`public/data/{catalog,labels}.json`、`scripts/{update_catalog.py,run_tests.js,invariants.test.js,*_api.test.js,ui_sharp_panels.test.js}`、`package.json`。
- 验证与线上情况：`npm test` 9/9 套件 **565 passed, 0 failed**，`node --check` 与 `update_catalog --check` / `gen_valid_sprites --check` 全过；提交 `6ebc0fc` 已推送并部署 Worker `bdac7446-18ea-4d42-91a2-b5cb0af22950` 与 Pages `5c5c1c5e`，线上 12 个核心静态产物 SHA256 逐字节一致、CSP/COOP/Cache-Control 生效，`/api/downloads`（`423,760`）·`/api/likes`·`/api/geo`·`/api/download` 均 200 且带 `Vary: Origin` 与 HSTS。

## 2026-12-09 19:00 · 批次 55：上游新增 893 张差分同步（美代 & 阳葵）+ 默认兜底英语 + 12 月圣诞互动上线（版本 `20261209-02`）
- 完成了什么：12 月初上线圣诞飘雪/可点爆道具/全曲 WebAudio 音乐会与绿卡圣诞帽（`public/js/seasonal/`）；将未识别地区/异常默认兜底语言改为英语（`ec8a6a5`）；同步上游 `ggg555ttt/MoeTalk` (`b03b36b8`) 新增 `893` 张 `CFID_6` 差分（樱井美代 `CharID_250-352` +182、明星阳葵 `CharID_99-353` +711，V4 筛查 0 张官方原图重复），同步镜像仓库（`35c73f07f`）、本地源、R2（893/893）、`catalog.json`（`69,299` 张 / `359` 组 / `145` 角色 / `11` 作者）、`valid_sprites.js` 与 6 语更新日志（`1c92ae6` 精简为单条新增差分公告）。
- 验证与线上情况：全量同步与线上抽样核验通过（`OVERALL_LIVE_VERIFICATION_PASS = True`）。

## 2026-11-29 13:00 · 批次 54：桌面端滚动掉帧根治 + 字体/图片极致瘦身与加载优化（版本 `20261129-01`）
- 完成了什么：全链路排查并落地 8 项性能与滚动掉帧优化（零外观破坏）：① 移除 `.top-nav.glass-panel`、`.stage-arrow`、`.stage-kbd-tip` 的高开销 `backdrop-filter`（微调高白不透明度保持观感一致）；② 新增轻量 `initPageScrollGuard()` 被动滚动守卫，页面滚动期间自动暂停 `#bg-particles` 重绘与 `.char-card` 3D 悬停 `getBoundingClientRect()` 计算（停滑 `140ms` 后自动恢复），并给 `#bg-particles` 独立分层、去除 `.hexa-pattern` `mix-blend-mode: multiply`；③ 移除 `.char-card` 滚动唤醒时的 `cardReveal` 动画与 `.char-school-dot img` 无意义的 `mix-blend-mode: multiply`，升级 `contain-intrinsic-size: auto 165px auto 215px` 并补齐卡片头像尺寸与首屏优先级；④ `Blueaka.woff2` 子集化为 Basic Latin ASCII（`5,762.8 KB → 7.4 KB`，原件备份于 `.cache/perf_backup_20261129/`），11 张超大创作者头像统一压缩至 `256×256`（`1,107 KB → 202 KB`），`maintainer.jpg` 压至 `160×160`（`8.9 KB`），`hexa_back_01.webp` 压至 `720×318`（`3.6 KB`）；⑤ `index.html` 预加载 `data/catalog.json` 并为 `fflate.min.js`/`app.js` 添加 `defer`，非关键初始化错峰至下一帧；⑥ 将 `pulseCue`/`shimmer`/`spritePop` 全部改为纯合成层 `opacity` 动画，新增 `2026-11-29` 6 语更新日志，版本升至 `20261129-01`。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/assets/fonts/Blueaka.woff2`、`public/assets/creators/*.jpg`、`public/assets/ui/maintainer.jpg`、`public/assets/ui/hexa_back_01.webp`、`scripts/changelog_pill.test.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check` 与 8 组单测 **335 passed, 0 failed**；桌面（`1440×900` 滚轮遍历全 145 张角色卡、`301` 张图零破图、字体与弹窗全检）与手机（`390×844` 零横向溢出）实测通过，0 应用报错；提交 `70a471f` 已推送并部署 Pages `2a876255`，线上 `/`、`css`、`js`、`Blueaka.woff2`（`7,624B`）、`CFID_6.jpg`（`21,464B`）SHA256 逐字节一致。

## 2026-11-27 12:49 · 批次 53：提示栏三栏对称排版 + 翡翠 HUD 绿卡装饰 + 手机提示卡合并与 11.27 更新日志（版本 `20261127-01`）
- 完成了什么：桌面端（`>=1025px`）将公告区改为「使用声明—朽神 X 关注卡—AI 提示」居中三栏等高对称排版，左右两卡统一样式与尺寸并去除左侧蓝线，改用夏莱四角 L 形角标、内嵌双线蓝图框、顶底双色饰条、左下斜纹饰带、`MEMO // 01`·`MEMO // 02` 头部修饰及光环水印；正中绿色卡同步去除左侧绿色竖线，保持内部图文不变下补齐同系翡翠 L 形角标、薄荷双线内框、斜纹点阵与背景光环；手机端（`<=699px`）将两张蓝色提示卡合二为一为单张无缝 HUD 卡（保留单表头与内部分隔线）；保留三组弹窗原样不变，新增 6 语 `2026-11-27` 更新日志与 `11.27` 徽标，版本升至 `20261127-01`。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`scripts/changelog_pill.test.js`、`scripts/creator_x_banner.test.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：8 组单测 **334 passed, 0 failed**，无头浏览器实测桌面（`1440×900` & `1200×800` 多语）三栏等高对称（`97.73px` / `450.4px` 双翼 + 中心误差 `0px`）、手机（`390×844`）两蓝卡 `0px` 无缝合并且 0 应用报错；提交 `6f064b8` 已推送并部署 Pages `08bcef48`，线上 `/`、`css`、`js` SHA256 逐字节一致。

## 2026-11-26 17:29 · 批次 52：印尼语全量复检消歧与本地 dev_server Geo 补齐（版本 `20261126-02`）
- 完成了什么：逐项复查全部语言分支、占位符与印尼语自然表达，消除多处潜在歧义并补齐本地开发服映射：① `heroDesc` 修正 `digambar ulang`（易误解为临摹重绘）为 `digambar dari nol`（独立绘制），并将 `pencarian 6 bahasa` / 简中 `支持 6 语搜索` 统一修正为准确的 `pencarian multibahasa` / `支持多语搜索`（角色检索底库为 5 语脚本+拼音）；② `selectSprite` / `selectedSprite` 去除易产生电商「购物车」联想的 `Keranjang`，改为 `+ Pilih` / `✓ Dipilih`，`deselectAllVisible` 由 `Batal` 改为更明确的 `Batal Pilih`；③ 润色 `Menunggu D1`、`Perluas`、`Meme / Tengil`、`hak cipta`、`Koleksi Berkelanjutan`、`Kei (Swimsuit)` 及 EYD `6 Tingkat`；④ [dev_server.py](scripts/dev_server.py) `/api/geo` 补齐 `"ID": "id"`；版本升至 `20261126-02` 并扩充单测守卫。
- 关键文件/组件：`public/js/app.js`、`public/index.html`、`scripts/dev_server.py`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：`node --check`、`py_compile` 与 8 组单测 **333 passed, 0 failed**；提交 `a745fdc` 已推送并部署 Pages `1be635cb`，线上 `/`、`css`、`js` SHA256 逐字节一致。

## 2026-11-26 17:19 · 批次 51：全站新增印度尼西亚语（Bahasa Indonesia）本地化与印尼 IP 自动切换（版本 `20261126-01`）
- 完成了什么：基于 Cloudflare Web Analytics 显示印度尼西亚为第二大访客地区（`5,560` 次访问），在前端（[app.js](public/js/app.js) `/cdn-cgi/trace` 映射 `ID: "id"`）与后端 Worker（[geo.js](worker/src/geo.js) `COUNTRY_TO_LANG` 新增 `ID: "id"`）同步支持印尼 IP 自动切换印尼语；新增完整 `I18N.id`（与 `I18N.en` 100% 键对齐）、11 个情绪标签（`MOOD_RULES`）、`Extra` 学院名译为 `Lainnya`、6 层图床说明（`CDN_TIER_META`）、3 层 Credits & 免责声明（含 `#credits-modal` `Indonesia` Tab）、全部 9 条历史日志的印尼语翻译及 `2026-11-26` 6 语新日志、标题 `Tidak Resmi` 高亮、窄屏非商用尾句换行、列表副标题 `JP · ZH` 显示与 `README.md` 6 语更新；版本升至 `20261126-01`。
- 关键文件/组件：`worker/src/geo.js`、`public/index.html`、`public/js/app.js`、`README.md`、`scripts/changelog_pill.test.js`、`scripts/creator_x_banner.test.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：8 组单测 **333 passed, 0 failed**，`worker/src/geo.js` ESM 7/7 国家映射测试通过，桌面（`1440×900`）与手机（`390×844`）浏览器 `?country=ID` 全流程实测通过（0 应用 JS 报错）；提交 `5b6baf5` 已推送并部署 Worker `f254dcd7-ebc7-43db-81c2-833a0f65b854` 与 Pages `a6705e75`，线上 `/`、`css`、`js` SHA256 逐字节一致且 `/api/geo` 返回 HTTP `200`。

## 2026-11-25 20:53 · 批次 50：全站 5 语与 README 去除「透明 PNG」误导表述（版本 `20261125-07`）
- 完成了什么：抽样核验 MoeTalk 上游源（`1,205` 张）与全 11 位作者目录（`1,071` 张）均为纯白底 `RGB` 图片（无 Alpha 通道）后，将 [index.html](public/index.html)、[app.js](public/js/app.js) 5 语简介/保存提示/日韩 Credits/11.18 日志以及 [README.md](README.md) 中的「无损转透明 PNG / transparent PNG / 保留透明背景 / 透過 PNG / 투명 PNG」与 `Transparent Checkerboard` 统一修正为准确的无损 PNG（Lossless PNG / Checkerboard Grid）表述（同时将 README 旧计数顺手更新为 `68,406`）；版本升至 `20261125-07`。
- 关键文件/组件：`public/index.html`、`public/js/app.js`、`README.md`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：8 组单测 **331 passed, 0 failed**，提交 `e111ca9` 已推送并部署 Pages `4b45fd63`，线上 `/`、`css`、`js` SHA256 逐字节一致。

## 2026-11-25 01:48 · 批次 49：实心高亮提示蓝点呼吸优化 + 实时访问数据与部署限额盘点（版本 `20261125-06`）
- 完成了什么：将 `.hint-dot` 从 `6px` 淡青色降透明改为 `7px` 深湛蓝实心珠核（`#38bdf8` → `#0284c7` → `#0369a1`，`opacity` 下限 `0.7` 不发虚），并新增 `.hint-dot::after` 同相外发光环（`animation: hintDotAuraPulse 2.4s`），与 `syncHintDotBreathPhase()` 通过 CSS 变量 `--hint-dot-delay` 共同保持全局时钟同步与纯 GPU 合成层性能；并实查 Cloudflare RUM、Zone `ba-cdn`/`ba-api`、D1 与 Pages 部署限额，版本升至 `20261125-06`。
- 关键文件/组件：`public/css/style.css`、`public/js/app.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：8 组单测 **330 passed, 0 failed**，桌面无头浏览器实测 4 组气泡实心蓝点与光晕清晰同步、0 应用报错；提交 `a22ff5e` 已推送并部署 Pages `0f9b0c7f`，线上 `/`、`css`、`js` SHA256 逐字节一致。

## 2026-11-25 01:33 · 批次 48：提示气泡蓝点同步慢速呼吸灯 + 保守性能优化（版本 `20261125-05`）
- 完成了什么：为全部 4 组提示气泡左侧蓝点（`.hint-dot`）添加 GPU 合成层 `hintDotBreath`（`2.4s ease-in-out infinite`，仅动 `opacity`/`transform` 并在 `.fade-out` 时停止），并通过 `syncHintDotBreathPhase()` 在每次气泡显形前按 `-(performance.now() % 2400)` 注入负延迟，确保不同时间出现的气泡蓝点完全同频呼吸；落地三项零外观改动的保守性能优化——把闪光蒙层与分割条扫光的 `will-change` 收敛到激活态、`#school-pills` 拖拽时的 `window` `mousemove`/`mouseup`/`blur` 监听改为按需挂载/卸载、`initParticles()` 画布 `resize()` 同尺寸时短路跳过清理重建；版本升至 `20261125-05`。
- 关键文件/组件：`public/css/style.css`、`public/js/app.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：8 组单测 **330 passed, 0 failed**，桌面（`1440x900`）与手机（`390x844`）无头浏览器实测 4 组蓝点负延迟相位对齐、鼠标拖拽顺滑不误触、0 应用报错；提交 `5283a84` 已推送并部署 Pages `d28c8a0a`，线上 `/`、`css`、`js` SHA256 逐字节一致。

## 2026-11-25 01:11 · 批次 47：根治闪光抽搐卡顿与不同步 + 手机收起副标题 + WebP 复制适配与 `Ctrl+C` 防劫持（版本 `20261125-04`）
- 完成了什么：定位并根治 4 组「框 + 气泡」闪光抽搐、卡顿与不同步的底层原因（旧动画在逐帧重绘 `box-shadow` 模糊并混用不可插值的渐变/角度与实色、父级分割条 `scale(1.018)` 叠加缩放子气泡、`.hidden` 唤醒同帧强启动画及遗留底座入场动画抢占），改为预渲染的 `::after` 独立 GPU 合成层 `opacity` 脉冲（`@keyframes hudGlowPulse` + `splitterBeamSweep` `translate3d`）并经 `requestAnimationFrame` 同帧触发；手机端（`<=679px`）点击「收起」在 `.spotlight-section.is-collapsed` 下隐藏副标题并清零头部底距；WebP 模式下支持 `ClipboardItem.supports("image/webp")` 时复制 WebP、否则自动切换为「复制图片」并写无损 PNG（附带 tooltip 说明浏览器剪贴板限制），且复制完成后恢复当前格式文案；修复全局 `keydown` 未检查 `ctrlKey`/`metaKey`/`altKey` 导致 `Ctrl+C` 复制文本被误写剪贴板（并额外保护选中文字及 `isContentEditable`）；版本升至 `20261125-04`。
- 关键文件/组件：`public/css/style.css`、`public/js/app.js`、`public/index.html`、`scripts/lang_hint.test.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：8 组单测 **329 passed, 0 failed**，桌面（`1440x900`）与手机（`390x844`）无头浏览器全项验证通过；提交 `266df62` 已推送并部署 Pages `cad0396c`，线上 `/`、`css`、`js` SHA256 逐字节一致。

## 2026-11-25 00:52 · 批次 46：手机荣誉墙顶栏收口 + 学院鼠标拖拽 + 前两次同步闪光 + 深蓝按钮润色与 11.25 日志（版本 `20261125-03`）
- 完成了什么：删除荣誉墙「自动轮播 · 可左右划动」胶囊（含 HTML/CSS/5 语 dead key），通过 CSS Grid `display: contents` 让手机端「收起」按钮与标题并排于首行，并为 `#toggle-spotlight-btn`（`.spotlight-collapse-btn`）全端增加胶囊边框、冰蓝渐变与随折叠旋转的折角箭头图标；为 `#school-pills` 增加桌面鼠标按住左键横向拖拽滚动（含 `>5px` 拖拽后防误触 `click` 拦截与 `grab`/`grabbing` 光标）；将详情页 3 步引导触发上限由前 3 次改为前 2 次（`state.inspectorGuideRuns >= 2`），去掉语言/作者/分组/分割条气泡的 `0.06s`/`0.12s` 延迟及 `transform` 冲突并匹配分割条 26% 峰值节拍，实现每组框与气泡完全零误差同步闪烁；在不改变深蓝填充视觉体系的前提下润色 `.cta-btn`、`.creator-tab.active` 与 `.action-pill-primary`（柔和钴蓝渐变、细腻高光丝线与收敛描边）；新增 5 语 `2026-11-25` 更新日志并更新首页 `11.25` 徽标与 `?v=20261125-03`。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`scripts/changelog_pill.test.js`、`scripts/lang_hint.test.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：8 组单测 **328 passed, 0 failed**，`1440x900` 鼠标拖拽实测滚动且未误触、前 2 次后第 3 次不再触发、`390x844` 标题与收起同行；提交 `c34a429` 已推送并部署 Pages `00e9ecaf`，线上 `/`、`css`、`js` SHA256 逐字节一致。

## 2026-11-25 00:21 · 批次 45：更新日志内外蓝光 + 学院选中态精修 + 全端单行滚动（版本 `20261125-02`）
- 完成了什么：将主页更新日志胶囊与弹窗最新红字条目的闪光由琥珀黄改回 Schale 蓝光（`#0ea5e9`，关键帧仅保留 `opacity`/`transform` 以兼顾合成器性能）；重构 `.school-pill` / `.school-pill.active` 外观，去除廉价塑料立体高光与双层白底边框，改用清爽日间冰蓝玻璃底 + `mix-blend-mode: multiply` 无框融底徽章 + 蓝底计数丸 + `:focus-visible` 蓝框；将 `.school-pills-grid` 全局锁定 `flex-wrap: nowrap` 保持全设备单行，复用现有 `.h-scroll-wrap` 渐隐遮罩与 `‹`/`›` 按钮，并加入 `syncActiveSchoolPill()` 原位切换选中态以避免重建 DOM/重置滚动；版本升至 `20261125-02`。
- 关键文件/组件：`public/css/style.css`、`public/js/app.js`、`public/index.html`、`scripts/changelog_pill.test.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：8 组单测 **327 passed, 0 failed**，本地桌面（`1440x900`）与手机（`390x844`）无头浏览器目视实测通过；提交 `5004389` 已推送并部署 Pages `b878f0c5`，线上 `/`、`css`、`js` SHA256 逐字节一致。

## 2026-11-25 00:04 · 批次 44：更新日志「一致」统一改写为「完全一致」（版本 `20261125-01`）
- 完成了什么：将 `CHANGELOG_ENTRIES` 中 `2026-11-24`（「高度一致」→「完全一致」）与 `2026-11-23`（「一致」→「完全一致」）的 5 语文案同步收口，版本升至 `20261125-01`。
- 关键文件/组件：`public/js/app.js`、`public/index.html`、`scripts/changelog_pill.test.js`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：8 组单测 **325 passed, 0 failed**，提交 `dcac478` 已推送并部署 Pages `752b5952`，线上 `/`、`css`、`js` SHA256 逐字节一致。

## 2026-11-24 22:39 · 批次 43：V4.1 复核再剔除 42 张 + 11.24 日志改写 + 手机语言单闪与窄屏红框两行居中（版本 `20261124-11`）
- 完成了什么：基于 V4.1 官网补全精筛并经用户逐批确认清单，同步从镜像、本地 `按角色/`、`索引.csv`、`files.json`、R2 及 Edge Cache 剔除 `42` 张图片（`CFID_6` 40、`CFID_1` 1、`CFID_4` 1；总差分 `68,448 → 68,406`，`CFID_6: 61,475 → 61,435`，`CFID_1: 1,917 → 1,916`，`CFID_4: 894 → 893`），清理 D1 `sprite_likes` 1 条孤立点赞；重写 `2026-11-24` 5 语更新日志（本日累计剔除 `53` 张，表述改为「外观疑似和官方原图高度一致的」）；新增移动端（`<=767px`）语言胶囊及提示气泡首访单闪规则（`iteration-count: 1`），并用 `formatNonCommercialHtml()` + `.hero-nc-tail { white-space: nowrap }` 与居中排版解决窄屏红框断词问题（`严禁转售牟利` 整句换行居中）。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/data/catalog.json`、`shared/valid_sprites.js`、`README.md`、4 个测试脚本。
- 验证与线上情况：8 组单测 **325 passed, 0 failed**，`sync_r2 --check` / `update_catalog --check` / `gen_valid_sprites --check` / D1 全库 537 条路径均通过，浏览器实测 `1280x800` 与 `360x800`（两行居中、0 溢出）；镜像 `ef6665f72` 推送、Worker `c99b63ba` 与 Pages `301bc01c` 上线后 4 个核心文件 SHA256 逐字节一致，已删路径 API 返回 `400`、`ba-cdn` 返回 `404`。

## 2026-11-24 04:14 · 批次 42：荣誉墙内部重设计 + 品牌图标与统计胶囊 + 平板双栏布局与别名前缀清理（版本 `20261124-10`）
- 完成了什么：移除 `.named-tag` 与平台圆点，卡片顶部改用 B 站小电视/贴吧熊掌（放大对齐）/ 𝕏 官方图标，去掉全部折线角饰改为纯星芒与金色点阵装饰，新增 `.creator-stat-pill` 分段数据胶囊，修复手机金色卡别名对齐并将平板金色卡改为左右双栏布局；去掉别名中的 `Tieba:` 前缀并统一 `如墨` / `Maid yuuka / 近坊晨赌哭彤2f` / `Dame😢`；精简 `2026-11-24` 5 语更新日志，确认两处 `90%`（`61,475/68,448 = 89.81% → 90%`）。
- 关键文件/组件：`public/js/app.js`、`public/css/style.css`、`public/index.html`、`public/data/catalog.json`、`scripts/build_catalog.py`、`scripts/ui_sharp_panels.test.js`、`README.md`。
- 验证与线上情况：8 组单测 `323 passed, 0 failed`，`1440/1280/912/768/390` 多端 CDP 实测 `overflow <= 0`，Pages `9328073a` 上线后 SHA256 与本地一致，`ba-api` / `ba-cdn` 均 `200`（D1 总导出 `318,546`）。

## 2026-11-24 03:27 · 批次 41：绿卡标题对齐 + 荣誉墙/日志 𝕏 标识统一 + 11.24 日志精修与上线核验（版本 `20261124-07`）
- 完成了什么：将 `.creator-news-head` 左缘与气泡对齐（`5px` / `4px`）并收紧桌面行距为 `3px`；通过 `platformLabelHtml()` 将荣誉墙（角标 `plat-x` 与外链按钮 `creator-home-link`）及 Credits 弹窗的 `X` 统一替换为官方双杠 `𝕏` SVG，`renderChangelogModal()` 同步走 `formatXBrandHtml`；更新 `2026-11-24` 5 语更新日志（红字标明补充剔除 `11` 张 / 两轮合计 `222` 张，总数 `68,448`）；放弃分组重命名并恢复 `catalog.json` 原状。
- 关键文件/组件：`public/css/style.css`、`public/js/app.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证与线上情况：8 组单测 `322 passed, 0 failed`，Pages `a02fbeaf` 发布完成，SHA256 全量一致；R2（`68,448` 对象 / `1.06 GB`）、Worker（24h `31,345` 请求 `0` 错误）、D1（`86 KB`，下载计数 `316,646`）数据与免费额度余量充足。

## 2026-11-24 02:42 · 批次 40：补漏剔除 11 张图片 + MomoTalk 绿色互动卡重设计 + 遥测红灯与错频闪烁修复（版本 `20261124-06`）
- 完成了什么：基于平移对齐复核再剔除 11 张 `CFID_6` 疑似官方图（总数 `68,459 → 68,448`，`CFID_6: 61,486 → 61,475`）并同步清理 R2 / Edge Cache / 镜像；新增 `2026-11-24` 5 语更新日志；重构 `creator-news-banner` 为 MomoTalk 作者探头头像+白底气泡互动卡（去掉「（推特）」与「与差分更新」，替换两处 `X` 为官方双杠 SVG，修复桌面等高/平板限宽与气泡 `fit-content`、手机隐藏 `@RMorXS`）；将 `NO-D1` 与 `500+` `fnc` 状态修正为红色并拆分 4 颗灯红/黄告警的独立闪烁节奏。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`public/data/catalog.json`、`shared/valid_sprites.js`、4 个测试脚本。
- 验证结果：8 组单测 **320 passed, 0 failed** + 68,666 全量白名单校验 + `sync_r2 --check` pending=0；Worker `a7e5bf70` 与 Pages `3e022497` 上线，SHA256 一致，已删路径 API 返回 `400`、`ba-cdn` 返回 `404`。
- 线上改动：镜像提交 `28d919bbd` 推送、R2 删 11 对象并 purge Edge Cache；主仓提交 `988b56e` 推送、Worker `a7e5bf70` 与 Pages `3e022497` 部署并 purge 自定义域首页/`catalog.json` 缓存。

---

## 2026-11-24 00:05 · 批次 39：累计导出浮层精修与窄屏手机作者名单排版优化（版本 `20261123-16`）
- 完成了什么：将 `#downloads-popover` 精简为 `206px` 宽度的紧凑翡翠 HUD 浮层（去掉与顶角冲突的 `::before` 粗绿条，改成内嵌读数框+左绿竖线、`17px` 细边关闭钮及匹配移动端底色）；修复 `.credits-modal-card .modal-table td` 桌面样式反覆盖移动端 `padding` 和 `border-bottom` 的问题，并在 `<=520px` 窄屏让外链左对齐成行，消除链接底部的半截横线与右飘错位，版本升至 `20261123-16`。
- 关键文件/组件：`public/css/style.css`、`public/index.html`、`public/js/app.js`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **317 passed, 0 failed**；Pages `a0cbd250` 上线，`/`、`css`、`js` SHA256 与本地一致，`previews_left=0`。
- 线上改动：提交 `febcc78` 推送并发布至 Pages `a0cbd250`（并 purge `ba.somethingnicehere.com/` 缓存）。

---

## 2026-11-23 23:41 · 批次 38：顶部介绍细化为「基本上不含外观完全一致的官方原版素材」（版本 `20261123-15`）
- 完成了什么：将 `public/js/app.js` 5 语 `heroDesc` 与 `public/index.html` 中「基本上不含官方原版素材」改写为「基本上不含外观完全一致的官方原版素材」（英：`essentially no raw official assets identical in appearance`、日：`見た目が完全に一致するゲーム公式の原版素材は基本的に含まず`、韩：`외형이 완전히 일치하는 공식 원본 리소스는 기본적으로 포함하지 않으며`、繁：`基本上不含外觀完全一致的官方原版素材`），版本升至 `20261123-15`。
- 关键文件/组件：`public/js/app.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **317 passed, 0 failed**；Pages `ca7a294c` 上线，`/`、`css`、`js` SHA256 与本地一致，`previews_left=0`。
- 线上改动：提交 `961c5bb` 推送并发布至 Pages `ca7a294c`（并 purge `ba.somethingnicehere.com/` 缓存）。

---

## 2026-11-23 22:02 · 批次 37：顶部介绍补充「基本上不含」官方原版素材（版本 `20261123-14`）
- 完成了什么：将 `public/js/app.js` 5 语 `heroDesc` 与 `public/index.html` 中「不含官方原版素材」同步调整为「基本上不含官方原版素材」（英：`essentially no raw official assets`、日：`基本的に含まず`、韩：`기본적으로 포함하지 않으며`、繁：`基本上不含官方原版素材`），保持未实装部分不变，版本升至 `20261123-14`。
- 关键文件/组件：`public/js/app.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **317 passed, 0 failed**；Pages `1769edb7` 上线，`/`、`css`、`js` SHA256 与本地一致，`previews_left=0`。
- 线上改动：提交 `8780423` 推送并发布至 Pages `1769edb7`（并 purge `ba.somethingnicehere.com/` 缓存）。

---

## 2026-11-23 21:58 · 批次 36：剔除 211 张疑似官方外观图片（稀疏序号方案）与文案收口（版本 `20261123-13`）
- 完成了什么：按用户确认清单精确剔除 211 张 `CFID_6` 图片（涉及 61 个目录），采用稀疏 `skip` 索引保持其余文件名/CDN/D1 键稳定（`68,670 → 68,459`，`CFID_6: 61,697 → 61,486`）；同步去除顶部 `.hero-fan-note` 绿光改回正常色、去掉顶部描述与关于弹窗第 3 节第 2 段两处括号（5 语同步），并在 `2026-11-23` 更新日志首条新增 5 语红色条目说明剔除 211 张图片。
- 关键文件/组件：`scripts/update_catalog.py`、`scripts/gen_valid_sprites.py`、`shared/valid_sprites.js`、`public/data/catalog.json`、`public/js/app.js`、`public/css/style.css`、`public/index.html`、4 个测试脚本。
- 验证结果：8 组单测 **316 passed, 0 failed** + 68,677 白名单全量校验 + `sync_r2 --check` pending=0；Pages/Worker 上线，SHA256 一致，已删路径 API 返回 `400`、`ba-cdn` 返回 `404`。
- 线上改动：镜像提交 `9244b2dd6` 推送；R2 删除 211 对象 + Edge Cache purge；D1 `sprite_likes` 删除 5 条已删图片记录；主仓 `c89c407` 推送，Worker `13332c47` 与 Pages `a473df72` 部署上线。

---

## 2026-11-23 18:38 · 批次 35：误混入图片表述调整为「和官方的外观一致的」（版本 `20261123-12`）
- 完成了什么：按用户反馈在 `public/js/app.js` 5 语 `heroDesc`、`public/index.html` 与关于弹窗第 3 节第 2 段 4 套语言模板中，将可能误混入图片的表述由「个别官方图片」改写为「个别和官方的外观一致的图片」（及英/日/韩/繁对应表述），版本升至 `20261123-12`。
- 关键文件/组件：`public/js/app.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **314 passed, 0 failed**；Pages `5a581bef` 上线，`/`、`css`、`js` SHA256 与本地一致，`previews_left=0`。
- 线上改动：提交 `886f060` 推送并发布至 Pages `5a581bef`（`uses_functions=False`）。

---

## 2026-11-23 18:21 · 批次 34：注意栏开头调整为「若将这些图片用于较正式的公开投稿」（版本 `20261123-11`）
- 完成了什么：仅调整 `public/js/app.js` 5 语及 `public/index.html` 中 `spotlightCreditNotice` 的开头定语为「若将这些图片用于较正式的公开投稿（……）」对应表达，保持括号内外其余文案不变，版本升至 `20261123-11`。
- 关键文件/组件：`public/js/app.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **314 passed, 0 failed**；Pages `cd7f6b26` 上线，`/`、`css`、`js` SHA256 与本地一致，`previews_left=0`。
- 线上改动：提交 `f930fd3` 推送并发布至 Pages `cd7f6b26`（`uses_functions=False`）。

---

## 2026-11-23 17:59 · 批次 33：恢复顶部浅绿微光来源句+正常色误混入官方图括号，并补充免责声明第 2 段（版本 `20261123-10`）
- 完成了什么：按用户要求恢复 `public/js/app.js` 5 语 `heroDesc`、`public/index.html`、`formatHeroDescWithNums()` 与 `public/css/style.css`（`.hero-fan-note`）的浅绿微光声明，紧跟正常颜色括号说明可能误混入个别官方图且绝无未实装数据；同步在关于弹窗第 3 节第 2 段 4 套语言模板加入可能误混入个别官方图的括号说明（不提未实装），版本升至 `20261123-10`。
- 关键文件/组件：`public/js/app.js`、`public/css/style.css`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **313 passed, 0 failed**；Pages `01cb53e5` 上线，`/`、`css`、`js` SHA256 与本地一致，`previews_left=0`。
- 线上改动：提交 `bc51b11` 推送并发布至 Pages `01cb53e5`（`uses_functions=False`）。

---

## 2026-11-23 17:34 · 批次 32：撤回顶部简介绿色来源澄清句（版本 `20261123-09`）
- 完成了什么：按用户要求从 `public/js/app.js` 5 语 `heroDesc`、`public/index.html` 回退文案、`formatHeroDescWithNums()` 与 `public/css/style.css`（`.hero-fan-note`）完整撤回此前新增的绿色来源澄清句；保留 `.hero-desc` 全宽排版与绿色横幅「图片」改字，版本升至 `20261123-09`。
- 关键文件/组件：`public/js/app.js`、`public/css/style.css`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **311 passed, 0 failed**；Pages `48f9c406` 上线，`/`、`css`、`js` SHA256 与本地一致，`previews_left=0`。
- 线上改动：提交 `f3223fd` 推送并发布至 Pages `48f9c406`（`uses_functions=False`）。

---

## 2026-11-23 16:57 · 批次 31：顶部来源澄清浅绿微光、简介铺满左栏排版及横幅改字「图片」（版本 `20261123-08`）
- 完成了什么：在 `public/js/app.js` 5 语 `heroDesc` 与 `public/index.html` 加入全库来源澄清句并由 `.hero-fan-note` 呈现为浅绿微光正文；移除 `public/css/style.css` 中 `.hero-desc` 的 `max-width: 66ch` 消除早折行；将 5 语 `creatorNewsDesc` 的「差分」改为「图片」，版本升至 `20261123-08`。
- 关键文件/组件：`public/js/app.js`、`public/css/style.css`、`public/index.html`、`scripts/creator_x_banner.test.js`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **312 passed, 0 failed**；Pages `884bc773` 上线，`/`、`css`、`js`、`catalog.json` SHA256 与本地一致，`ba-api`/`ba-cdn` 正常，`previews_left=0`。
- 线上改动：提交 `e3a31de` 推送并发布至 Pages `884bc773`（`uses_functions=False`）。

---

## 2026-11-23 02:50 · 批次 30：重绘金色 VIP 卡片右上角花纹几何与渐隐遮罩（版本 `20261123-06`）
- 完成了什么：移除 `public/js/app.js` 内 `.creator-vip-filigree` 原本横切双弧的斜线并改绘贴合卡片 `12px` 圆角的双层同心细线与三枚四角星芒，在 `public/css/style.css` 贴角定位并添加径向渐隐 `mask-image`，版本升至 `20261123-06`。
- 关键文件/组件：`public/js/app.js`、`public/css/style.css`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **310 passed, 0 failed**；Pages `e06cbacb` 上线，`/`、`css`、`js`、`catalog.json` SHA256 与本地一致，`previews_left=0`。
- 线上改动：提交 `a206422` 推送并发布至 Pages `e06cbacb`（`uses_functions=False`）。

---

## 2026-11-23 02:45 · 批次 29：注意栏 5 语开头改写为「若将这些图片用于公开投稿（……）」（版本 `20261123-05`）
- 完成了什么：按讨论定稿保留括号内外既有文案，仅将 `public/js/app.js` 5 语及 `public/index.html` 的 `spotlightCreditNotice` 开头统一调整为「若将这些图片用于公开投稿（……）」对应表达，版本升至 `20261123-05`。
- 关键文件/组件：`public/js/app.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **310 passed, 0 failed**；Pages `649bc59a` 上线，`/`、`css`、`js`、`catalog.json` SHA256 与本地一致，`previews_left=0`。
- 线上改动：提交 `a6068f9` 推送并发布至 Pages `649bc59a`（`uses_functions=False`）。

---

## 2026-11-23 01:34 · 批次 28：Cloudflare 免费版 R2/CDN 边缘防刷最优加固（WAF v9 + Cache Rules v4）
- 完成了什么：合并 `ba-cdn` 既有 UA/Query/Method 防护后在 5/5 免费 WAF 槽位新增「严格 `CFID_0..4/6..11` + `/CharID_*.webp` 路径白名单」，直接在边缘 `403` 挡死随机 404 扫路径与 `CFID_5`；同时启用 `http_request_cache_settings` Cache Rule（`4133a496`），显式强制忽略查询参数、`200` 缓 1 年、`404` 缓 24 小时、`5xx` 不缓存。并在 [AGENTS.md](./AGENTS.md) §5.5 补充新增 `CFID_12+` 同步提示。
- 关键文件/组件：Cloudflare Zone `3a83eae357357e65132ff4dee1508211`（WAF `641ff120...` v9 / Cache Rules `651e82c0...` v4）、`AGENTS.md`、`AGENT-WORKLOG.md`。
- 验证结果：全套真实图床/预览域名/代理 UA/`ba-api` 放行均 `200`（`CF-Cache: HIT`）；随机路径/`/`/`CFID_5`/`CFID_999`/`.png`/`?query`/`POST`/目录穿越/坏 Referer/Python UA 全 `403`；合法前缀 `404` 复访即 `HIT`；`r2.dev` `401`。
- 线上改动：仅 Zone 规则集变更，前端静态产出仍为 `e2b0ca50`（`a465e91`）。

---

## 2026-11-23 01:13 · 批次 27：将全 5 语署名提示收紧至视频与连载二创投稿（排除日常发推/SNS）（版本 `20261123-04`）
- 完成了什么：按实机截图排查结果，修改 `public/js/app.js` 5 语与 `public/index.html` 的 `spotlightCreditNotice`，去掉 `SNS投稿`、`公開 게시물`、`memes`、`表情包二创` 等日常随手发帖措辞，明确仅针对「二创视频或连载作品」投稿署名；版本升至 `20261123-04`。
- 关键文件/组件：`public/js/app.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **310 passed, 0 failed**；Pages `e2b0ca50` 上线，`/`、`css`、`js`、`catalog.json` SHA256 与本地一致，`previews_left=0`。
- 线上改动：提交 `a465e91` 推送并发布至 Pages `e2b0ca50`（`uses_functions=False`）。

---

## 2026-11-23 00:50 · 批次 26：桌面端保守性能优化与上游非官方差分哈希全量核查（版本 `20261123-03`）
- 完成了什么：将常驻光晕改为纯 `opacity`/`translate3d` GPU 合成动画；启用 `.char-card`/`.thumb-viewport`/`.thumb-cell` 绘图包含；桌面端跳过 11 个隐藏克隆卡片并预构建搜索计数索引、复用 `Intl.Collator`、单帧批量读写滚动指示、防抖表情过滤及高刷屏粒子提前节流；拉取上游 `MoeTalk` 全树完成 68,670 差分与 11,059 官方+218 废案 Blob SHA-1 零重合校验。
- 关键文件/组件：`public/css/style.css`、`public/js/app.js`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **310 passed, 0 failed**；Pages `a48a2060` 上线且 SHA256 与本地一致，`ba-api`（`276,088`）与 `ba-cdn` 均 200，`previews_left=0`。
- 线上改动：提交 `019d499` 推送并发布至 Pages `a48a2060`（`uses_functions=False`）。

---

## 2026-11-23 00:27 · 批次 25：将页面防线全部“R2”文案替换为红色 ???（版本 `20261123-02`）
- 完成了什么：把 6 阶防线 `Cloudflare ???` 节点名、停用层与外链兜底 5 语说明及 `cdnLockedBanner` 中的 `"R2"` 统一替换为 `???`（`formatCdnRedactedHtml` + `.cdn-redacted-q` 红色高亮），并移除前端写死的 `.r2.dev` 地址。
- 关键文件/组件：`public/js/app.js`、`public/css/style.css`、`public/index.html`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **307 passed, 0 failed**；Pages `2fc9d317` 上线，`/`、`css`、`js`、`catalog.json` SHA256 一致，线上已无可见 `R2` 及 `.r2.dev` 字符串。
- 线上改动：提交 `7d3eece` 推送并发布至 Pages `2fc9d317`（`uses_functions=False`）。

---

## 2026-11-23 00:08 · 批次 24：追加 11.23 简略更新日志并完成全站与 D1 数据巡检（版本 `20261123-01`）
- 完成了什么：在 `CHANGELOG_ENTRIES` 顶部补充 5 语 `2026-11-23` 简略条目并同步胶囊日期 `11.23` 与静态版本号 `20261123-01`；完成静态目录、D1 数据库、Pages 响应头、API 与 5 条 CDN 全量巡检。
- 关键文件/组件：`public/js/app.js`、`public/index.html`、`scripts/changelog_pill.test.js`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：8 组单测 **305 passed, 0 failed**；`catalog.json`（68,670）与白名单完全吻合；D1 累计下载 `275,621`、点赞 516 行 / 640 赞零异常；7 项线上资产 SHA256 一致、5 条 CDN 均 200、`ba-api` 正常。
- 线上改动：提交 `ee47e2b` 推送并发布至 Pages `539f1b0b`（`uses_functions=False`）。

---

## 2026-11-23 00:00 · 批次 23：桌面并排公告与 X 卡重排、官方版权免责与 5 语非商用文案精修（版本 `20261122-09`）
- 完成了什么：精简 5 语 `heroNonCommercial` 去重并补强 `jp`/`kr` 措辞；移除 `✦` 分隔符，扩充 5 语二创署名示例；补全 4 语弹窗第 3 节官方版权免责声明；新增 `formatHeroTitle()` 低调蓝色 `.hero-unofficial`；桌面端 `.notices-dock-row`（Notice 左 + X 绿卡右并排）、X 卡双行重排与 `NEW` 单色柔和绿光脉冲，手机端保持原排。
- 关键文件/组件：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`scripts/ui_sharp_panels.test.js`。
- 验证结果：`node --check public/js/app.js` 与 8 组单测 **305 passed, 0 failed**；Pages 生产 `9f02c457` 上线且预览 `50dedbb2` 已清（`previews_left=0`，`/`, `css`, `js`, `catalog.json` SHA256 100% 一致，`ba-api` `/downloads` `275,616` / `/likes` / `/geo` 与 `ba-cdn` 均 200）。
- 线上改动：代码提交 `b735a33` 推送并发布至 `9f02c457`（`uses_functions=False`）。

---

## 2026-11-22 11:29 · 批次 22：将切线提示改放到 6 阶图床路线浮层并还原 4 灯浮层（版本 `20261122-05`）

- 动作：按纠正还原 `#net-status-popover` 为原 `200px` 精简样式；改在 `#cdn-modal`（`.cdn-route-card`）底部加入全宽直角 HUD 提示条 `.cdn-route-footer-tip`（5 语 `cdnRouteManualTip`）并做桌面双栏通底与手机端 `≤679px` 紧凑对齐。
- 涉及：`public/{index.html,css/style.css,js/app.js}`、`scripts/ui_sharp_panels.test.js`、`AGENTS.md`；提交 `355c27d`。
- 验证：8 套脚本 300/300 全绿；预发 `5c0b6c43`（已删 404）→ 生产 `89893940`，4 核心文件 SHA256 一致，API/CDN 正常。

## 2026-11-22 11:22 · 批次 21：系统链路浮层新增手动切线提示与直达按钮（版本 `20261122-04`）

- 动作：在 `#net-status-popover` 新增左竖线 HUD 提示 `.net-pop-tip`（5 语 `telemetryRouteHint`）及「切换线路」按钮 `#telemetry-switch-route-btn`（点击收起浮层并打开 `#cdn-modal`）；桌面宽调整为 `236px`、手机 `@media (max-width: 679px)` 自适应 `min(250px, calc(100vw - 20px))` + 触控按钮与换行兜底。
- 涉及：`public/{index.html,css/style.css,js/app.js}`、`scripts/ui_sharp_panels.test.js`、`AGENTS.md`；提交 `8c60f8c`。
- 验证：8 套脚本 300/300 全绿；预发 `94316f15`（已删 404）→ 生产 `e98a8ce3`，4 核心文件 SHA256 与本地一致，API/CDN 正常。

## 2026-11-22 10:34 · 批次 20：Cloudflare 账号最小攻击面收口（清理 3 个无关 Worker 与 71 个带洞旧部署）

- 动作：备份全量 Cloudflare 账号配置至 `.cache/cf-account-backup/20261122_103130/` 后，解绑 `somethingnicehere.com`/`www`、清空主站 Redirect 并删除 `something-nice-here`（连带移除 5 个 Durable Objects 入口）、`omnicivitas`、`puchiworkshop`；批量删除全部 71 个早期 `uses_functions=true` Pages 部署（仅保留纯静态 `1ee1f3bd` 与 `4ef420b1`）；zone 开启 `always_use_https=on`、`min_tls_version=1.2`。
- 验证：蔚蓝档案归档站首页/trace/`ba-api`（D1 257,513）/四接口/`ba-cdn` 全数 `200`；边缘强制 HTTPS `301`、WAF `403` 正常；4 个 `workers.dev`、旧 `pages.dev` 哈希及主站已全部 `404`/`403`。

## 2026-11-22 03:04 · 批次 19：全站安全复核加固 + 清理残留旧预览 + 11.22 更新日志（版本 `20261122-03`）

- 动作：清理历史残留预览 `695606cd`（`verify-20261122c`，旧 Functions 已 404）；`cors.js` 收紧生产/预览 Origin 与 Referer 仅允许 `https:`；`index.js` 对 `http://ba-api` 返回 308 升 HTTPS；`geo.js` 补 Origin 403、`likes.js` 限流优先读 Cache、`download.js` 异常响应加 `no-store`、`readBoundedJson` 防超大包体；WAF 规则 5 升级至全方法校验并限单 HTTPS Origin（备份于 `.cache/zone-security-backup/*_waf_final_polished.json`）；前端新增 `2026-11-22` 安全防护更新日志（5 语言，11.22 fallback）。
- 涉及：`worker/src/{cors,index,likes,downloads,download,geo}.js`、`public/{index.html,js/app.js}`、`scripts/{changelog_pill,ui_sharp_panels,downloads_api,likes_api}.test.js`、`AGENTS.md`；提交 `ddc4667`。
- 验证：8 套脚本 298/298 全绿；预发 `35ea116f` 验后已删（404，全项目 0 预览残留）→ 生产 `1ee1f3bd`；31 项线上/SHA256/WAF/308/403/400/200 校验 0 失败。
- 部署：Worker `f1e3f2f6-b6b6-40eb-a1ba-763c35299b34`；Pages 生产 `1ee1f3bd`；回滚锚点：Pages `4ef420b1` / `c9effbbc`。

## 2026-11-22 02:49 · 批次 18（第二批加固）：API 迁至 WAF 保护的独立 Worker + Pages 纯静态化（版本 `20261122-02`）

- 动作：新建独立 Worker `kivotos-archive-api`（`worker/`，绑定自定义域 `ba-api.somethingnicehere.com`，关闭 `workers_dev`/`preview_urls`，挂载 D1 `STATS_DB`），启用 `caches.default` 缓存在 Edge 屏蔽 D1 读（实测 Zone Cache Rules 不在 Worker Custom Domain 前生效，已清空实验规则）；在 zone `somethingnicehere.com` 新增 WAF 规则 4–5（总 5/5 满配，拦截脚本/空 UA、伪造 Referer、未知路径、非法方法及无/跨域 Origin 的 POST，备份于 `.cache/zone-security-backup/*_waf_batch2_final.json`）；前端改走 `API_BASE`、`text/plain` 零预检 POST、`cache:"default"` 与 500ms 点赞防抖；彻底移除 `functions/` 使 Pages 纯静态。
- 涉及：`worker/{wrangler.toml,src/*.js}`、删除 `functions/`、`public/js/app.js`、`public/index.html`、`scripts/*_api.test.js`、`scripts/ui_sharp_panels.test.js`、docs；代码提交 `6c14deb`。
- 验证：8 套脚本 292/292 全绿、`gen_valid_sprites.py --check` 通过、Worker `--dry-run` 通过、`dev_server.py` 冒烟通过；预发 `2e7c3b72`（已删除 404）→ 生产 Pages `4ef420b1`（`uses_functions=false`、SHA256 逐字节一致、`/api/downloads` 回退 HTML）；`ba-api` 15 项线上功能与 WAF 403/400/200/204 校验 0 失败、`workers.dev` 404。
- 部署：Worker `63fa8e10-f6d1-41d0-861e-0d4261fb4aa9`；Pages 生产 `4ef420b1`；回滚锚点：Pages `c9effbbc`（含旧 Functions，版本 `20261122-01`）。

## 2026-11-22 02:22 · 批次 17（第一批加固）：路径白名单 / query 校验 / `/cdn-cgi/trace` / 批量 ZIP 保护（版本 `20261122-01`）

- 动作：生成 `shared/valid_sprites.js`（357 组 / 68,670 路径，按 `CFID_x/folder` 建表并挂接 `update_catalog.py`）接入 `likes.js`/`download.js`；四接口加严格 query 白名单与 `downloads.js`/`likes.js` 惰性建表；前端优先 `/cdn-cgi/trace`、加 429 防误杀、`buildZipBlob`/`downloadBasketDirect` 并发 4 + 大包 22ms 派发节奏控制；`ba-cdn` 限速调至 600 req/10s。
- 涉及：`shared/valid_sprites.js`、`scripts/gen_valid_sprites.py`、`scripts/update_catalog.py`、`scripts/likes_api.test.js`、`scripts/*_api.test.js`、`scripts/ui_sharp_panels.test.js`、`functions/api/*.js`、`public/js/app.js`、`public/index.html`；代码提交 `d86e922`。
- 验证：8 套脚本 280/280 全绿、`gen_valid_sprites.py --check` 通过、预发 `ed075b17` 21 项全绿（已删除）、生产 `c9effbbc` 4 核心文件 SHA256 一致、所有接口/D1/图床复核正常。
- 部署：生产 `c9effbbc-5e51-4e7e-8be5-4650eabb188e`。
- 回滚锚点：`d22152b6`（版本 `20261121-28`）；限速规则备份于 `.cache/zone-security-backup/*_rate_before.json`。

## 2026-11-22 01:38 · 批次 16：API / WAF / 旧预览安全加固（版本 28）

- 动作：`/api/download` 加 GET-only、跨站拒绝、600/min/IP 限流、8s 超时、文件名限长、移除 r2.dev；downloads/likes POST 加跨站拒绝、nosniff、通用 500；WAF 防盗链改精确/`ends_with`；`_headers` 加 HSTS/XFO/Permissions-Policy；删除 11 个旧 preview 部署/别名。
- 涉及：`functions/api/download.js`、`likes.js`、`downloads.js`、`public/_headers`、`scripts/downloads_api.test.js`、新增 `scripts/download_proxy_api.test.js`；提交 `7d1bb9d`。
- 验证：download proxy 18/18、downloads 17/17、UI 97、四灯 20、其余 40/35/11；线上伪装 Referer 403、正常 Referer 200、空 Referer 仍 200；旧别名 404。
- 部署：预发 `695606cd` → 生产 `d22152b6`；静态版本 28 不变。
- 回滚锚点：`b3be5803-acc0-410f-af9c-6e4daab9bd03`（版本 28 旧 Functions）。

## 2026-11-22 01:18 · 批次 15：清理“额度 / 无限下载”文案（版本 28）

- 动作：删除 5 语言中的免费读取额度、Class B、10M/1,000 万、No limits/无限额/永不受限等表述；R2 停用说明改中性；更新日志去掉“节省 D1 额度/quota”；页头英文改 Non-commercial；README 同步。
- 涉及：`public/js/app.js`、`public/index.html`（版本号 + 英文 fallback）、`scripts/ui_sharp_panels.test.js`、`README.md`；提交 `1647c81`。
- 验证：UI 97/97、其它测试 20/16/40/35/11 全绿；线上 JS 无敏感词、核心文件 SHA256 一致；API/图床/WAF 正常。
- 部署：预发 `99ca1c38` → 生产 `b3be5803`；版本 28。
- 回滚锚点：`36698ca4-b1a3-41f4-9816-ad913c0644f8`（版本 27）。

## 2026-11-22 00:34 · 批次 14：底部间距 / 四灯逻辑 / R2 不可用状态（版本 27）

- 动作：footer 贴紧（page-shell 底部 76/86→24px，footer margin 24→16px）；NET 阈值 800/2500→250/800ms；CDN 新增链级硬失败（整链不可用/离线红灯，故障降级仍黄灯）；R2 控制台改现成“不可用”状态（LED 熄灭、徽章“不可用”），不再探测 r2.dev。
- 涉及：`public/js/app.js`、`public/css/style.css`、`public/index.html`（版本号）、`scripts/ui_sharp_panels.test.js`、`scripts/telemetry_lights.test.js`；提交 `9d63cce`。
- 验证：UI 96/96、四灯 20/20、downloads 16、横幅 40、日志 35、气泡 11 全绿；预发 `45f53c94` → 生产 `36698ca4`；线上核心文件 SHA256 一致、API/图床/WAF 复核正常。
- 回滚锚点：`36b948e4-ddb9-4743-8479-d85ef37293c8`（版本 25；版本 26 未上线）。

## 2026-11-21 20:45 · 批次 13：r2.dev 退出自动降级 + downloads POST 加固（版本 25）

- 动作：`AUTO_FALLBACK_TIERS` 从自动链路移除 r2.dev（控制台 6 行展示不变、r2 行不可选）；downloads POST 加同源 Origin 校验 + 边缘限流 60/min/IP + delta 校验。
- 涉及：`public/js/app.js`、`functions/api/downloads.js`、`public/index.html`（版本号）、新增 `scripts/downloads_api.test.js`、`scripts/ui_sharp_panels.test.js`；提交 `c702cd7`。
- 验证：新增测试 16/16；其它测试 91/40/35/11/18 全绿；预发 `585d08f3` → 生产 `36b948e4`；线上文件 SHA256 一致、API 行为符合预期。
- 回滚锚点：`a5aba611-4d97-4858-a0b0-aad8c858d0e6`（版本 24）。

## 2026-11-21 20:35 · 批次 12：Cloudflare 防刷加固（无代码变更）

- 动作：WAF 新增"图片带 query string 一律 Block"；限速 1000 → 200 req/10s per IP；关闭 r2.dev 公共访问；预算提醒因无 API 需手动建。
- 验证：正常图片 200（页面/预览/X/微信 UA/空 Referer）、第三方 Referer 403、空 UA 403、query 403、r2.dev 401、pages.dev/API 200；前端降级逻辑复核无需改。
- 备份：`.cache/zone-security-backup/20261121_203132_*.json`；回滚可 PUT 回原 ruleset、重新启用 r2.dev。
- 待办：Dashboard → Billing → Billable Usage → Budget alerts 创建 $1 提醒。
- 无代码提交、无部署。

## 2026-11-21 19:44 · 批次 11c：去掉角色面板右上角装饰（版本 24）

- 动作：`.inspector-pane.hud-frame::after` 设为 `display: none`，移除角色信息面板右上角 HUD 直角装饰。
- 涉及：`public/css/style.css`、`public/index.html`（版本号）、`scripts/ui_sharp_panels.test.js`；提交 `51883bb`。
- 验证：五个测试脚本全绿（86/35/40/11/18）；CSS 完整性；线上三文件 SHA256 一致；接口 200。
- 回滚锚点：`867ba3ec-c513-47a1-95a3-efe47e4e2ba2`（版本 23）。

## 2026-11-21 19:39 · 批次 11b：气泡动效复原（版本 23）

- 动作：按反馈撤销批次 11 的气泡性能优化（恢复原 box-shadow 脉冲闪烁与容器闪烁）；其余 toast / 保存浮层 / 礼花优化保留。
- 涉及：`public/css/style.css`、`public/index.html`（版本号）、`scripts/ui_sharp_panels.test.js`；提交 `e620a91`。
- 验证：五个测试脚本全绿（85/35/40/11/18）；CSS 完整性；线上三文件 SHA256 一致；接口 200。
- 回滚锚点：`8d895d04-21aa-4161-8c21-32ad5d0266c5`（版本 22）。

## 2026-11-21 19:37 · 批次 11：手机 toast / 保存浮层 / 动效性能（版本 22）

- 动作：手机保存提示紧凑化；内置浏览器保存浮层去角标装饰并重排警告区；气泡闪烁改 opacity、礼花手机降粒子 + 45fps。
- 涉及：`public/css/style.css`、`public/js/app.js`、`public/index.html`（版本号）、`scripts/ui_sharp_panels.test.js`；提交 `426fc09`。
- 验证：五个测试脚本全绿（87/35/40/11/18）；CSS 完整性；线上四文件 SHA256 逐字节一致；接口 200 / OPTIONS 204。
- 回滚锚点：`2a82c982-c8f1-49bf-bbe2-7788a744a35c`（版本 21）。

## 2026-11-21 19:26 · 批次 10：UI 精修 + 内置浏览器助手 + 日语回退（版本 21）

- 动作：完整本地验证后预发 `83c4f3b9` → 生产 `2a82c982`，版本 21 上线。
- 涉及：`public/index.html`、`public/css/style.css`、`public/js/app.js`、`functions/api/geo.js`、`scripts/*.test.js`、`scripts/dev_server.py`；提交 `a8e2838`。
- 验证：五个测试脚本全绿（78/35/40/11/18）；CSS 完整性；线上四文件 SHA256 逐字节一致；geo.js 单元验证回退 jp；接口 200 / OPTIONS 204 / 缓存头正常。
- 回滚锚点：`18868975-0fd6-469d-8038-c85f62201be8`（版本 08）。

## 2026-11-21 11:30 · 批次 9：创作者 X 链接 + 公告横幅上线

- 动作：直接生产部署（首次因网络抖动失败，确认无半成品后重试成功），版本 08 上线。
- 涉及：部署 `public/`（commit `f79e2ed` 内容）；无新代码改动。
- 验证：线上版本 08；四个核心文件 SHA256 与本地一致；横幅/X 链接/5 语/动态 90%/响应式样式齐全；接口正常；`_headers` 正常。
- 回滚锚点：`0e8c1dc6-e20f-4890-8fae-5e856251a3f0`（版本 06）。

## 2026-11-21 11:28 · 批次 8：创作者 X 链接 + 公告横幅（已推送，未部署）

- 动作：为 CFID_6 增加 X 主页链接（卡片/声明面板自动渲染）；荣誉墙上方新增居中直角 HUD 绿色公告框（5 语、动态 {pct}% 差分占比、响应式）；同步 build_catalog/README；新增测试。
- 涉及：`public/data/catalog.json`、`public/index.html`、`public/js/app.js`、`public/css/style.css`、`scripts/build_catalog.py`、`README.md`、`scripts/creator_x_banner.test.js`。
- 验证：40/40 + 回归全绿；远端 7 文件与 git blob 逐字节一致；线上仍未部署（版本 06）。
- 回滚/上线：如上线出问题回滚锚点 `0e8c1dc6-e20f-4890-8fae-5e856251a3f0`；上线前需升版本 08 已在本地完成。

## 2026-11-21 02:46 · 批次 7：手机端语言气泡 6 秒淡出

- 动作：首访语言气泡在手机/紧凑移动视口下 6 秒自动淡出；桌面保持原行为（用户交互前一直显示）。
- 涉及：`public/js/app.js`（纯函数 `langHintAutoHideMs` + `triggerLangAttention` 排期）、`public/index.html`（版本 06）、新增 `scripts/lang_hint.test.js`、`scripts/changelog_pill.test.js`（版本断言改为通用匹配）。
- 验证：lang_hint 11/11、changelog 34/34、telemetry 18/18；预发 `bfe5ab58` → 生产 `0e8c1dc6`；线上文件 SHA256 一致、接口正常。
- 回滚锚点：`a8357e9d-4883-4dc9-8501-69dffbf1d8cd`（版本 05）。

## 2026-11-21 02:31 · 批次 6：胶囊提醒视觉修订

- 动作：按反馈把黄光从“左半边柔光”改成**整颗胶囊双闪**（更硬更快）、移除胶囊本体变黄、左侧圆点改 7px 琥珀色并 0.26s 快闪。
- 涉及：`public/css/style.css`、`public/index.html`（版本 05）、`scripts/changelog_pill.test.js`。
- 验证：`changelog_pill.test.js` 34/34、灯光回归 18/18；预发 `e4612ff8` → 生产 `a8357e9d`；线上文件 SHA256 一致、CSS 标记齐全、接口正常。
- 回滚锚点：`936ac52a-3b23-41c5-8b94-309d138110d7`（版本 04）。

## 2026-11-21 02:24 · 批次 5：更新日志胶囊（日期自动 / 红字差分 / 黄光提醒）

- 动作：胶囊日期改为自动取最新 changelog 日期；新增“红字条目”约定与红色行样式；最新条目含红字时胶囊双闪黄光 + 琥珀点快闪，无红字自动复位；新增回归测试；测试→预发→生产部署。
- 涉及：`public/js/app.js`、`public/css/style.css`、`public/index.html`、`scripts/changelog_pill.test.js`、`AGENTS.md`、本文件。
- 验证：`changelog_pill.test.js` 31/31、`telemetry_lights.test.js` 18/18；预发 `9727f27c` 通过；生产 `936ac52a` 验收通过（版本 04、文件 SHA256 一致、四接口正常、胶囊/红字/动效标记齐全）。
- 回滚锚点：`8271ad77-7a32-430b-bddf-6b23df867dbf`（上一生产部署）。
- 注意：动效纯 CSS（仅 opacity/transform，单次两闪，不循环；点闪烁仅小元素），`prefers-reduced-motion` 自动关闭；后续日志若无新增图红字，胶囊自动恢复普通样式。

## 2026-11-21 02:06 · 批次 4：正式部署（预发 → 生产 → 验收）

- 动作：先 preview 预发部署（`cf025722`）验证流程，再连续两次生产部署（`6ad1b15d` → `8271ad77`，第二次修正 index.html 静态 fallback 数字）；全面线上验收。
- 涉及：`public/index.html`（fallback 文案 68,073→68,670）；`AGENTS.md`、本文件记录部署结果。
- 验证：线上版本 03；四个核心文件 SHA256 与本地一致；catalog 68,670/357；4 接口正常；6 层图床全 200；`_headers` 生效；D1 正常。
- 回滚锚点：`27242bf3-53fd-4a16-a03a-fb779dbdedf5`（上一生产部署，仍可在 Pages API 回滚）。
- 注意：预发部署 `cf025722` 会留在 Pages 项目里（preview 环境，不影响生产）；Pages 无 Git 自动部署，push 不会触发上线。

## 2026-11-21 02:10 · 批次 3：四灯改造 + 新增 597 张差分（批次 4 已部署上线）

- 动作：修四颗遥测灯（全部真实信号、共享 1 次请求、60s 缓存）；同步上游新差分 Kei 321 + Seia 276；更新全站数字与版本号；本地 commit + push（主站与镜像仓库）。
- 涉及：`public/js/app.js`、`public/css/style.css`、`public/index.html`、`public/data/catalog.json`、`README.md`、`AGENTS.md`、本文件、`scripts/sync_r2.py`（修 import bug）、新增 `scripts/update_catalog.py`。
- 验证：灯逻辑回归测试 `node scripts/telemetry_lights.test.js`（18 断言）已入库；catalog 离线脚本先 0 diff 再应用；新差分 6 层链路抽样全部 200（ba-cdn / r2.dev / 自建镜像 ×2 / 上游 ×2）；R2 pending=0。
- 提交：主站与镜像仓库均已 push；**未部署**，线上仍是 `20261121-02`。
- 注意：`update_catalog.py` 只适用于「新增差分、无新角色」；出现新角色仍需联网跑 `build_catalog.py`。jsDelivr 镜像层对新文件有缓存滞后，属正常。

## 2026-11-21 02:05 · 批次 2：线上全面体检 + 工作记录机制 + 首次本地提交

- 动作：只读体检线上（页面/静态资源/接口/6 层图床/错误处理）；新增本文件；补充 AGENTS.md 的交接规则；首次本地提交。
- 涉及：新增 `AGENT-WORKLOG.md`；修改 `AGENTS.md`（§1/§8/§9/§10）。批次 1 的 `README.md`、`AGENTS.md`、`scripts/sync_r2.py` 一并进入本次提交。
- 验证：线上 9 个静态文件 SHA256 与本地完全一致；`/api/*` 4 个接口正常；6 层图床探针全部 200；Pages 部署列表无新增。
- 提交：本地 commit（未 push、未部署）；基线 `eee3c1c` 仍可回滚。
- 注意：本次没改 `public/`，线上不需要任何动作；`sync_r2.py` 仍未做过真实上传（待上传 0，属正常）。

## 2026-11-21 01:00 · 批次 1：接手巡检 + 文档/脚本修缮（当时未提交）

- 动作：通读项目并实测线上；建立 `AGENTS.md`；把 README 图床说明从 4 层更正为 6 层；新增 R2 增量同步脚本；修正一个由我误判的 jsDelivr 问题（结论：偶发 403，**不改** app.js）。
- 涉及：新增 `AGENTS.md`、`scripts/sync_r2.py`；修改 `README.md`。
- 验证：脚本 `py_compile` / 边界测试通过（默认只读、无 token 拒绝 apply、CFID_5 跳过）；`public/` 三个大文件哈希与备份一致；线上版本未变。
- 提交：当时未提交，随批次 2 一起首次提交。
- 注意：README 之前写「4-Tier」是历史遗留（实际代码 6 层），已被本批次更正。
