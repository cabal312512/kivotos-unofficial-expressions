/* Lazy-loaded archive changelog history and modal renderer. */

export const CHANGELOG_ENTRIES = [
  {
    date: "2026-12-09",
    title: {
      zh_cn: "美代与日鞠新增 893 张差分",
      zh_tw: "美代與陽葵新增 893 張差分",
      en: "893 New Miyo & Himari Sprites",
      jp: "ミヨ・ヒマリ新規差分 893 枚を追加",
      kr: "미요·히마리 신규 차분 893장 추가",
      id: "893 Ekspresi Baru Miyo & Himari",
    },
    items: {
      zh_cn: [
        { text: "新增朽神「美代」182 张与「日鞠」711 张全新二创差分，全库总数更新至 69,299。", red: true },
      ],
      zh_tw: [
        { text: "新增朽神「美代」182 張與「陽葵」711 張全新二創差分，全庫總數更新至 69,299。", red: true },
      ],
      en: [
        { text: "Added 182 new Miyo and 711 new Himari fan-crafted sprites (+893), bringing the archive total to 69,299.", red: true },
      ],
      jp: [
        { text: "ミヨ 182 枚・ヒマリ 711 枚の新規ファン制作差分（計 893 枚）を追加し、総数 69,299 枚に更新。", red: true },
      ],
      kr: [
        { text: "미요 182장·히마리 711장의 신규 2차 창작 차분(총 893장)을 추가하여 전체 69,299장으로 갱신.", red: true },
      ],
      id: [
        { text: "Menambahkan 182 gambar baru Miyo dan 711 gambar baru Himari (+893), menjadikan total arsip 69,299.", red: true },
      ],
    },
  },
  {
    date: "2026-11-29",
    title: {
      zh_cn: "桌面端滚动与加载性能优化",
      zh_tw: "桌面端捲動與載入效能最佳化",
      en: "Desktop Scroll & Loading Performance Optimization",
      jp: "PC スクロール・読み込みパフォーマンス最適化",
      kr: "데스크톱 스크롤 및 로딩 성능 최적화",
      id: "Optimasi Performa Gulir Desktop & Kecepatan Muat",
    },
    items: {
      zh_cn: [
        "优化桌面端下滑帧率：移除顶栏高频重绘模糊、滚动期间自动暂停背景粒子与卡片悬停计算，并消除角色卡滚动唤醒时的动画与冗余混合层。",
        "子集化标题字体（5.76 MB → 7.4 KB）、轻量化超大头像纹理并预加载角色索引，显著加快首次进站与滚动流畅度。",
      ],
      zh_tw: [
        "最佳化桌面端下滑幀率：移除頂欄高頻重繪模糊、捲動期間自動暫停背景粒子與卡片懸停計算，並消除角色卡捲動喚醒時的動畫與冗餘混合層。",
        "子集化標題字體（5.76 MB → 7.4 KB）、輕量化超大頭像紋理並預載入角色索引，顯著加快首次進站與捲動流暢度。",
      ],
      en: [
        "Smoothed desktop scrolling by removing sticky-header backdrop blur repaints, pausing background particles and card tilt during active scroll, and eliminating mid-scroll card reveal bursts.",
        "Subsetted the brand font (5.76 MB → 7.4 KB), resized oversized creator/UI assets, and preloaded catalog data for faster initial load.",
      ],
      jp: [
        "PC スクロール時のフレーム落ちを改善：固定ヘッダーのブラー再描画を廃止し、スクロール中は背景パーティクルとカード傾斜計算を自動一時停止しました。",
        "ロゴフォントをサブセット化（5.76 MB → 7.4 KB）し、過大な画像素材の最適化とカタログ先読みで初期表示とスクロールを高速化しました。",
      ],
      kr: [
        "데스크톱 스크롤 프레임 드롭 개선: 상단 바 블러 재렌더링을 제거하고 스크롤 중 배경 파티클·카드 틸트 계산을 일시 정지했습니다.",
        "브랜드 폰트 서브셋 경량화(5.76 MB → 7.4 KB), 과대 이미지 리사이즈 및 카탈로그 프리로드로 초기 로딩과 스크롤을 더욱 부드럽게 만들었습니다.",
      ],
      id: [
        "Meningkatkan kelancaran gulir desktop dengan menghapus blur ulang pada header tetap, menjeda partikel latar serta efek miring kartu saat menggulir, dan menghilangkan lonjakan animasi kartu.",
        "Meringankan font judul (5,76 MB → 7,4 KB), menyesuaikan ukuran gambar kreator/UI, serta memuat awal indeks karakter agar lebih cepat dibuka.",
      ],
    },
  },
  {
    date: "2026-11-27",
    title: {
      zh_cn: "提示栏三栏排版与饰纹优化",
      zh_tw: "提示欄三欄排版與飾紋最佳化",
      en: "Tri-Panel Notice Layout & Frame Ornaments",
      jp: "注意案内 3 カラム化とフレーム装飾の調整",
      kr: "안내 배너 3단 배치 및 프레임 장식 개선",
      id: "Tata Letak Pemberitahuan 3 Panel & Ornamen Bingkai",
    },
    items: {
      zh_cn: [
        "桌面端改为「使用声明—朽神 X 关注卡—AI 创作提示」居中三栏对称排版，手机端将两条蓝色声明合二为一。",
        "移除提示卡片与绿色关注卡左侧竖线，统一补充夏莱直角边角饰纹与细框层次。",
      ],
      zh_tw: [
        "桌面端改為「使用聲明—朽神 X 追蹤卡—AI 創作提示」置中三欄對稱排版，手機端將兩條藍色聲明合二為一。",
        "移除提示卡片與綠色追蹤卡左側直線，統一補充夏萊直角邊角飾紋與細框層次。",
      ],
      en: [
        "Rearranged desktop notices into a centered 3-panel row (Credit left, X card center, AI note right) and merged both notices into one card on mobile.",
        "Replaced the left vertical accent bars with matching Schale sharp corner brackets, inset hairlines, and subtle watermark ornaments.",
      ],
      jp: [
        "PC 版は緑色の X カードを中央、表記案内を左、AI 補足案内を右に並べた対称 3 カラム構成へ変更し、モバイルでは 2 つの案内を 1 枚に統合しました。",
        "左側の縦線を廃し、共通の角フレーム・二重細枠・透かし装飾を施して統一感を高めました。",
      ],
      kr: [
        "데스크톱에서는 X 카드를 중앙에 두고 출처 안내와 AI 안내를 좌우 대칭 3단으로 배치했으며, 모바일에서는 두 안내 카드를 하나로 통합했습니다.",
        "왼쪽 세로선을 제거하고 공통 직각 모서리·이중 세선·워터마크 장식으로 통일감을 높였습니다.",
      ],
      id: [
        "Menata pemberitahuan desktop menjadi 3 kolom simetris (kredit di kiri, kartu X di tengah, catatan AI di kanan) dan menggabungkan kedua catatan menjadi satu kartu di ponsel.",
        "Menghapus garis vertikal kiri dan menambahkan ornamen sudut siku, bingkai garis tipis, serta watermark halus yang seragam.",
      ],
    },
  },
  {
    date: "2026-11-26",
    title: {
      zh_cn: "新增印尼语支持与 IP 自动切换",
      zh_tw: "新增印尼語支援與 IP 自動切換",
      en: "Indonesian Language & IP Auto-Switch",
      jp: "インドネシア語対応と IP 自動切替を追加",
      kr: "인도네시아어 지원 및 IP 자동 전환 추가",
      id: "Dukungan Bahasa Indonesia & Deteksi IP Otomatis",
    },
    items: {
      zh_cn: [
        "全站界面、版权免责弹窗、线路说明与更新日志现已完整支持印尼语（Indonesia），并支持根据印尼 IP 自动切换。",
      ],
      zh_tw: [
        "全站介面、版權免責彈窗、線路說明與更新日誌現已完整支援印尼語（Indonesia），並支援依據印尼 IP 自動切換。",
      ],
      en: [
        "Added full Indonesian (Bahasa Indonesia) UI, disclaimer, route details, and changelog translations with automatic IP detection for Indonesia.",
      ],
      jp: [
        "画面全体・免責事項・ルート案内・更新履歴のインドネシア語翻訳を追加し、インドネシア IP での自動切替に対応しました。",
      ],
      kr: [
        "전체 인터페이스·면책 조항·경로 안내·업데이트 로그에 인도네시아어를 추가하고 인도네시아 IP 자동 전환을 지원합니다.",
      ],
      id: [
        "Menambahkan dukungan penuh Bahasa Indonesia untuk antarmuka, penafian hak cipta, info jalur CDN, dan log pembaruan beserta deteksi otomatis berdasarkan IP Indonesia.",
      ],
    },
  },
  {
    date: "2026-11-25",
    title: {
      zh_cn: "交互体验与按钮细节打磨",
      zh_tw: "互動體驗與按鈕細節打磨",
      en: "Interaction & Button Detail Polish",
      jp: "操作性とボタン細部の調整",
      kr: "상호작용 및 버튼 세부 다듬기",
      id: "Penyempurnaan Interaksi & Detail Tombol",
    },
    items: {
      zh_cn: [
        "学院筛选改为全端单行展示并支持电脑鼠标拖拽滑动，同时精简手机端荣誉墙顶部排版。",
        "打磨学院选中态与主要蓝色按钮质感，优化提示气泡与按钮同步闪烁表现。",
      ],
      zh_tw: [
        "學院篩選改為全端單行顯示並支援電腦滑鼠拖曳滑動，同時精簡手機端榮譽牆頂部排版。",
        "打磨學院選中態與主要藍色按鈕質感，優化提示氣泡與按鈕同步閃爍表現。",
      ],
      en: [
        "Unified school filters into a single scrollable row with desktop mouse-drag support and refined the mobile spotlight header.",
        "Polished active school chips and primary blue button finishes, and synchronized onboarding flash animations.",
      ],
      jp: [
        "学園フィルタを全端末 1 行表示（PC マウスドラッグ対応）に統一し、モバイル制作者欄上部の配置を整理しました。",
        "選択中チップと青い主要ボタンの質感を整え、各種ガイド点滅のタイミングを同期しました。",
      ],
      kr: [
        "학원 필터를 전 기기 한 줄 스크롤(PC 마우스 드래그 지원)로 통일하고 모바일 상단 배치를 정리했습니다.",
        "선택 칩과 주요 파란 버튼 질감을 다듬고 안내 점멸 타이밍을 동기화했습니다.",
      ],
      id: [
        "Menyatukan filter sekolah menjadi satu baris gulir di semua perangkat (mendukung seret mouse di PC) serta merapikan header kreator di ponsel.",
        "Memperhalus tampilan tombol biru utama dan chip sekolah aktif, serta menyinkronkan animasi kilau panduan.",
      ],
    },
  },
  {
    date: "2026-11-24",
    title: {
      zh_cn: "补充剔除与界面调整",
      zh_tw: "補充剔除與介面調整",
      en: "Sprite Cleanup & UI Polish",
      jp: "差分整理と UI 調整",
      kr: "차분 정리 및 UI 다듬기",
      id: "Pembersihan Gambar & Penyempurnaan UI",
    },
    items: {
      zh_cn: [
        { text: "补充剔除 53 张外观疑似和官方原图完全一致的图片，总数更新为 68,406。", red: true },
        "新增朽神 X 关注卡，优化状态灯、荣誉墙与多端细节。",
      ],
      zh_tw: [
        { text: "補充剔除 53 張外觀疑似與官方原圖完全一致的圖片，總數更新為 68,406。", red: true },
        "新增朽神 X 追蹤卡，優化狀態燈、榮譽牆與多端細節。",
      ],
      en: [
        { text: "Removed 53 additional sprites appearing identical in appearance to official originals, updating archive total to 68,406.", red: true },
        "Added creator X follow card and polished status lights, creator wall, and responsive details.",
      ],
      jp: [
        { text: "公式原画と見た目が完全に一致している可能性がある画像 53 枚を追加削除し、総数 68,406 枚に更新。", red: true },
        "作家 X カードを追加し、状態灯・制作者一覧・表示細部を調整。",
      ],
      kr: [
        { text: "공식 원본과 외형이 완전히 일치할 수 있는 이미지 53장을 추가 제외해 총 68,406장으로 갱신.", red: true },
        "제작자 X 카드를 추가하고 상태등·제작자 목록·반응형 세부 표현을 다듬었습니다.",
      ],
      id: [
        { text: "Menghapus 53 gambar tambahan yang tampilannya diduga identik sepenuhnya dengan aset resmi, memperbarui total arsip menjadi 68,406.", red: true },
        "Menambahkan kartu ikuti X kreator serta memperhalus lampu status, sorotan kreator, dan detail responsif.",
      ],
    },
  },
  {
    date: "2026-11-23",
    title: {
      zh_cn: "界面排版与声明文案优化",
      zh_tw: "介面排版與聲明文案優化",
      en: "Layout & Notice Copy Polish",
      jp: "レイアウトと案内文言の調整",
      kr: "레이아웃 및 안내 문구 개선",
      id: "Perbaikan Tata Letak & Teks Pemberitahuan",
    },
    items: {
      zh_cn: [
        { text: "核验并剔除共 211 张外观疑似与官方完全一致的图片，差分总数更新为 68,459。", red: true },
        "优化桌面端公告与 X 推荐卡排版，并完善多语言免责与使用说明。",
      ],
      zh_tw: [
        { text: "核驗並剔除共 211 張外觀疑似與官方完全一致的圖片，差分總數更新為 68,459。", red: true },
        "優化桌面端公告與 X 推薦卡排版，並完善多語言免責與使用說明。",
      ],
      en: [
        { text: "Audited and removed 211 sprites identical in visual appearance to official assets, updating archive total to 68,459.", red: true },
        "Refined desktop notice/X card layout and polished multi-language disclaimers.",
      ],
      jp: [
        { text: "公式と見た目が完全に一致する可能性のある画像計 211 枚を精査・削除し、総数 68,459 枚に更新しました。", red: true },
        "デスクトップの案内・X カード配置と多言語の注意事項・免責文を調整しました。",
      ],
      kr: [
        { text: "공식과 외형이 완전히 일치할 수 있는 이미지 총 211장을 검수·제외하여 총 68,459장으로 갱신했습니다.", red: true },
        "데스크톱 안내·X 카드 배치와 다국어 면책 및 이용 문구를 다듬었습니다.",
      ],
      id: [
        { text: "Meninjau dan menghapus 211 gambar yang tampilannya diduga identik sepenuhnya dengan aset resmi, memperbarui total arsip menjadi 68,459.", red: true },
        "Merapikan tata letak pengumuman & kartu X di desktop serta menyempurnakan penafian multibahasa.",
      ],
    },
  },
  {
    date: "2026-11-22",
    title: {
      zh_cn: "站点安全防护与接口稳定性加固",
      zh_tw: "站點安全防護與介面穩定性加固",
      en: "Security Hardening & API Stability",
      jp: "セキュリティ保護と API 安定性の強化",
      kr: "보안 보호 및 API 안정성 강화",
      id: "Penguatan Keamanan Situs & Stabilitas API",
    },
    items: {
      zh_cn: [
        "加强边缘防火墙防护、资源路径校验与独立接口网关隔离，提升浏览与批量导出稳定性。",
      ],
      zh_tw: [
        "加強邊緣防火牆防護、資源路徑校驗與獨立介面閘道隔離，提升瀏覽與批次匯出穩定性。",
      ],
      en: [
        "Strengthened edge firewall rules, sprite path validation, and isolated API routing for smoother browsing and batch export.",
      ],
      jp: [
        "エッジファイアウォール防御・画像パス検証・API ルーティング保護を強化し、閲覧と一括保存の安定性を向上。",
      ],
      kr: [
        "엣지 방화벽 보호, 리소스 경로 검증 및 API 게이트웨이 보안을 강화하여 탐색과 일괄 내보내기 안정성을 높였습니다.",
      ],
      id: [
        "Memperkuat aturan firewall edge, validasi jalur berkas gambar, dan isolasi gateway API agar penjelajahan dan ekspor massal lebih stabil.",
      ],
    },
  },
  {
    date: "2026-11-21",
    title: {
      zh_cn: "凯伊与圣娅新增差分、链路指示灯升级",
      zh_tw: "凱伊與聖婭新增差分、鏈路指示燈升級",
      en: "New Kei & Seia Sets + Live Telemetry Lights",
      jp: "ケイ・セイア新規差分とリンク表示灯の刷新",
      kr: "케이·세이아 신규 차분 및 상태 표시등 개선",
      id: "Set Baru Kei & Seia + Lampu Telemetri Langsung",
    },
    items: {
      zh_cn: [
        { text: "新增朽神「凯伊(泳装)」321 张与「圣娅」276 张差分，差分总数 68,670。", red: true },
        "四颗链路指示灯改为真实信号（接口 / D1 / 图床 / 边缘延迟），打开仪表弹层不再重复请求。",
      ],
      zh_tw: [
        { text: "新增朽神「凱伊(泳裝)」321 張與「聖婭」276 張差分，差分總數 68,670。", red: true },
        "四顆鏈路指示燈改為真實訊號（介面 / D1 / 圖床 / 邊緣延遲），開啟儀表彈層不再重複請求。",
      ],
      en: [
        { text: "Added 321 new Kei (swimsuit) sprites and 276 new Seia sprites, bringing the archive to 68,670.", red: true },
        "All four telemetry lights now reflect real signals (API / D1 / sprite CDN / edge latency) and share one cached probe.",
      ],
      jp: [
        { text: "ケイ（水着）321 枚・セイア 276 枚の差分を追加し、総数 68,670 枚に。", red: true },
        "4 つのリンク表示灯を実信号（API / D1 / 画像 CDN / エッジ遅延）に刷新し、計測の重複リクエストを廃止。",
      ],
      kr: [
        { text: "케이(수영복) 321장·세이아 276장 차분을 추가하여 총 68,670장이 되었습니다.", red: true },
        "4개 링크 표시등을 실제 신호(API / D1 / 이미지 CDN / 엣지 지연)로 개선하고, 중복 요청을 제거했습니다.",
      ],
      id: [
        { text: "Menambahkan 321 gambar baru Kei (Swimsuit) dan 276 gambar baru Seia, menjadikan total arsip 68,670.", red: true },
        "Keempat lampu telemetri kini menampilkan sinyal asli (API / D1 / CDN gambar / latensi edge) tanpa permintaan ganda.",
      ],
    },
  },
  {
    date: "2026-11-20",
    title: {
      zh_cn: "立绘点赞、下载浮层与创作者提示更新",
      zh_tw: "立繪點讚、下載浮層與創作者提示更新",
      en: "Sprite Likes, Download Popover & Creator Notice",
      jp: "差分いいね・ダウンロード詳細・制作者案内更新",
      kr: "표정 차분 좋아요 · 다운로드 팝오버 및 제작자 안내 업데이트",
      id: "Suka Gambar, Popover Unduhan & Pemberitahuan Kreator",
    },
    items: {
      zh_cn: [
        "新增立绘爱心点赞与动效计数，累计下载支持展开精准数据浮层。",
        "前置独立镜像容灾链路，更新创作者荣誉墙二创投稿署名与说明横幅。",
      ],
      zh_tw: [
        "新增立繪愛心點讚與動態計數，累計下載支援展開精準數據浮層。",
        "前置獨立鏡像容災鏈路，更新創作者榮譽牆二創投稿署名與說明橫幅。",
      ],
      en: [
        "Added per-sprite heart likes with counter animation and an anchored exact download popover.",
        "Prioritized self-hosted mirror in failover routes and updated creator attribution & AI notice banner.",
      ],
      jp: [
        "差分ごとのいいね機能と正確なダウンロード数表示ポップオーバーを追加。",
        "独自ミラー優先のフェイルオーバー順序を導入し、制作者スポットライト案内文を更新。",
      ],
      kr: [
        "차분별 하트 좋아요 및 애니메이션 카운터, 누적 다운로드 상세 팝오버를 추가했습니다.",
        "자체 미러 우선 페일오버 순서를 적용하고 제작자 스포트라이트 안내 배너를 갱신했습니다.",
      ],
      id: [
        "Menambahkan tombol suka per gambar dengan animasi penghitung serta popover rincian total unduhan.",
        "Memprioritaskan mirror mandiri pada jalur cadangan dan memperbarui spanduk kredit serta catatan AI kreator.",
      ],
    },
  },
  {
    date: "2026-11-19",
    title: {
      zh_cn: "6 阶容灾图床与界面优化",
      zh_tw: "6 階容災圖床與介面最佳化",
      en: "6-Tier Route Failover & UI Polish",
      jp: "6段階ルート冗長化・UI改善",
      kr: "6단계 이미지 경로 및 UI 개선",
      id: "Cadangan Jalur CDN 6 Tingkat & Penyempurnaan UI",
    },
    items: {
      zh_cn: [
        "新增 6 级自动顺延备用线路与直角切换面板，接入独立全量 GitHub 镜像仓库。",
        "优化原作者荣誉墙响应式布局、禁止商用标识与更新日志及累计下载统计。",
      ],
      zh_tw: [
        "新增 6 級自動順延備援鏈路與直角切換面板，接入獨立全量 GitHub 鏡像倉庫。",
        "最佳化原作者榮譽牆響應式排版、禁止商用標誌與更新日誌及累計下載統計。",
      ],
      en: [
        "Added 6-tier failover delivery with signal-indicator route panel and self-hosted GitHub mirror.",
        "Refined Creator Spotlight grid responsiveness, non-commercial notice bar, changelog, and export tracking.",
      ],
      jp: [
        "6段階自動フォールバック配信と信号インジケーター付き切替パネル・独自ミラーを導入。",
        "制作者スポットライトのレスポンシブ調整、商用禁止バッジ、更新履歴・累計ダウンロード表示を追加。",
      ],
      kr: [
        "6단계 자동 페일오버 전송 및 상태 표시등 경로 패널과 자체 미러 저장소를 연동했습니다.",
        "제작자 스포트라이트 반응형 배치, 상업 이용 금지 배지, 업데이트 로그 및 누적 다운로드 카운터를 추가했습니다.",
      ],
      id: [
        "Menambahkan pengiriman cadangan otomatis 6 tingkat dengan panel pemilih jalur dan repositori mirror GitHub mandiri.",
        "Menyempurnakan tata letak responsif Sorotan Kreator, lencana non-komersial, log pembaruan, dan penghitung unduhan.",
      ],
    },
  },
  {
    date: "2026-11-18",
    title: {
      zh_cn: "移动端保存适配与内嵌浏览器优化",
      zh_tw: "行動端儲存適配與內建瀏覽器最佳化",
      en: "Mobile Save Flow & In-App WebView Fixes",
      jp: "モバイル保存対応・アプリ内ブラウザ最適化",
      kr: "모바일 저장 및 인앱 브라우저 개선",
      id: "Adaptasi Simpan Ponsel & Perbaikan Browser Dalam Aplikasi",
    },
    items: {
      zh_cn: [
        "适配 X / 微信等内置浏览器保存提示与代理下载链路，支持直接系统分享/长按存图。",
        "优化 iPhone 滚动与拖拽分隔条体验，减轻移动端动画 GPU 负载。",
      ],
      zh_tw: [
        "適配 X / LINE 等內建瀏覽器儲存提示與代理下載鏈路，支援直接系統分享與長按存圖。",
        "最佳化手機捲動與拖曳分隔條體驗，減輕行動端動畫 GPU 負載。",
      ],
      en: [
        "Added in-app WebView save sheet, proxied attachment downloads, and native Share integration.",
        "Smoothed mobile scrolling, stage splitter ergonomics, and reduced mobile GPU blur cost.",
      ],
      jp: [
        "X・LINE等のアプリ内ブラウザ向け保存シートと添付ダウンロードプロキシを実装。",
        "モバイルスクロール・分割バー操作を改善し、GPU負荷を軽減。",
      ],
      kr: [
        "X·인앱 브라우저용 저장 안내 시트 및 프록시 첨부 다운로드를 구현했습니다.",
        "모바일 스크롤과 스테이지 분할 바 조작성을 개선하고 GPU 부하를 낮췄습니다.",
      ],
      id: [
        "Menambahkan lembar panduan simpan untuk browser dalam aplikasi (X/WeChat, dll.), unduhan proksi, serta berbagi bawaan.",
        "Memperhalus guliran ponsel, bilah geser pratinjau, dan mengurangi beban GPU di perangkat seluler.",
      ],
    },
  },
  {
    date: "2026-11-16",
    title: {
      zh_cn: "档案馆首版上线",
      zh_tw: "檔案館首版上線",
      en: "Initial Archive Launch",
      jp: "アーカイブ初版公開",
      kr: "아카이브 첫 공개",
      id: "Peluncuran Perdana Arsip",
    },
    items: {
      zh_cn: [
        "收录 11 位社区作者的 145 名角色、68,073 张拓展差分，支持 5 语检索、无损转 PNG 与 ZIP 打包。",
      ],
      zh_tw: [
        "收錄 11 位社群作者的 145 名角色、68,073 張擴展差分，支援 5 語檢索、無損轉 PNG 與 ZIP 打包。",
      ],
      en: [
        "Launched with 68,073 sprites across 145 students by 11 creators, 5-language search, PNG conversion, and ZIP packs.",
      ],
      jp: [
        "11名の制作者による145生徒・68,073点の差分を収録し、5言語検索・PNG変換・ZIP一括保存に対応。",
      ],
      kr: [
        "11명 제작자의 145명 학생·68,073장 차분 수록, 5개 언어 검색, 무손실 PNG 변환 및 ZIP 일괄 저장을 지원합니다.",
      ],
      id: [
        "Diluncurkan dengan 68,073 gambar ekspresi dari 145 murid karya 11 kreator, mendukung pencarian multibahasa, konversi PNG, dan paket ZIP.",
      ],
    },
  },
];

/* CHANGELOG_PURE_START */
// Item convention: a plain string is a neutral line; { text, red: true } marks a
// "new sprites added" line. Red lines tint the changelog + trigger the pill alert.
export function normalizeChangelogItem(item) {
  if (typeof item === "string") return { text: item, red: false };
  if (item && typeof item.text === "string") return { text: item.text, red: Boolean(item.red) };
  return { text: "", red: false };
}

export function pickNewestChangelogEntry(entries) {
  if (!Array.isArray(entries) || !entries.length) return null;
  return entries.reduce((newest, entry) => {
    if (!entry || typeof entry.date !== "string") return newest;
    if (!newest) return entry;
    return entry.date > newest.date ? entry : newest;
  }, null);
}

export function changelogEntryHasNewSprites(entry) {
  if (!entry || !entry.items) return false;
  return Object.keys(entry.items).some((langKey) => {
    const items = entry.items[langKey];
    return Array.isArray(items) && items.some((item) => normalizeChangelogItem(item).red);
  });
}

export function formatChangelogPillDate(isoDate) {
  const matched = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || ""));
  return matched ? matched[2] + "." + matched[3] : "";
}

export function computeChangelogPillState(entries) {
  const latest = pickNewestChangelogEntry(entries);
  if (!latest) return { iso: "", label: "", hasNewSprites: false };
  return {
    iso: latest.date,
    label: formatChangelogPillDate(latest.date),
    hasNewSprites: changelogEntryHasNewSprites(latest),
  };
}

export function applyChangelogPillState(state, button) {
  if (!button || !state) return false;
  const verEl = typeof button.querySelector === "function" ? button.querySelector(".hero-mini-ver") : null;
  if (verEl && state.label) verEl.textContent = state.label;
  if (button.classList && typeof button.classList.toggle === "function") {
    button.classList.toggle("has-new-sprites", Boolean(state.hasNewSprites));
  }
  return Boolean(state.hasNewSprites);
}
/* CHANGELOG_PURE_END */

export function renderChangelogEntriesHtml(lang, escapeHtmlText, formatXBrandHtml) {
  const resolvedLang = lang || "en";
  const latestIso = (pickNewestChangelogEntry(CHANGELOG_ENTRIES) || {}).date || "";
  return CHANGELOG_ENTRIES.map((entry) => {
    const title = entry.title[resolvedLang] || entry.title.en;
    const items = entry.items[resolvedLang] || entry.items.en;
    const parts = String(entry.date || "").split("-");
    const monthDay = parts.length === 3 ? `${parts[1]}.${parts[2]}` : entry.date;
    const latestCls = entry.date === latestIso ? " is-latest" : "";
    return `
      <article class="changelog-entry${latestCls}">
        <div class="changelog-date" aria-hidden="true">
          <span class="cd-md">${escapeHtmlText(monthDay)}</span>
          <span class="cd-y">${escapeHtmlText(parts[0] || "")}</span>
        </div>
        <div class="changelog-body">
          <div class="changelog-entry-head">
            <strong class="changelog-entry-title">${escapeHtmlText(title)}</strong>
          </div>
          <ul class="changelog-items">
            ${items.map((rawItem) => {
              const item = normalizeChangelogItem(rawItem);
              return `<li${item.red ? ' class="is-new-sprites"' : ""}>${formatXBrandHtml(item.text)}</li>`;
            }).join("")}
          </ul>
        </div>
      </article>`;
  }).join("");
}
