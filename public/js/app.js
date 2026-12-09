/* Kivotos Expression Archive — Schale Daylight Glass Frontend (MIT License) */
(() => {
  "use strict";

  const I18N = {
    en: {
      brandTag: "EXPRESSION ARCHIVE",
      creditsBtn: "Copyright & Disclaimer",
      heroEyebrow: "SCHALE ARCHIVE · COMMUNITY FAN-MADE SPRITES",
      heroTitle: "Blue Archive Unofficial Expression Archive",
      heroDesc:
        "Indexing 69,299 fan-crafted character expressions across 145 students by 11 Chinese community artists. Every sprite is drawn from scratch or fan-edited from existing illustrations—containing essentially no raw official assets identical in appearance and no unreleased game data. Convert WebP to lossless PNG in-browser, step diffs smoothly, and credit creators effortlessly.",
      heroNcTag: "NO COMMERCIAL",
      heroNonCommercial: "Non-profit fan archive · Free for fan works only, no resale",
      changelogBtn: "Changelog",
      heroDownloadsLabel: "Downloads",
      siteAuthorLabel: "Author",
      heroFeedbackText: "Got suggestions or spotted a bug? Feel free to reach out on X anytime!",
      changelogTitle: "Changelog",
      changelogTotalDownloads: "Total Downloads",
      changelogSourceGlobal: "Global",
      changelogSourceLocal: "Local",
      changelogSourcePending: "D1 Pending",
      downloadsModalTitle: "Cumulative Exports",
      downloadsUnitLabel: "exports",
      downloadsModalDesc:
        "Tracks single PNG/WebP downloads alongside sprites bundled inside batch saves and ZIP packs across all visitors.",
      downloadsApproxPrefix: "Badge display",
      telemetryTitle: "System Telemetry",
      telemetryFncTitle: "API Functions",
      telemetryFncDesc: "Likes & stats counters",
      telemetryDbTitle: "Cloud D1",
      telemetryDbDesc: "Database storage",
      telemetryCdnTitle: "Sprite CDN",
      telemetryEdgeTitle: "Edge Latency",
      telemetryEdgeDesc: "330+ global PoPs",
      telemetryRecheckBtn: "Ping",
      likeTooltipPrefix: "Likes",
      upstreamLabel: "UPSTREAM OPEN-SOURCE PROJECT",
      upstreamBased: "Based on Raun0129/MolluTalk",
      upstreamNote:
        "All custom expressions are curated from the MoeTalk repository. Support the original project and creators below:",
      upstreamFuture:
        "✦ Continuously Updated: Additional fan-made sprite packs from other artists & community sources will also be collected here over time.",
      spotlightTitle: "Creator Spotlight · 11 Community Artists",
      spotlightRespectTag: "NOTICE",
      spotlightRespectNotice:
        "Some sprites incorporate AI assistance (such as hand-drawn facial expressions on AI-assisted base poses). Regardless of workflow, all fan art represents dedicated effort—please respect the creators' hard work.",
      spotlightIllegalNotice:
        "Strictly prohibited for any unlawful use.",
      creatorNewsTag: "NEW",
      creatorNewsTitle: "人名or朽神RM is now on X!",
      creatorNewsDesc: "About {pct}% of the images in this archive come from this artist — follow him on X for the latest updates!",
      creatorNewsCta: "Follow on X",
      spotlightCreditNotice:
        "When using these images for more formal public submissions (such as MoeTalk/MomoTalk skits, comic dubs, hand-drawn PVs, or lore/guide videos), please credit the corresponding artist in the description, credits, or pinned comment.",
      spotlightHint: "Click a creator card to filter their students · Visit homepages to support them",
      scrollCue: "Swipe / ‹ ›",
      creatorBubble: "Switch expression creator",
      setsLabel: "Expression Sets",
      setsBubble: "Switch outfits & expression sets",
      clearCreatorFilter: "Show All Creators ✕",
      collapseBtn: "Collapse",
      expandBtn: "Expand",
      searchPlaceholder: "Search Yuuka, 优香, ユウカ, 유우카, Seminar...",
      sortShortSprites: "Most Sprites",
      sortShortName: "A–Z",
      sortShortCid: "CharID",
      allSchools: "All Schools",
      noStudentsFound: "No students match the current search or filters.",
      resetFilters: "Reset Filters",
      copyCreditShort: "Copy Credit",
      copied: "Copied!",
      artistLabel: "Artist:",
      downloadSetZip: "Set ZIP",
      autoPlay: "▶ Auto",
      autoPause: "⏸ Pause",
      splitterExpand: "Drag Up / Expand Grid",
      splitterRestore: "Drag or Tap to Unfold Stage",
      splitterBubble: "↕ Drag up to expand grid",
      stageShortcuts: "Click Thumbnail · ← → Step · Scroll Zoom",
      selectSprite: "+ Basket",
      selectedSprite: "✓ In Basket",
      copyPng: "Copy PNG",
      copyWebp: "Copy WebP",
      copyImage: "Copy Image",
      copyWebpClipboardHint: "Browser clipboards only accept PNG images; use Download WebP for a .webp file.",
      downloadPng: "Download PNG",
      downloadWebp: "Download WebP",
      selectAllVisible: "☑ All",
      deselectAllVisible: "☐ Clear",
      filterLabelPlaceholder: "Filter # or mood...",
      allMoods: "All Moods",
      footerTitle: "Kivotos Expression Archive (MIT Open-Source Showcase)",
      footerDisclaimer:
        "Non-commercial fan archive. Custom expression sprites belong to the 11 original community creators; upstream metadata from ggg555ttt/MoeTalk; Blue Archive IP belongs to NEXON Games & Yostar.",
      viewFullTerms: "Credits & Author Notice",
      basketSelected: "sprites selected",
      clearBtn: "Clear",
      downloadDirect: "Direct Batch",
      downloadZip: "Download ZIP",
      copyCreditToast: "Copy Credit",
      modalTitle: "Creators, Open-Source Credits & Disclaimer",
      namedTag: "Named Moods",
      vipShareLine: "~{pct}% of Archive Sprites",
      charsUnit: "chars",
      spritesUnit: "sprites",
      akaPrefix: "aka: ",
      akaLabel: "aka",
      groupDefault: "Default",
      groupOld: "Legacy",
      groupSetPrefix: "Set ",
      clipboardFail: "Clipboard blocked by browser; use Download PNG.",
      creatorFilterPrefix: "Creator: ",
      toastSavePhoto: "Save to Photos",
      saveModalTitle: "Save Image to Device",
      zipModalTitle: "Open in Browser for Batch / ZIP",
      tipBadgeLabel: "TIP",
      saveInAppBadge: "SHOWN ONLY IN IN-APP BROWSERS",
      spotlightMobileTip:
        "X (Twitter) & other in-app browsers often block image or ZIP saving. Tap ⋯ → Open in Safari / Chrome for best downloads!",
      copyLinkShort: "Copy URL",
      saveDirectWebpBtn: "Direct HTTPS WebP",
      inappDownloadStartedTip:
        "HTTPS direct download started (this helper only shows in in-app browsers). If nothing happens at all, you MUST open this page in Chrome or Safari — once there, you can batch-download everything or ZIPs in one tap without long-pressing one by one!",
      saveInAppTip:
        "This panel only appears because an in-app browser (X / Twitter, WeChat, etc.) was detected, whose sandbox often blocks downloads. Try long-pressing the image or buttons below — if nothing reacts at all, you MUST open this site in Chrome / Safari (⋯ → Open in Browser or Copy Link). Once in your browser, you can batch-download everything at once without long-pressing one by one!",
      saveLongPressTip: "👆 Long-press the image above → Save to Photos (PNG)",
      saveShareBtn: "Share / Save to Photos",
      saveCopyLinkBtn: "Copy Page Link",
      saveTryDownloadBtn: "Try Browser Download",
      tryZipDownloadBtn: "Try Direct ZIP Download",
      tryZipShareBtn: "Share / Save ZIP",
      packingZipBtn: "Packing ZIP…",
      inappTryingBtn: "Trying download…",
      inappBlockedBtn: "Blocked by App WebView ✕",
      inappZipFailedTip:
        "❌ No ZIP download appeared: this in-app browser (X / Twitter, etc.) blocks client-side ZIP & blob downloads at the app level. Please tap Copy Page Link above (or ⋯ → Open in Browser) and open in Chrome / Safari to download the full ZIP in one tap!",
      inappFallbackFailedTip:
        "❌ No download prompt appeared: this in-app browser (X / Twitter, etc.) silently blocks file saving at the app level and cannot be bypassed from a webpage. Don't worry — tap Copy Page Link above (or ⋯ → Open in Browser) and open in Chrome / Safari to batch-download everything effortlessly!",
      saveShareFailedTip:
        "❌ System Share / Save to Photos failed or was blocked by this in-app browser. Please tap Copy Page Link above and open in Chrome / Safari — once there you can save or batch-download everything cleanly!",
      copyManualPrompt: "Copy this page URL and open it in Chrome / Safari:",
      zipInAppNotice:
        "This notice only appears in in-app browsers (X, WeChat, etc.), which block ZIP & batch downloads. Copy the link or tap ⋯ → Open in Chrome / Safari — once there, downloading is super easy: one click downloads all selected sprites or whole ZIPs at once without long-pressing one by one!",
      cdnModalEyebrow: "IMAGE ROUTING",
      cdnModalTitle: "Image Delivery Routes",
      cdnModeCascade: "Primary Route Active",
      cdnModePinned: "Manually Selected",
      cdnCauseLabel: "Routing Mechanism",
      cdnRiskLabel: "Limitations & Risks",
      cdnStateActive: "Active",
      cdnStateReady: "Standby",
      cdnStateLocked: "Protected",
      cdnStateDown: "Unavailable",
      cdnLockedBanner: "This direct ??? route is retired and no longer carries traffic.",
      cdnDownBanner: "Health check failed. This node is unavailable and traffic has automatically fallen back.",
      cdnOkBanner: "Connected via manual fallback route.",
      cdnRetryBtn: "Re-probe",
      cdnRestorePrimaryBtn: "Restore Primary",
      cdnRouteManualTip: "Tip: If loading or downloads fail, tap any healthy node to switch routes manually.",
    },
    jp: {
      brandTag: "表情差分アーカイブ",
      creditsBtn: "著作権・免責事項",
      heroEyebrow: "SCHALE ARCHIVE · 非公式ファンメイド表情差分",
      heroTitle: "ブルーアーカイブ 非公式拡張表情アーカイブ",
      heroDesc:
        "中華圏の有志クリエイター11名による145生徒・全69,299点の非公式表情差分を収録。すべて制作者による完全新規描き下ろしや元イラストを基にした二次創作改変であり、見た目が完全に一致するゲーム公式の原版素材は基本的に含まず、未実装データも一切収録していません。ブラウザ上でPNG変換・ワンクリック権利表記コピーが可能です。",
      heroNcTag: "商用厳禁",
      heroNonCommercial: "非営利ファンアーカイブ · 無料の二次創作専用・転売不可",
      changelogBtn: "更新履歴",
      heroDownloadsLabel: "累計DL",
      siteAuthorLabel: "サイト作者",
      heroFeedbackText: "ご要望やバグを見つけた際は、いつでもX(Twitter)でお気軽にお声がけください！",
      changelogTitle: "更新履歴",
      changelogTotalDownloads: "累計ダウンロード数",
      changelogSourceGlobal: "全体集計",
      changelogSourceLocal: "ローカル集計",
      changelogSourcePending: "D1未接続",
      downloadsModalTitle: "累計エクスポート数",
      downloadsUnitLabel: "回",
      downloadsModalDesc:
        "全ユーザーの単体PNG/WebP保存および一括保存・ZIP書き出しに含まれた差分の累計総数です。",
      downloadsApproxPrefix: "バッジ略称",
      telemetryTitle: "システム状態",
      telemetryFncTitle: "動的 API",
      telemetryFncDesc: "いいね・集計処理",
      telemetryDbTitle: "クラウド D1",
      telemetryDbDesc: "データベース同期",
      telemetryCdnTitle: "スプライト CDN",
      telemetryEdgeTitle: "エッジ遅延",
      telemetryEdgeDesc: "330+ 拠点高速配信",
      telemetryRecheckBtn: "測定",
      likeTooltipPrefix: "いいね",
      upstreamLabel: "元のオープンソースプロジェクト",
      upstreamBased: "Raun0129/MolluTalk 派生",
      upstreamNote:
        "すべてのカスタム表情は MoeTalk リポジトリから収集されています。元プロジェクトと制作者を応援しましょう：",
      upstreamFuture:
        "✦ 継続アップデート予定：今後も他の制作者やコミュニティからの非公式差分を順次追加予定です。",
      spotlightTitle: "制作者スポットライト · 11名のコミュニティ作家",
      spotlightRespectTag: "注意",
      spotlightRespectNotice:
        "一部の画像には AI 補助（AI 生成の立ち絵素体をベースに手描きで表情差分を制作など）が用いられています。制作手法にかかわらず各作家の熱意と労力が注がれていますので、クリエイターの成果を尊重していただけますようお願いいたします。",
      spotlightIllegalNotice:
        "違法な用途への使用は固く禁止されています。",
      creatorNewsTag: "NEW",
      creatorNewsTitle: "人名or朽神RM が X を始めました！",
      creatorNewsDesc: "当サイトの画像の約 {pct}% はこの作家さんの作品です！X でフォローして最新情報をチェック。",
      creatorNewsCta: "X でフォロー",
      spotlightCreditNotice:
        "これらの画像をより本格的な公開投稿に利用する際（MoeTalk / MomoTalk 動画、手描きアニメ・MAD、アテレコ・ボイスドラマ、解説・攻略動画、二次創作漫画など）は、概要欄・クレジット・固定コメント等で該当制作者名を明記してください。",
      spotlightHint: "カードをクリックで生徒を絞り込み · リンクから制作者ページへ移動",
      scrollCue: "左右スクロール ‹ ›",
      creatorBubble: "ここで制作者を切替",
      setsLabel: "表情セット",
      setsBubble: "ここで衣装・種類を切替",
      clearCreatorFilter: "全制作者を表示 ✕",
      collapseBtn: "折りたたむ",
      expandBtn: "展開する",
      searchPlaceholder: "ユウカ, Yuuka, 优香, セミナー, CharID で検索...",
      sortShortSprites: "枚数順",
      sortShortName: "名前順",
      sortShortCid: "CharID",
      allSchools: "すべての学園",
      noStudentsFound: "条件に一致する生徒が見つかりません。",
      resetFilters: "フィルターをリセット",
      copyCreditShort: "クレジットコピー",
      copied: "コピー完了!",
      artistLabel: "制作者:",
      downloadSetZip: "セットZIP",
      autoPlay: "▶ 自動再生",
      autoPause: "⏸ 停止",
      splitterExpand: "上に引いて一覧拡大",
      splitterRestore: "下に引く・タップでプレビュー復帰",
      splitterBubble: "↕ 上に引いて一覧を拡大",
      stageShortcuts: "クリック切替 · ← → 移動 · ホイール拡大",
      selectSprite: "+ リスト追加",
      selectedSprite: "✓ 追加済み",
      copyPng: "PNGコピー",
      copyWebp: "WebPコピー",
      copyImage: "画像コピー",
      copyWebpClipboardHint: "ブラウザの仕様上クリップボードには PNG としてコピーされます。WebP ファイルが必要な場合は右の保存をご利用ください。",
      downloadPng: "PNG保存",
      downloadWebp: "WebP保存",
      selectAllVisible: "☑ 全選択",
      deselectAllVisible: "☐ 解除",
      filterLabelPlaceholder: "番号・表情で絞り込み...",
      allMoods: "すべて",
      footerTitle: "Kivotos Expression Archive (MIT オープンソース)",
      footerDisclaimer:
        "非営利のファンアーカイブです。表情差分の著作権は11名の原作者に、データは ggg555ttt/MoeTalk に、公式IPは NEXON Games & Yostar に帰属します。",
      viewFullTerms: "クレジット・ご連絡案内",
      basketSelected: "点選択中",
      clearBtn: "クリア",
      downloadDirect: "一括個別保存",
      downloadZip: "ZIP一括保存",
      copyCreditToast: "表記をコピー",
      modalTitle: "制作者一覧・クレジット・免責事項",
      namedTag: "表情名付き",
      vipShareLine: "収録差分の約 {pct}%",
      charsUnit: "名",
      spritesUnit: "枚",
      akaPrefix: "旧名: ",
      akaLabel: "旧名",
      groupDefault: "メイン",
      groupOld: "旧版",
      groupSetPrefix: "セット ",
      clipboardFail: "クリップボード権限がありません。PNG保存をご利用ください。",
      creatorFilterPrefix: "制作者: ",
      toastSavePhoto: "写真に保存",
      saveModalTitle: "画像を端末に保存",
      zipModalTitle: "一括・ZIP保存は外部ブラウザで",
      tipBadgeLabel: "ヒント",
      saveInAppBadge: "アプリ内ブラウザ検出時のみ表示",
      spotlightMobileTip:
        "X（Twitter）等のアプリ内ブラウザでは保存やZIPダウンロードが制限されることがあります。⋯ から外部ブラウザで開くと快適にご利用いただけます。",
      copyLinkShort: "URLコピー",
      saveDirectWebpBtn: "HTTPS 原画直保存 (WebP)",
      inappDownloadStartedTip:
        "HTTPS直保存を開始しました（このパネルはアプリ内ブラウザ検出時のみ表示されます）。全く反応がない場合は、リンクをコピーしてChrome / Safariで開いてください。通常ブラウザなら1枚ずつ長押し不要で一括・ZIP保存が快適にできます！",
      saveInAppTip:
        "このパネルはアプリ内ブラウザ（X / LINE等）を検出した時のみ表示されます。アプリ内制限により保存や長押しが効かない場合があります。下の長押しやボタンで全く反応しない場合は、必ず ⋯ →「ブラウザで開く」またはURLコピーで Chrome / Safari から開いてください。通常ブラウザなら1枚ずつ長押しせず一括で全保存できます！",
      saveLongPressTip: "👆 上の画像を長押し →「写真に保存 / 画像を保存」（PNG）",
      saveShareBtn: "共有 / 写真に保存",
      saveCopyLinkBtn: "URLをコピー",
      saveTryDownloadBtn: "通常ダウンロードを試す",
      tryZipDownloadBtn: "ZIP直接保存を試す",
      tryZipShareBtn: "共有 / ZIPを保存",
      packingZipBtn: "ZIP作成中…",
      inappTryingBtn: "保存を要求中…",
      inappBlockedBtn: "アプリ側でブロックされました ✕",
      inappZipFailedTip:
        "❌ ZIPダウンロードが開きませんでした：X（Twitter）等のアプリ内ブラウザがZIP・blob保存をOSレベルで遮断しています。上の「URLをコピー」から Chrome / Safari で開けばワンタップでZIP保存できます！",
      inappFallbackFailedTip:
        "❌ 保存ダイアログが開きませんでした：X（Twitter）等のアプリ内ブラウザがOSレベルで保存を遮断しており、Web側からは回避できません。お手数ですが上の「URLをコピー」から Chrome / Safari で開いていただければ、長押し不要で一括・ZIP保存できます！",
      saveShareFailedTip:
        "❌ 共有・写真への保存はこのアプリ内ブラウザに拒否されました。上の「URLをコピー」から Chrome / Safari で開いて保存してください！",
      copyManualPrompt: "このURLをコピーして Chrome / Safari で開いてください:",
      zipInAppNotice:
        "この案内はアプリ内ブラウザ（X・LINE等）検出時のみ表示されます。アプリ内ではZIP・一括保存がブロックされるため、URLをコピーして Chrome / Safari で開いてください。ブラウザで開けば1枚ずつ長押しせずに全差分を一括・ZIP保存できます！",
      cdnModalEyebrow: "IMAGE ROUTING",
      cdnModalTitle: "画像配信ルート",
      cdnModeCascade: "標準ルート稼働中",
      cdnModePinned: "手動選択中",
      cdnCauseLabel: "ルーティング仕様",
      cdnRiskLabel: "制限・留意事項",
      cdnStateActive: "使用中",
      cdnStateReady: "待機中",
      cdnStateLocked: "保護ロック",
      cdnStateDown: "応答不可",
      cdnLockedBanner: "この ??? 直結経路は廃止済みで、現在はトラフィックを処理しません。",
      cdnDownBanner: "疎通確認に失敗したため選択できません。有効な経路へ自動切替済みです。",
      cdnOkBanner: "手動で選択された代替ルートで通信中です。",
      cdnRetryBtn: "再計測",
      cdnRestorePrimaryBtn: "第1経路へ戻す",
      cdnRouteManualTip: "ヒント：画像の読み込みや保存が不安定な場合は、利用可能なノードから手動で回線を切替えられます。",
    },
    kr: {
      brandTag: "표정 아카이브",
      creditsBtn: "저작권 및 면책조항",
      heroEyebrow: "SCHALE ARCHIVE · 비공식 팬메이드 표정 차분",
      heroTitle: "블루 아카이브 비공식 확장 표정 아카이브",
      heroDesc:
        "11명의 크리에이터가 제작한 145명 학생의 69,299개 비공식 표정 차분을 정리했습니다. 모든 자료는 작가가 직접 새로 그리거나 기존 일러스트를 바탕으로 2차 개변한 작품이며, 외형이 완전히 일치하는 공식 원본 리소스는 기본적으로 포함하지 않으며 미구현 데이터는 일절 수록하지 않습니다. 브라우저에서 무손실 PNG 변환 및 출처 복사를 원클릭으로 지원합니다.",
      heroNcTag: "상업 금지",
      heroNonCommercial: "비영리 팬 아카이브 · 무료 2차 창작 전용, 재판매 금지",
      changelogBtn: "업데이트 로그",
      heroDownloadsLabel: "누적 다운",
      siteAuthorLabel: "사이트 운영",
      heroFeedbackText: "건의사항이나 버그를 발견하시면 언제든 X(트위터)로 편하게 알려주세요!",
      changelogTitle: "업데이트 로그",
      changelogTotalDownloads: "누적 다운로드",
      changelogSourceGlobal: "전체 집계",
      changelogSourceLocal: "로컬 집계",
      changelogSourcePending: "D1 미연결",
      downloadsModalTitle: "누적 다운로드 수",
      downloadsUnitLabel: "회",
      downloadsModalDesc:
        "모든 방문자의 단일 PNG/WebP 저장 및 일괄·ZIP 내보내기에 포함된 차분 총횟수를 합산합니다.",
      downloadsApproxPrefix: "배지 축약 표시",
      telemetryTitle: "시스템 상태",
      telemetryFncTitle: "동적 API",
      telemetryFncDesc: "좋아요 및 집계",
      telemetryDbTitle: "클라우드 D1",
      telemetryDbDesc: "데이터베이스 동기화",
      telemetryCdnTitle: "스프라이트 CDN",
      telemetryEdgeTitle: "엣지 지연",
      telemetryEdgeDesc: "330+ 글로벌 노드",
      telemetryRecheckBtn: "측정",
      likeTooltipPrefix: "좋아요",
      upstreamLabel: "원본 오픈소스 프로젝트",
      upstreamBased: "Raun0129/MolluTalk 기반",
      upstreamNote: "모든 확장 표정은 MoeTalk 저장소에서 수집되었습니다. 원작자와 프로젝트를 응원해 주세요:",
      upstreamFuture:
        "✦ 지속 업데이트 예정: 앞으로도 다양한 작가와 다른 출처의 비공식 표정 차분을 꾸준히 추가 수집할 예정입니다.",
      spotlightTitle: "크리에이터 스포트라이트 · 11명의 제작자",
      spotlightRespectTag: "안내",
      spotlightRespectNotice:
        "일부 이미지에는 AI 보조 창작(AI 생성 바디에 수작업 표정 차분 결합 등)이 활용되었습니다. 제작 방식과 무관하게 모든 작품에는 작가들의 정성과 노력이 담겨 있으므로 창작자들의 노동 결과를 존중해 주시기 바랍니다.",
      spotlightIllegalNotice:
        "어떠한 불법적인 용도로의 사용도 엄격히 금지합니다.",
      creatorNewsTag: "NEW",
      creatorNewsTitle: "人名or朽神RM 님이 X에 오셨습니다!",
      creatorNewsDesc: "이 아카이브 이미지의 약 {pct}%가 이 작가님의 작품입니다! X에서 팔로우하고 최신 소식을 확인하세요.",
      creatorNewsCta: "X에서 팔로우",
      spotlightCreditNotice:
        "이 이미지를 보다 본격적인 공개 투고에 사용할 때(MoeTalk/MomoTalk 극장, 손그림 PV·매드무비, 더빙/보이스 드라마, 공략·스토리 영상, 창작 만화 등)는 설명란, 엔딩 크레딧 또는 고정 댓글에 해당 원작자를 표기해 주세요.",
      spotlightHint: "카드를 클릭하면 해당 제작자의 학생을 필터링합니다",
      scrollCue: "좌우 스크롤 ‹ ›",
      creatorBubble: "여기서 제작자 전환",
      setsLabel: "표정 세트",
      setsBubble: "여기서 의상·종류 전환",
      clearCreatorFilter: "전체 제작자 보기 ✕",
      collapseBtn: "접기",
      expandBtn: "펼치기",
      searchPlaceholder: "유우카, Yuuka, 优香, 세미나 또는 CharID...",
      sortShortSprites: "이미지순",
      sortShortName: "이름순",
      sortShortCid: "CharID",
      allSchools: "전체 학원",
      noStudentsFound: "검색 조건에 맞는 학생이 없습니다.",
      resetFilters: "필터 초기화",
      copyCreditShort: "출처 복사",
      copied: "복사됨!",
      artistLabel: "제작자:",
      downloadSetZip: "세트 ZIP",
      autoPlay: "▶ 자동재생",
      autoPause: "⏸ 정지",
      splitterExpand: "위로 끌어 목록 확장",
      splitterRestore: "눌러서 큰 미리보기 펼치기",
      splitterBubble: "↕ 위로 끌어 목록 크게 보기",
      stageShortcuts: "썸네일 클릭 · ← → 이동 · 휠 확대",
      selectSprite: "+ 담기",
      selectedSprite: "✓ 담김",
      copyPng: "PNG 복사",
      copyWebp: "WebP 복사",
      copyImage: "이미지 복사",
      copyWebpClipboardHint: "브라우저 클립보드는 PNG 형식만 지원하여 무손실 PNG로 복사됩니다. WebP 파일은 오른쪽 저장 버튼을 이용해 주세요.",
      downloadPng: "PNG 저장",
      downloadWebp: "WebP 저장",
      selectAllVisible: "☑ 전체 선택",
      deselectAllVisible: "☐ 해제",
      filterLabelPlaceholder: "번호/표정 필터...",
      allMoods: "전체",
      footerTitle: "Kivotos Expression Archive (MIT 오픈소스)",
      footerDisclaimer:
        "비영리 팬 아카이브입니다. 표정 차분의 권리는 11명의 원작자에게, 메타데이터는 MoeTalk에, 원작 IP는 NEXON Games & Yostar에 있습니다.",
      viewFullTerms: "전체 출처 및 삭제 요청 안내",
      basketSelected: "개 선택됨",
      clearBtn: "비우기",
      downloadDirect: "개별 일괄 저장",
      downloadZip: "ZIP 다운로드",
      copyCreditToast: "출처 복사",
      modalTitle: "제작자 목록 · 출처 · 면책 조항",
      namedTag: "표정명 포함",
      vipShareLine: "전체 차분의 약 {pct}%",
      charsUnit: "명",
      spritesUnit: "장",
      akaPrefix: "구 닉네임: ",
      akaLabel: "이전",
      groupDefault: "기본",
      groupOld: "구버전",
      groupSetPrefix: "세트 ",
      clipboardFail: "클립보드 복사가 차단되었습니다. PNG 저장을 이용해 주세요.",
      creatorFilterPrefix: "제작자: ",
      toastSavePhoto: "앨범에 저장",
      saveModalTitle: "이미지를 기기에 저장",
      zipModalTitle: "일괄·ZIP은 기본 브라우저에서",
      tipBadgeLabel: "TIP",
      saveInAppBadge: "인앱 브라우저 감지 시에만 표시",
      spotlightMobileTip:
        "X(트위터) 등 인앱 브라우저에서는 사진·ZIP 저장이 제한될 수 있습니다. ⋯ 메뉴에서 Chrome·Safari 등 기본 브라우저로 여시면 가장 안정적입니다.",
      copyLinkShort: "링크 복사",
      saveDirectWebpBtn: "원본 직접 저장 (WebP)",
      inappDownloadStartedTip:
        "HTTPS 직접 다운로드를 요청했습니다 (이 창은 인앱 브라우저에서만 뜹니다). 그래도 아무 반응이 없다면 링크를 복사해 Chrome / Safari에서 열어주세요. 기본 브라우저에서는 하나씩 길게 누를 필요 없이 한 번에 일괄·ZIP 다운로드가 가능합니다!",
      saveInAppTip:
        "이 안내 창은 인앱 브라우저(X·트위터·카카오톡 등)가 감지되었을 때만 표시됩니다. 앱 자체 제한으로 다운로드나 길게 누르기가 막힐 수 있습니다. 아래 버튼이나 길게 누르기가 전혀 작동하지 않는다면 반드시 ⋯ → '브라우저로 열기' 또는 링크 복사로 Chrome / Safari에서 열어주세요. 기본 브라우저에서는 일일이 길게 누르지 않고 한꺼번에 모두 저장할 수 있습니다!",
      saveLongPressTip: "👆 위 이미지를 길게 누르기 → '사진에 저장' (PNG)",
      saveShareBtn: "공유 / 앨범에 저장",
      saveCopyLinkBtn: "링크 복사",
      saveTryDownloadBtn: "직접 다운로드 시도",
      tryZipDownloadBtn: "ZIP 직접 다운로드 시도",
      tryZipShareBtn: "공유 / ZIP 저장",
      packingZipBtn: "ZIP 압축 중…",
      inappTryingBtn: "다운로드 확인 중…",
      inappBlockedBtn: "인앱 브라우저에서 차단됨 ✕",
      inappZipFailedTip:
        "❌ ZIP 다운로드 창이 뜨지 않았습니다. X(트위터) 등 인앱 브라우저에서 ZIP 및 blob 다운로드를 차단하고 있습니다. 위 '링크 복사'로 Chrome / Safari에서 여시면 한 번에 ZIP 저장이 가능합니다!",
      inappFallbackFailedTip:
        "❌ 다운로드 창이 뜨지 않았습니다. X(트위터) 등 인앱 브라우저 자체에서 저장 기능을 차단한 상태로 웹에서 우회할 수 없습니다. 위 '링크 복사'를 눌러 Chrome / Safari로 열면 한 번에 모두 저장할 수 있습니다!",
      saveShareFailedTip:
        "❌ 공유 / 앨범 저장 호출이 인앱 브라우저에서 차단되었거나 실패했습니다. 위 '링크 복사'로 Chrome / Safari에서 열어주세요!",
      copyManualPrompt: "이 주소를 복사해서 Chrome / Safari로 열어주세요:",
      zipInAppNotice:
        "이 안내는 인앱 브라우저 감지 시에만 표시됩니다. 인앱 브라우저에서는 ZIP·일괄 저장이 차단되므로 링크를 복사해 Chrome / Safari로 열어주세요. 기본 브라우저로 열면 하나씩 길게 누를 필요 없이 선택한 이미지나 전체 ZIP을 한 번에 간편하게 내려받을 수 있습니다!",
      cdnModalEyebrow: "IMAGE ROUTING",
      cdnModalTitle: "이미지 전송 경로",
      cdnModeCascade: "기본 경로 가동 중",
      cdnModePinned: "수동 선택됨",
      cdnCauseLabel: "라우팅 방식",
      cdnRiskLabel: "제한 및 유의사항",
      cdnStateActive: "사용 중",
      cdnStateReady: "대기 중",
      cdnStateLocked: "보호 잠금",
      cdnStateDown: "연결 불가",
      cdnLockedBanner: "이 ??? 직접 경로는 종료되어 더 이상 트래픽을 처리하지 않습니다.",
      cdnDownBanner: "상태 확인에 실패하여 선택할 수 없으며, 다음 가용 경로로 자동 전환되었습니다.",
      cdnOkBanner: "수동 지정한 보조 경로로 연결되어 있습니다.",
      cdnRetryBtn: "재측정",
      cdnRestorePrimaryBtn: "기본 경로 복귀",
      cdnRouteManualTip: "안내: 이미지 로드나 다운로드가 불안정할 경우 사용 가능한 노드를 눌러 수동으로 경로를 전환할 수 있습니다.",
    },
    zh_cn: {
      brandTag: "拓展差分档案馆",
      creditsBtn: "版权与免责声明",
      heroEyebrow: "SCHALE ARCHIVE · 社区同人拓展差分展示馆",
      heroTitle: "蔚蓝档案 非官方拓展表情差分海外归档站",
      heroDesc:
        "收录来自 11 位中文社区画师/作者的 145 位学生、共 69,299 张非官方拓展差分立绘。全库均为社区作者独立绘制或基于原立绘二创改绘，基本上不含外观完全一致的官方原版素材，亦不收录任何未实装的官方数据。支持多语搜索、点击预览对比、浏览器端无损转 PNG 及一键复制英文署名。",
      heroNcTag: "禁止商用",
      heroNonCommercial: "非营利同人归档 · 仅供免费二创使用，严禁转售牟利",
      changelogBtn: "更新日志",
      heroDownloadsLabel: "累计下载",
      siteAuthorLabel: "网站作者",
      heroFeedbackText: "如果有建议或发现 Bug，欢迎随时来推特向我反馈哦～",
      changelogTitle: "更新日志",
      changelogTotalDownloads: "累计下载次数",
      changelogSourceGlobal: "全站统计",
      changelogSourceLocal: "本地统计",
      changelogSourcePending: "待绑定 D1",
      downloadsModalTitle: "累计下载次数",
      downloadsUnitLabel: "次",
      downloadsModalDesc:
        "统计全站所有单张 PNG/WebP 导出以及批量下载、ZIP 打包中包含的立绘总张数。",
      downloadsApproxPrefix: "首页胶囊缩写",
      telemetryTitle: "系统链路",
      telemetryFncTitle: "动态 API",
      telemetryFncDesc: "点赞与导出统计",
      telemetryDbTitle: "云端 D1",
      telemetryDbDesc: "数据库读写",
      telemetryCdnTitle: "图床链路",
      telemetryEdgeTitle: "边缘延迟",
      telemetryEdgeDesc: "330+ 节点全球直连",
      telemetryRecheckBtn: "测速",
      likeTooltipPrefix: "获赞",
      upstreamLabel: "上游开源项目致谢",
      upstreamBased: "基于 Raun0129/MolluTalk 衍生",
      upstreamNote: "本站所有差分数据与元数据均提取自开源项目 MoeTalk，欢迎前往支持原作者与仓库：",
      upstreamFuture:
        "✦ 持续扩展中：本站后续还将陆续收集更多来源与其他创作者的优质非官方差分，保持长期更新。",
      spotlightTitle: "11 位原作者荣誉墙 · Creator Spotlight",
      spotlightRespectTag: "注意",
      spotlightRespectNotice:
        "部分图片使用了 AI 辅助创作（例如表情为画师手绘、立绘底稿辅以 AI 生成等）。但不论何种形式，每份作品都凝聚着创作者的大量心血，请大家尊重画师们的劳动成果。",
      spotlightIllegalNotice:
        "严禁将作品用于任何非法用途。",
      creatorNewsTag: "NEW",
      creatorNewsTitle: "人名or朽神RM 开通 X 啦！",
      creatorNewsDesc: "本站 {pct}% 的图片都出自他手！快去关注他，第一时间看到老师的最新动态。",
      creatorNewsCta: "前往 X 关注",
      spotlightCreditNotice:
        "若将这些图片用于较正式的公开投稿（如 MoeTalk/MomoTalk 剧场、手书动画、配音小剧场、有声漫画、剧情/攻略视频或同人长漫画等），请在简介、片尾致谢或评论区置顶中注明对应的原作者来源。",
      spotlightHint: "点击卡片即可筛选该作者绘制的角色",
      scrollCue: "可左右滑动 ‹ ›",
      creatorBubble: "点此切换差分作者",
      setsLabel: "差分分组",
      setsBubble: "点此切换服装/差分类型",
      clearCreatorFilter: "显示全部作者 ✕",
      collapseBtn: "收起",
      expandBtn: "展开",
      searchPlaceholder: "搜索 优香 / Yuuka / ユウカ / 研讨会 / CharID...",
      sortShortSprites: "差分最多",
      sortShortName: "名称 A–Z",
      sortShortCid: "CharID",
      allSchools: "全部学园",
      noStudentsFound: "没有找到符合条件的角色。",
      resetFilters: "重置筛选",
      copyCreditShort: "复制署名",
      copied: "已复制!",
      artistLabel: "差分作者:",
      downloadSetZip: "整组 ZIP",
      autoPlay: "▶ 轮播",
      autoPause: "⏸ 暂停",
      splitterExpand: "上拉扩大选图 · 拖动调节",
      splitterRestore: "下拉或点击展开大图预览",
      splitterBubble: "↕ 上拉收起预览·放大选图",
      stageShortcuts: "点击缩略图切换 · ← → 步进 · 滚轮缩放",
      selectSprite: "+ 加入打包",
      selectedSprite: "✓ 已加入",
      copyPng: "复制 PNG",
      copyWebp: "复制 WebP",
      copyImage: "复制图片",
      copyWebpClipboardHint: "当前浏览器剪贴板仅支持写入 PNG 格式，点击将写入无损 PNG；如需 .webp 文件请点击右侧「下载 WebP」。",
      downloadPng: "下载 PNG",
      downloadWebp: "下载 WebP",
      selectAllVisible: "☑ 全选本组",
      deselectAllVisible: "☐ 取消全选",
      filterLabelPlaceholder: "按编号或表情过滤...",
      allMoods: "全部情绪",
      footerTitle: "Kivotos Expression Archive (MIT 开源展示站)",
      footerDisclaimer:
        "非盈利同人公益归档站。拓展差分版权归上述 11 位原作者所有，上游数据来自 ggg555ttt/MoeTalk，原游戏 IP 归 NEXON Games & Yostar 所有。",
      viewFullTerms: "查看完整作者名单与联系说明",
      basketSelected: "张已选",
      clearBtn: "清空",
      downloadDirect: "批量直接下载",
      downloadZip: "打包下载 ZIP",
      copyCreditToast: "复制英文署名",
      modalTitle: "原作者名单 · 开源致谢 · 版权与免责声明",
      namedTag: "含表情命名",
      vipShareLine: "全站约 {pct}% 差分",
      charsUnit: "角色",
      spritesUnit: "张",
      akaPrefix: "原名/别名: ",
      akaLabel: "曾用",
      groupDefault: "默认",
      groupOld: "旧版",
      groupSetPrefix: "组 ",
      clipboardFail: "浏览器限制了剪贴板写入图片，请使用下载 PNG。",
      creatorFilterPrefix: "作者筛选: ",
      toastSavePhoto: "存入相册",
      saveModalTitle: "保存图片到手机相册",
      zipModalTitle: "请到系统浏览器批量/下 ZIP",
      tipBadgeLabel: "提示",
      saveInAppBadge: "仅检测到内置浏览器时出现",
      spotlightMobileTip:
        "在 X (推特) / 微信等内置浏览器中可能不方便保存图片或 ZIP 包，建议点右上/底部 ⋯ 选择「在浏览器中打开」使用 Safari / Chrome 下载！",
      copyLinkShort: "复制链接",
      saveDirectWebpBtn: "HTTPS 原图直下 (WebP)",
      inappDownloadStartedTip:
        "已发起 HTTPS 原图直链下载（说明：本面板仅在检测到内置浏览器时出现）。如果依然没有任何反应，说明当前 App 彻底屏蔽了网页下载，请务必点击上方「复制链接」改用 Safari / Chrome 打开——去系统浏览器后就能一键批量下载或下 ZIP，不用一张张长按！",
      saveInAppTip:
        "注意：本面板仅在检测到内置浏览器（如 X / 推特、微信等）时才会出现。由于这类 App 自带浏览器会拦截网页下载甚至屏蔽长按保存，您可以先尝试长按下方图片或点击底部按钮；如果真的还是没有任何反应，那就必须复制链接（或点右上/底部 ⋯）到 Safari / Chrome 浏览器中去下载！到了正常浏览器后下载会非常方便，可以直接一口气全选批量下载或打包 ZIP，不用一张一张长按！",
      saveLongPressTip: "👆 长按上方立绘图片 → 选择「保存到相册 / 存储图像」（无损 PNG）",
      saveShareBtn: "系统分享 / 存入相册",
      saveCopyLinkBtn: "复制链接用浏览器打开",
      saveTryDownloadBtn: "仍尝试直接下载",
      tryZipDownloadBtn: "仍尝试直接下载 ZIP",
      tryZipShareBtn: "系统分享 / 保存 ZIP",
      packingZipBtn: "正在打包 ZIP…",
      inappTryingBtn: "正在尝试唤醒下载…",
      inappBlockedBtn: "已被内置浏览器拦截 ✕",
      inappZipFailedTip:
        "❌ 未检测到 ZIP 下载弹出：当前 App 内置浏览器同样拦截了 ZIP 打包下载（属于软件自身的限制，网页端无法绕过）。实在不行请不用再试了，点击上方「复制链接」去 Safari / Chrome 打开，就能一键打包下好整组 ZIP！",
      inappFallbackFailedTip:
        "❌ 未检测到任何下载或保存弹窗：当前 App 内置浏览器已在底层彻底屏蔽了网页下载（这是软件自身的限制，网页端无法绕过）。实在不行请不用再试了，直接点击上方「复制链接」到 Safari / Chrome 打开，就能一口气全选批量下载！",
      saveShareFailedTip:
        "❌ 系统分享 / 存入相册调用失败：当前 App 内置浏览器拦截了文件分享权限。请点击上方「复制链接」前往 Safari / Chrome 打开即可顺畅保存或批量打包！",
      copyManualPrompt: "请长按全选复制下方链接，再到 Safari / Chrome 打开：",
      zipInAppNotice:
        "说明：本提示仅在检测到 App 内置浏览器（如 X / 推特、微信等）时才会出现，这类内置环境通常会拦截批量下载与 ZIP 打包。请点击上方复制链接（或点 ⋯ → 在浏览器中打开）前往 Safari / Chrome 下载——到了系统浏览器后非常方便，可以一口气全下、整组 ZIP 一键打包保存，完全不用一张一张长按！",
      cdnModalEyebrow: "IMAGE ROUTING",
      cdnModalTitle: "图像分发链路",
      cdnModeCascade: "默认主链路运行中",
      cdnModePinned: "已手动指定",
      cdnCauseLabel: "路由机制",
      cdnRiskLabel: "局限与风险",
      cdnStateActive: "使用中",
      cdnStateReady: "待命",
      cdnStateLocked: "保护锁定",
      cdnStateDown: "不可用",
      cdnLockedBanner: "该 ??? 直连线路已停用，不再承接流量。",
      cdnDownBanner: "该节点探测异常，当前不可选择，已自动切换至下一可用节点。",
      cdnOkBanner: "当前正通过手动指定的备用链路加载。",
      cdnRetryBtn: "重新探测",
      cdnRestorePrimaryBtn: "切回主链路",
      cdnRouteManualTip: "提示：若图片加载或导出下载异常，可点击任意可用节点手动切换备用线路。",
    },
    zh_tw: {
      brandTag: "擴展差分檔案館",
      creditsBtn: "版權與免責聲明",
      heroEyebrow: "SCHALE ARCHIVE · 社群同人擴展差分展示館",
      heroTitle: "蔚藍檔案 非官方擴展表情差分歸檔站",
      heroDesc:
        "收錄 11 位社群作者繪製的 145 位學生、共 69,299 張非官方擴展差分。全庫均為社群作者獨立繪製或基於原立繪二創改繪，基本上不含外觀完全一致的官方原版素材，亦不收錄任何未實裝的官方資料。支援多語檢索、點擊切換預覽、瀏覽器無損轉 PNG 與一鍵複製英文署名。",
      heroNcTag: "禁止商用",
      heroNonCommercial: "非營利同人歸檔 · 僅供免費二創使用，嚴禁轉售牟利",
      changelogBtn: "更新日誌",
      heroDownloadsLabel: "累計下載",
      siteAuthorLabel: "網站作者",
      heroFeedbackText: "如果有建議或發現 Bug，歡迎隨時來推特向我反饋哦～",
      changelogTitle: "更新日誌",
      changelogTotalDownloads: "累計下載次數",
      changelogSourceGlobal: "全站統計",
      changelogSourceLocal: "本地統計",
      changelogSourcePending: "待綁定 D1",
      downloadsModalTitle: "累計下載次數",
      downloadsUnitLabel: "次",
      downloadsModalDesc:
        "統計全站所有單張 PNG/WebP 匯出以及批次下載、ZIP 打包中包含的立繪總張數。",
      downloadsApproxPrefix: "首頁膠囊縮寫",
      telemetryTitle: "系統鏈路",
      telemetryFncTitle: "動態 API",
      telemetryFncDesc: "點讚與匯出統計",
      telemetryDbTitle: "雲端 D1",
      telemetryDbDesc: "資料庫讀寫",
      telemetryCdnTitle: "圖床鏈路",
      telemetryEdgeTitle: "邊緣延遲",
      telemetryEdgeDesc: "330+ 節點全球直連",
      telemetryRecheckBtn: "測速",
      likeTooltipPrefix: "獲讚",
      upstreamLabel: "上游開源專案致謝",
      upstreamBased: "基於 Raun0129/MolluTalk 衍生",
      upstreamNote: "本站所有差分與元數據均提取自開源專案 MoeTalk，歡迎前往支持原作者：",
      upstreamFuture:
        "✦ 持續擴展中：本站後續還將陸續收錄更多來源與創作者的優質非官方差分，保持長期更新。",
      spotlightTitle: "11 位社群原作者榮譽牆 · Creator Spotlight",
      spotlightRespectTag: "注意",
      spotlightRespectNotice:
        "部分圖片使用了 AI 輔助創作（例如表情為畫師手繪、立繪底稿輔以 AI 生成等）。但不論何種形式，每份作品都凝聚著創作者的大量心血，請大家尊重畫師們的勞動成果。",
      spotlightIllegalNotice:
        "嚴禁將作品用於任何非法用途。",
      creatorNewsTag: "NEW",
      creatorNewsTitle: "人名or朽神RM 開通 X 啦！",
      creatorNewsDesc: "本站 {pct}% 的圖片都出自他手！快去追蹤他，第一時間看到老師的最新動態。",
      creatorNewsCta: "前往 X 追蹤",
      spotlightCreditNotice:
        "若將這些圖片用於較正式的公開投稿（如 MoeTalk/MomoTalk 劇場、手書動畫、配音小劇場、有聲漫畫、劇情/攻略影片或同人長漫畫等），請在簡介、片尾致謝或留言區置頂中註明對應的原作者來源。",
      spotlightHint: "點擊卡片篩選該作者繪製的角色 · 點擊主頁連結支持作者",
      scrollCue: "可左右滑動 ‹ ›",
      creatorBubble: "點此切換差分作者",
      setsLabel: "差分分組",
      setsBubble: "點此切換服裝/差分類型",
      clearCreatorFilter: "顯示全部作者 ✕",
      collapseBtn: "收起",
      expandBtn: "展開",
      searchPlaceholder: "搜尋 佑香 / Yuuka / ユウカ / CharID...",
      sortShortSprites: "差分最多",
      sortShortName: "名稱 A–Z",
      sortShortCid: "CharID",
      allSchools: "全部學園",
      noStudentsFound: "沒有找到符合條件的角色。",
      resetFilters: "重設篩選",
      copyCreditShort: "複製署名",
      copied: "已複製!",
      artistLabel: "差分作者:",
      downloadSetZip: "整組 ZIP",
      autoPlay: "▶ 輪播",
      autoPause: "⏸ 暫停",
      splitterExpand: "上拉擴大選圖 · 拖動調節",
      splitterRestore: "下拉或點擊展開大圖預覽",
      splitterBubble: "↕ 上拉收起預覽·放大選圖",
      stageShortcuts: "點擊縮圖切換 · ← → 步進 · 滾輪縮放",
      selectSprite: "+ 加入打包",
      selectedSprite: "✓ 已加入",
      copyPng: "複製 PNG",
      copyWebp: "複製 WebP",
      copyImage: "複製圖片",
      copyWebpClipboardHint: "瀏覽器剪貼簿僅支援寫入 PNG 格式，點擊將寫入無損 PNG；如需 .webp 檔案請點擊右側「下載 WebP」。",
      downloadPng: "下載 PNG",
      downloadWebp: "下載 WebP",
      selectAllVisible: "☑ 全選本組",
      deselectAllVisible: "☐ 取消",
      filterLabelPlaceholder: "按編號或表情篩選...",
      allMoods: "全部情緒",
      footerTitle: "Kivotos Expression Archive (MIT 開源展示站)",
      footerDisclaimer:
        "非營利同人歸檔站。擴展差分版權歸 11 位原作者所有，上游資料來自 ggg555ttt/MoeTalk，原遊戲 IP 歸 NEXON Games & Yostar 所有。",
      viewFullTerms: "查看完整作者名單與聯繫說明",
      basketSelected: "張已選",
      clearBtn: "清空",
      downloadDirect: "批次直接下載",
      downloadZip: "打包下載 ZIP",
      copyCreditToast: "複製英文署名",
      modalTitle: "原作者名單 · 開源致謝 · 版權與免責聲明",
      namedTag: "含表情命名",
      vipShareLine: "全站約 {pct}% 差分",
      charsUnit: "角色",
      spritesUnit: "張",
      akaPrefix: "原名/別名: ",
      akaLabel: "曾用",
      groupDefault: "預設",
      groupOld: "舊版",
      groupSetPrefix: "組 ",
      clipboardFail: "瀏覽器限制寫入剪貼簿圖片，請使用下載 PNG。",
      creatorFilterPrefix: "作者篩選: ",
      toastSavePhoto: "存入相簿",
      saveModalTitle: "儲存圖片到手機相簿",
      zipModalTitle: "請至系統瀏覽器批次/下載 ZIP",
      tipBadgeLabel: "提示",
      saveInAppBadge: "僅於偵測到內建瀏覽器時顯示",
      spotlightMobileTip:
        "在 X (Twitter) / LINE 等 App 內建瀏覽器中可能不便儲存圖片或 ZIP 壓縮檔，建議點選 ⋯「在瀏覽器中開啟」用 Safari / Chrome 下載！",
      copyLinkShort: "複製連結",
      saveDirectWebpBtn: "HTTPS 原圖直下 (WebP)",
      inappDownloadStartedTip:
        "已發起 HTTPS 原圖直鏈下載（說明：此面板僅於偵測到內建瀏覽器時顯示）。若依然沒有任何反應，表示此 App 封鎖了網頁下載，請務必點擊上方「複製連結」改用 Safari / Chrome 開啟——到正常瀏覽器後即可一鍵批次全下，不用一張一張長按！",
      saveInAppTip:
        "說明：此面板僅在偵測到 App 內建瀏覽器（如 X / Twitter、LINE 等）時才會出現。因內建瀏覽器會攔截網頁下載甚至封鎖長按儲存，您可先試著長按下方圖片或點擊底部按鈕；若真的還是沒有任何反應，就必須複製連結（或點 ⋯ → 在瀏覽器中開啟）到 Safari / Chrome 下載！到系統瀏覽器後非常方便，能一口氣全選批次下載或打包 ZIP，不用一張一張慢慢長按！",
      saveLongPressTip: "👆 長按上方立繪圖片 → 選擇「儲存圖片 / 加入相簿」（無損 PNG）",
      saveShareBtn: "系統分享 / 存入相簿",
      saveCopyLinkBtn: "複製連結用瀏覽器開啟",
      saveTryDownloadBtn: "仍嘗試直接下載",
      tryZipDownloadBtn: "仍嘗試直接下載 ZIP",
      tryZipShareBtn: "系統分享 / 儲存 ZIP",
      packingZipBtn: "正在打包 ZIP…",
      inappTryingBtn: "正在嘗試喚醒下載…",
      inappBlockedBtn: "已被內建瀏覽器攔截 ✕",
      inappZipFailedTip:
        "❌ 未偵測到 ZIP 下載彈窗：此 App 內建瀏覽器同樣封鎖了 ZIP 打包下載（屬 App 本身限制，網頁無法繞過）。若實在無法儲存請不用再試，點擊上方「複製連結」改用 Safari / Chrome 開啟，即可一鍵打包下載整組 ZIP！",
      inappFallbackFailedTip:
        "❌ 未偵測到任何下載或儲存彈窗：此 App 內建瀏覽器已在底層徹底封鎖網頁下載（屬 App 本身限制，網頁無法繞過）。若實在無法儲存請不用再試，直接點擊上方「複製連結」改用 Safari / Chrome 開啟，即可一口氣全選批次下載！",
      saveShareFailedTip:
        "❌ 系統分享 / 存入相簿呼叫失敗：此 App 內建瀏覽器封鎖了檔案分享權限。請點擊上方「複製連結」改用 Safari / Chrome 開啟即可順暢儲存或批次打包！",
      copyManualPrompt: "請全選複製下方連結，再到 Safari / Chrome 開啟：",
      zipInAppNotice:
        "說明：此提示僅於偵測到 App 內建瀏覽器（如 X / Twitter、LINE 等）時才會出現，內建環境會攔截批次與 ZIP 下載。請複製連結（或點 ⋯ → 在瀏覽器中開啟）前往 Safari / Chrome 下載——到系統瀏覽器後即可一口氣全下、一鍵打包整組 ZIP，完全不用一張一張長按！",
      cdnModalEyebrow: "IMAGE ROUTING",
      cdnModalTitle: "圖像分發鏈路",
      cdnModeCascade: "預設主鏈路運行中",
      cdnModePinned: "已手動指定",
      cdnCauseLabel: "路由機制",
      cdnRiskLabel: "局限與風險",
      cdnStateActive: "使用中",
      cdnStateReady: "待命",
      cdnStateLocked: "保護鎖定",
      cdnStateDown: "不可用",
      cdnLockedBanner: "該 ??? 直連線路已停用，不再承接流量。",
      cdnDownBanner: "此節點探測異常，目前無法選取，已自動切換至下一可用節點。",
      cdnOkBanner: "目前正透過手動指定的備用鏈路載入。",
      cdnRetryBtn: "重新探測",
      cdnRestorePrimaryBtn: "切回主鏈路",
      cdnRouteManualTip: "提示：若圖片載入或匯出下載異常，可點擊任意可用節點手動切換備用鏈路。",
    },
    id: {
      brandTag: "ARSIP EKSPRESI",
      creditsBtn: "Hak Cipta & Penafian",
      heroEyebrow: "ARSIP SCHALE · SPRITE BUATAN KOMUNITAS",
      heroTitle: "Arsip Ekspresi Tidak Resmi Blue Archive",
      heroDesc:
        "Menghimpun 69,299 ekspresi karakter buatan penggemar untuk 145 murid karya 11 ilustrator komunitas Tiongkok. Seluruh gambar digambar dari nol secara mandiri atau diedit sebagai karya fan dari ilustrasi yang ada—pada dasarnya tidak memuat aset resmi yang tampilannya identik sepenuhnya dan tidak menyertakan data game yang belum dirilis. Mendukung pencarian multibahasa, konversi WebP ke PNG lossless langsung di browser, serta salin kredit kreator sekali klik.",
      heroNcTag: "NON-KOMERSIAL",
      heroNonCommercial: "Arsip penggemar non-profit · Gratis untuk karya fan, dilarang dijual kembali",
      changelogBtn: "Log Pembaruan",
      heroDownloadsLabel: "Total Unduhan",
      siteAuthorLabel: "Pengelola",
      heroFeedbackText: "Punya saran atau menemukan bug? Hubungi saya di X kapan saja!",
      changelogTitle: "Log Pembaruan",
      changelogTotalDownloads: "Total Unduhan",
      changelogSourceGlobal: "Global",
      changelogSourceLocal: "Lokal",
      changelogSourcePending: "Menunggu D1",
      downloadsModalTitle: "Total Ekspor Kumulatif",
      downloadsUnitLabel: "ekspor",
      downloadsModalDesc:
        "Mencatat total unduhan PNG/WebP satuan serta gambar di dalam unduhan massal dan paket ZIP dari seluruh pengunjung.",
      downloadsApproxPrefix: "Tampilan lencana",
      telemetryTitle: "Telemetri Sistem",
      telemetryFncTitle: "Fungsi API",
      telemetryFncDesc: "Penghitung suka & statistik",
      telemetryDbTitle: "Cloud D1",
      telemetryDbDesc: "Penyimpanan basis data",
      telemetryCdnTitle: "CDN Gambar",
      telemetryEdgeTitle: "Latensi Edge",
      telemetryEdgeDesc: "330+ PoP global",
      telemetryRecheckBtn: "Cek Ulang",
      likeTooltipPrefix: "Suka",
      upstreamLabel: "PROYEK OPEN-SOURCE SUMBER",
      upstreamBased: "Berbasis Raun0129/MolluTalk",
      upstreamNote:
        "Seluruh ekspresi kustom dan metadata dikurasi dari repositori MoeTalk. Dukung proyek sumber dan para kreatornya di bawah ini:",
      upstreamFuture:
        "✦ Terus Diperbarui: Paket ekspresi buatan penggemar dari kreator dan sumber komunitas lainnya juga akan terus dikumpulkan di sini secara berkala.",
      spotlightTitle: "Sorotan Kreator · 11 Ilustrator Komunitas",
      spotlightRespectTag: "PERHATIAN",
      spotlightRespectNotice:
        "Sebagian gambar menggunakan bantuan AI (misalnya ekspresi wajah digambar manual di atas pose dasar berbantuan AI). Apa pun prosesnya, setiap karya memuat dedikasi kreatornya—mohon hormati kerja keras para ilustrator.",
      spotlightIllegalNotice: "Dilarang keras digunakan untuk tujuan melanggar hukum.",
      creatorNewsTag: "BARU",
      creatorNewsTitle: "人名or朽神RM kini hadir di X!",
      creatorNewsDesc: "Sekitar {pct}% gambar di arsip ini merupakan karyanya — ikuti beliau di X untuk pembaruan terbaru!",
      creatorNewsCta: "Ikuti di X",
      spotlightCreditNotice:
        "Saat menggunakan gambar ini untuk unggahan publik yang lebih formal (seperti video MoeTalk/MomoTalk, dubbing komik, PV gambar tangan, atau video panduan/lore), mohon cantumkan kredit kreator aslinya di deskripsi, kredit akhir, atau komentar tersemat.",
      spotlightHint: "Klik kartu kreator untuk menyaring murid karyanya · Kunjungi halaman mereka untuk mendukung",
      scrollCue: "Geser / ‹ ›",
      creatorBubble: "Ganti kreator ekspresi",
      setsLabel: "Set Ekspresi",
      setsBubble: "Ganti kostum & set ekspresi",
      clearCreatorFilter: "Tampilkan Semua Kreator ✕",
      collapseBtn: "Ciutkan",
      expandBtn: "Perluas",
      searchPlaceholder: "Cari Yuuka, 优香, ユウカ, 유우카, Seminar...",
      sortShortSprites: "Terbanyak",
      sortShortName: "A–Z",
      sortShortCid: "CharID",
      allSchools: "Semua Sekolah",
      noStudentsFound: "Tidak ada murid yang cocok dengan pencarian atau filter saat ini.",
      resetFilters: "Reset Filter",
      copyCreditShort: "Salin Kredit",
      copied: "Tersalin!",
      artistLabel: "Kreator:",
      downloadSetZip: "ZIP Set",
      autoPlay: "▶ Putar",
      autoPause: "⏸ Jeda",
      splitterExpand: "Tarik ke Atas / Perluas Grid",
      splitterRestore: "Tarik atau Ketuk untuk Buka Pratinjau",
      splitterBubble: "↕ Tarik ke atas untuk perluas grid",
      stageShortcuts: "Klik Miniatur · ← → Ganti · Gulir untuk Zoom",
      selectSprite: "+ Pilih",
      selectedSprite: "✓ Dipilih",
      copyPng: "Salin PNG",
      copyWebp: "Salin WebP",
      copyImage: "Salin Gambar",
      copyWebpClipboardHint: "Clipboard browser hanya menerima gambar format PNG sehingga disalin sebagai PNG lossless; untuk file .webp gunakan Unduh WebP di sebelah kanan.",
      downloadPng: "Unduh PNG",
      downloadWebp: "Unduh WebP",
      selectAllVisible: "☑ Pilih Semua",
      deselectAllVisible: "☐ Batal Pilih",
      filterLabelPlaceholder: "Filter # atau emosi...",
      allMoods: "Semua Emosi",
      footerTitle: "Kivotos Expression Archive (Etalase Open-Source MIT)",
      footerDisclaimer:
        "Arsip penggemar non-komersial. Hak cipta sprite ekspresi kustom milik 11 kreator komunitas asli; metadata sumber dari ggg555ttt/MoeTalk; IP Blue Archive milik NEXON Games & Yostar.",
      viewFullTerms: "Kredit & Pemberitahuan Kreator",
      basketSelected: "gambar dipilih",
      clearBtn: "Kosongkan",
      downloadDirect: "Unduh Massal",
      downloadZip: "Unduh ZIP",
      copyCreditToast: "Salin Kredit",
      modalTitle: "Kreator, Kredit Open-Source & Penafian",
      namedTag: "Berlabel Emosi",
      vipShareLine: "~{pct}% dari Total Arsip",
      charsUnit: "karakter",
      spritesUnit: "gambar",
      akaPrefix: "alias: ",
      akaLabel: "alias",
      groupDefault: "Bawaan",
      groupOld: "Lama",
      groupSetPrefix: "Set ",
      clipboardFail: "Clipboard diblokir browser; silakan gunakan tombol Unduh.",
      creatorFilterPrefix: "Kreator: ",
      toastSavePhoto: "Simpan ke Galeri",
      saveModalTitle: "Simpan Gambar ke Perangkat",
      zipModalTitle: "Buka di Browser untuk Unduh Massal / ZIP",
      tipBadgeLabel: "TIPS",
      saveInAppBadge: "HANYA TAMPIL DI BROWSER DALAM APLIKASI",
      spotlightMobileTip:
        "Browser bawaan X (Twitter) & aplikasi lain sering memblokir unduhan gambar atau ZIP. Ketuk ⋯ → Buka di Chrome / Safari agar unduhan lancar!",
      copyLinkShort: "Salin Tautan",
      saveDirectWebpBtn: "Unduh Langsung WebP",
      inappDownloadStartedTip:
        "Unduhan langsung HTTPS telah dimulai (panel ini hanya muncul di browser dalam aplikasi). Jika tidak ada reaksi sama sekali, silakan buka halaman ini di Chrome atau Safari — di sana Anda bisa mengunduh massal atau ZIP sekali ketuk tanpa menahan gambar satu per satu!",
      saveInAppTip:
        "Panel ini muncul karena terdeteksi browser dalam aplikasi (X / Twitter, WeChat, dll.) yang kerap memblokir penyimpanan file. Coba tekan lama gambar di atas atau tombol di bawah — jika tetap tidak merespons, buka situs ini di Chrome / Safari (⋯ → Buka di Browser atau Salin Tautan) untuk mengunduh semuanya sekaligus!",
      saveLongPressTip: "👆 Tekan lama gambar di atas → Simpan ke Galeri / Foto (PNG)",
      saveShareBtn: "Bagikan / Simpan ke Galeri",
      saveCopyLinkBtn: "Salin Tautan Halaman",
      saveTryDownloadBtn: "Coba Unduh via Browser",
      tryZipDownloadBtn: "Coba Unduh ZIP Langsung",
      tryZipShareBtn: "Bagikan / Simpan ZIP",
      packingZipBtn: "Mengemas ZIP…",
      inappTryingBtn: "Mencoba mengunduh…",
      inappBlockedBtn: "Diblokir WebView Aplikasi ✕",
      inappZipFailedTip:
        "❌ Tidak ada unduhan ZIP yang muncul: browser dalam aplikasi ini (X / Twitter, dll.) memblokir unduhan ZIP & blob dari sisi aplikasi. Ketuk Salin Tautan di atas (atau ⋯ → Buka di Browser) lalu buka di Chrome / Safari untuk mengunduh ZIP penuh sekali ketuk!",
      inappFallbackFailedTip:
        "❌ Tidak ada dialog unduhan yang muncul: browser dalam aplikasi ini memblokir penyimpanan file secara diam-diam dan tidak bisa dilewati dari halaman web. Ketuk Salin Tautan di atas (atau ⋯ → Buka di Browser) lalu buka di Chrome / Safari agar bisa mengunduh semuanya dengan mudah!",
      saveShareFailedTip:
        "❌ Fitur Bagikan / Simpan ke Galeri gagal atau diblokir browser dalam aplikasi ini. Ketuk Salin Tautan di atas lalu buka di Chrome / Safari untuk menyimpan gambar atau ZIP dengan lancar!",
      copyManualPrompt: "Salin tautan halaman ini lalu buka di Chrome / Safari:",
      zipInAppNotice:
        "Pemberitahuan ini hanya muncul di browser dalam aplikasi (X, WeChat, dll.) yang memblokir unduhan ZIP & massal. Salin tautan atau ketuk ⋯ → Buka di Chrome / Safari agar bisa mengunduh seluruh gambar pilihan atau paket ZIP sekali klik!",
      cdnModalEyebrow: "RUTE GAMBAR",
      cdnModalTitle: "Jalur Pengiriman Gambar",
      cdnModeCascade: "Jalur Utama Aktif",
      cdnModePinned: "Dipilih Manual",
      cdnCauseLabel: "Mekanisme Rute",
      cdnRiskLabel: "Batasan & Risiko",
      cdnStateActive: "Aktif",
      cdnStateReady: "Siaga",
      cdnStateLocked: "Terproteksi",
      cdnStateDown: "Tidak Tersedia",
      cdnLockedBanner: "Jalur langsung ??? ini telah dipensiunkan dan tidak lagi melayani trafik.",
      cdnDownBanner: "Pemeriksaan kesehatan gagal. Node ini tidak tersedia dan trafik otomatis dialihkan ke jalur cadangan.",
      cdnOkBanner: "Terhubung melalui jalur cadangan yang dipilih manual.",
      cdnRetryBtn: "Uji Ulang",
      cdnRestorePrimaryBtn: "Kembali ke Utama",
      cdnRouteManualTip: "Tips: Jika gambar gagal dimuat atau diunduh, ketuk node lain yang sehat untuk berpindah jalur secara manual.",
    },
  };

  const MOOD_RULES = [
    { match: ["哭", "哀", "伤心", "难过", "委屈", "可怜"], en: "Crying / Sad", jp: "泣き・悲しみ", kr: "울음/슬픔", id: "Menangis / Sedih" },
    { match: ["脸红", "害羞", "羞羞", "2-羞", "3-害羞", "2-害羞"], en: "Blush / Shy", jp: "照れ・赤面", kr: "홍조/부끄러움", id: "Tersipu / Malu" },
    { match: ["猫猫", "猫耳"], en: "Cat Ears (Bonus)", jp: "猫耳（おまけ）", kr: "고양이 귀", id: "Telinga Kucing (Bonus)" },
    { match: ["怒", "生气", "气鼓鼓", "傲娇"], en: "Angry / Tsundere", jp: "怒り・ツンデレ", kr: "화남/츤데레", id: "Marah / Tsundere" },
    { match: ["喜", "开心", "高兴", "笑", "可爱", "Wink"], en: "Happy / Smile", jp: "喜び・笑顔", kr: "기쁨/미소", id: "Senang / Senyum" },
    { match: ["阴沉", "黑脸", "负面", "战损"], en: "Gloomy / Dark", jp: "陰鬱・闇", kr: "어두움/흑화", id: "Murung / Gelap" },
    { match: ["涩涩", "好康", "舔嘴", "暴露"], en: "Teasing / Flirty", jp: "誘惑・いたずら", kr: "장난/유혹", id: "Menggoda / Jahil" },
    { match: ["眼镜", "无眼镜", "去眼镜"], en: "Glasses Variant", jp: "メガネ差分", kr: "안경 차분", id: "Varian Kacamata" },
    { match: ["怪", "整活", "头套", "屑"], en: "Meme / Smug", jp: "ネタ・ドヤ顔", kr: "개그/능글", id: "Meme / Tengil" },
    { match: ["惊", "慌乱", "烦恼", "呆", "失神"], en: "Shocked / Dazed", jp: "驚き・呆然", kr: "놀람/멍함", id: "Terkejut / Bengong" },
    { match: ["常态", "常规", "平常", "基础"], en: "Normal / Base", jp: "通常", kr: "기본", id: "Normal / Dasar" },
  ];

  const COUNTRY_TO_LANG = {
    CN: "zh_cn",
    TW: "zh_tw",
    HK: "zh_tw",
    MO: "zh_tw",
    JP: "jp",
    KR: "kr",
    ID: "id",
  };

  const PLAT_LABELS = {
    bilibili: "Bilibili",
    tieba: "Tieba",
    x: "X",
    wiki: "Kivo.wiki",
  };

  const API_BASE = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || "")
    ? ""
    : "https://ba-api.somethingnicehere.com";

  function apiUrl(path) {
    return `${API_BASE}${path}`;
  }

  const state = {
    catalog: null,
    creatorById: new Map(),
    schoolById: new Map(),
    charByCid: new Map(),
    lang: "en",
    langMode: "auto",
    geoCountry: null,
    exportFormat: "png",
    cdnMode: "auto",
    autoTierIdx: 0,
    cdnInspectedTier: "r2_cdn",
    lastModalProbeAt: 0,
    searchQuery: "",
    activeSchool: "ALL",
    activeCreatorFilter: null,
    sortBy: "sprites",
    selectedCid: null,
    activeCreatorTab: null,
    activeSetIdx: 0,
    activeMoodFilter: "ALL",
    labelFilter: "",
    activeSpriteIdx: 0,
    stageBg: "checker",
    autoPlayTimer: null,
    zoom: 1,
    panX: 0,
    panY: 0,
    basket: new Map(),
    visibleItems: [],
    spotlightCollapsed: false,
    stageCollapsed: false,
    customStageHeight: null,
    isDraggingStage: false,
    isPageScrolling: false,
    basketShownOnce: false,
    inspectorGuideRuns: 0,
    creatorBubbleDismissed: false,
    setsBubbleDismissed: false,
    splitterBubbleDismissed: false,
    lastToastCredit: "",
    modalTab: "en",
    totalDownloads: 0,
    downloadsSource: "init",
    downloadsPersisted: false,
    spriteLikesCache: new Map(),
    likedSpritesThisLoad: new Set(),
    likeBurstTimer: 0,
    likeFetchTimer: 0,
    likeClickTimestamps: [],
    telemetrySnapshot: null,
    cdnChainDown: false,
  };

  const els = {};
  const preloadCache = new Map();
  let lastGridSignature = "";
  let lastDatasetKey = "";
  let lastSpacerHeight = -1;
  let lastRenderedBottomPx = 0;
  let lastScrollTop = 0;
  let hasMoreRowsBelow = false;
  let vCols = 5;
  let vCellW = 100;
  let vCellH = 124;
  let vGap = 8;
  let audioCtx = null;
  let popperNoiseBuf = null;
  let rareAudioBuffer = null;
  let rareAudioLoading = false;
  let confettiRaf = 0;

  function $(id) {
    return document.getElementById(id);
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  /* ==================== Cloudflare IP Geolocation -> Language (EN Default Fallback) ==================== */
  function mapCountryToLang(countryCode) {
    const cc = (countryCode || "").toUpperCase();
    if (!cc || cc === "XX" || cc === "T1") return null;
    if (COUNTRY_TO_LANG[cc]) return COUNTRY_TO_LANG[cc];
    if (cc === "SG" || cc === "MY") {
      return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh_cn" : "en";
    }
    return "en";
  }

  async function detectVisitorLanguage() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang && I18N[paramLang]) {
      state.lang = paramLang;
      state.langMode = "manual";
      els.langSelect.value = paramLang;
      els.geoBadge.textContent = "URL";
      return;
    }

    const mockCountry = params.get("country");
    const saved = localStorage.getItem("kea_lang");
    if (!mockCountry && saved && saved !== "auto" && I18N[saved]) {
      state.lang = saved;
      state.langMode = "manual";
      els.langSelect.value = saved;
      els.geoBadge.textContent = "Manual";
      return;
    }

    state.langMode = "auto";
    els.langSelect.value = "auto";

    if (mockCountry) {
      const cc = mockCountry.toUpperCase();
      const mapped = mapCountryToLang(cc);
      if (mapped) {
        state.geoCountry = cc;
        state.lang = mapped;
        els.geoBadge.textContent = `IP: ${cc}`;
      } else {
        state.lang = "en";
        els.geoBadge.textContent = "EN";
      }
      return;
    }

    try {
      const cachedGeo = sessionStorage.getItem("kea_session_geo");
      if (cachedGeo) {
        const mapped = mapCountryToLang(cachedGeo);
        if (mapped) {
          state.geoCountry = cachedGeo.toUpperCase();
          state.lang = mapped;
          els.geoBadge.textContent = `IP: ${state.geoCountry}`;
          return;
        }
      }
    } catch {}

    const isLocalHost = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || "");

    // Production uses Cloudflare's built-in /cdn-cgi/trace first (0 Function invocations).
    if (!isLocalHost) {
      try {
        const traceResp = await fetch("/cdn-cgi/trace", { cache: "no-store" });
        if (traceResp.ok) {
          const txt = await traceResp.text();
          const m = txt.match(/^loc=([A-Z]{2})/m);
          const cc = m && m[1] ? m[1].toUpperCase() : "";
          const mapped = mapCountryToLang(cc);
          if (mapped) {
            state.geoCountry = cc;
            state.lang = mapped;
            els.geoBadge.textContent = `IP: ${cc}`;
            try {
              sessionStorage.setItem("kea_session_geo", cc);
            } catch {}
            return;
          }
          // Cloudflare trace succeeded but country is XX/T1/unknown -> default to en directly
          state.lang = "en";
          els.geoBadge.textContent = "EN";
          return;
        }
      } catch {
        // Fallback to /api/geo below only when /cdn-cgi/trace is unreachable
      }
    }

    try {
      const resp = await fetch(apiUrl("/api/geo"));
      if (resp.ok) {
        const data = await resp.json();
        const mapped = data && data.country ? mapCountryToLang(data.country) : null;
        if (mapped) {
          state.geoCountry = data.country.toUpperCase();
          state.lang = mapped;
          els.geoBadge.textContent = `IP: ${state.geoCountry}`;
          try {
            sessionStorage.setItem("kea_session_geo", state.geoCountry);
          } catch {}
          return;
        }
      }
    } catch {
      // Fallback below
    }

    // Undetected IP or error -> Default to English per site preference
    state.lang = "en";
    els.geoBadge.textContent = "EN";
  }

  /* LANG_HINT_PURE_START */
  // Auto-dismiss the first-visit language bubble only on phones / compact mobile
  // viewports (6s). Desktop keeps the old behavior: the bubble stays until the
  // visitor interacts with it or the language selector.
  function langHintAutoHideMs(isMobile) {
    return isMobile ? 6000 : 0;
  }
  /* LANG_HINT_PURE_END */

  const HINT_DOT_BREATH_MS = 2400;

  function syncHintDotBreathPhase(bubbleEl) {
    if (!bubbleEl) return;
    const dot = bubbleEl._hintDot || (bubbleEl._hintDot = bubbleEl.querySelector(".hint-dot"));
    if (!dot) return;
    const offsetSec = -((performance.now() % HINT_DOT_BREATH_MS) / 1000).toFixed(3);
    dot.style.setProperty("--hint-dot-delay", `${offsetSec}s`);
  }

  function triggerLangAttention() {
    els.langCluster.classList.remove("lang-flash");
    syncHintDotBreathPhase(els.langHintBubble);
    els.langHintBubble.classList.remove("hidden", "fade-out", "bubble-flash");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.langCluster.classList.add("lang-flash");
        els.langHintBubble.classList.add("bubble-flash");
      });
    });

    let autoHideTimer = 0;
    const hideLangBubble = () => {
      if (autoHideTimer) {
        clearTimeout(autoHideTimer);
        autoHideTimer = 0;
      }
      if (els.langHintBubble.classList.contains("hidden")) return;
      els.langHintBubble.classList.add("fade-out");
      setTimeout(() => els.langHintBubble.classList.add("hidden"), 280);
    };
    els.langHintBubble.addEventListener(
      "click",
      (e) => {
        e.stopPropagation();
        hideLangBubble();
      },
      { once: true }
    );
    els.langSelect.addEventListener("pointerdown", hideLangBubble, { once: true });
    els.langSelect.addEventListener("focus", hideLangBubble, { once: true });
    els.langSelect.addEventListener("change", hideLangBubble, { once: true });
    els.langCluster.addEventListener("click", hideLangBubble, { once: true });

    const autoHideMs = langHintAutoHideMs(isTouchMobile());
    if (autoHideMs > 0) {
      autoHideTimer = setTimeout(hideLangBubble, autoHideMs);
    }
  }

  /* ==================== Confetti Cannon & Web Audio Sound Effect ==================== */
  function preloadRareAudio() {
    if (rareAudioBuffer || rareAudioLoading || !audioCtx) return;
    rareAudioLoading = true;
    fetch("assets/audio/panpakapan.mp3")
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error("audio load failed"))))
      .then((buf) => audioCtx.decodeAudioData(buf))
      .then((decoded) => {
        rareAudioBuffer = decoded;
      })
      .catch(() => {
        rareAudioLoading = false;
      });
  }

  function unlockAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      preloadRareAudio();
    } catch {
      // Ignore if blocked
    }
  }

  function playCelebrationSound() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      preloadRareAudio();

      // Rare (~5%) Blue Archive "Panpakapan!" celebration Easter egg
      if (rareAudioBuffer && Math.random() < 0.05) {
        const src = audioCtx.createBufferSource();
        const gain = audioCtx.createGain();
        src.buffer = rareAudioBuffer;
        gain.gain.value = 0.8;
        src.connect(gain).connect(audioCtx.destination);
        src.start(0);
        return;
      }

      const now = audioCtx.currentTime;

      // 1) Crisp party-popper air burst (cached buffer avoids per-click audio synthesis overhead)
      if (!popperNoiseBuf || popperNoiseBuf.sampleRate !== audioCtx.sampleRate) {
        const bufferSize = Math.floor(audioCtx.sampleRate * 0.14);
        popperNoiseBuf = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = popperNoiseBuf.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
        }
      }
      const noiseBuf = popperNoiseBuf;
      const noiseSrc = audioCtx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1600, now);
      filter.Q.value = 1.2;
      const noiseGain = audioCtx.createGain();
      noiseGain.gain.setValueAtTime(0.16, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      noiseSrc.connect(filter).connect(noiseGain).connect(audioCtx.destination);
      noiseSrc.start(now);

      // 2) Sparkling Blue-Archive-style bright crystal chime arpeggio
      const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const start = now + 0.03 + idx * 0.055;
        osc.type = idx % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.42);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + 0.45);
      });
    } catch {
      // Ignore audio errors
    }
  }

  function launchConfetti() {
    const canvas = $("confetti-canvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (confettiRaf) {
      cancelAnimationFrame(confettiRaf);
      confettiRaf = 0;
    }

    canvas.style.display = "block";
    const ctx = canvas.getContext("2d", { alpha: true });
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Cap DPR cleanly on mobile (1x) and desktop (1.5x) to slash full-screen pixel fill cost
    const dpr = vw <= 1024 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    const targetW = Math.floor(vw * dpr);
    const targetH = Math.floor(vh * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    } else {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, targetW, targetH);
    }

    const colors = ["#00AEEF", "#3AD1FF", "#128AFA", "#FFD166", "#FF6B9D", "#FFFFFF", "#34D399"];
    const buckets = colors.map(() => []);
    const total = vw < 640 ? 36 : vw <= 1024 ? 50 : 88;
    const fadeLine = vh * 0.88;

    for (let i = 0; i < total; i++) {
      const fromLeft = i % 2 === 0;
      const originX = fromLeft ? vw * 0.28 : vw * 0.72;
      const originY = vh * 0.72;
      const angle = (fromLeft ? -Math.PI * 0.36 : -Math.PI * 0.64) + (Math.random() - 0.5) * 0.85;
      const speed = 9 + Math.random() * 14;
      const colorIdx = i % colors.length;
      buckets[colorIdx].push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        tilt: Math.random() * Math.PI,
        vtilt: 0.08 + Math.random() * 0.12,
        alpha: 1,
        star: vw > 1024 && i % 5 === 0,
      });
    }

    let lastTs = 0;
    let prevDirtyX = 0;
    let prevDirtyY = 0;
    let prevDirtyW = 0;
    let prevDirtyH = 0;

    function step(ts) {
      // Mobile: cap the burst to ~45fps to reduce CPU/GPU pressure.
      if (vw <= 1024 && lastTs !== 0 && ts - lastTs < 20) {
        confettiRaf = requestAnimationFrame(step);
        return;
      }

      let dtFactor = 1;
      if (lastTs === 0) {
        lastTs = ts;
      } else {
        dtFactor = Math.min(2.0, Math.max(0.35, (ts - lastTs) / 16.6667));
        lastTs = ts;
      }

      if (prevDirtyW > 0 && prevDirtyH > 0) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(prevDirtyX, prevDirtyY, prevDirtyW, prevDirtyH);
      }

      const decay = Math.pow(0.985, dtFactor);
      const grav = 0.38 * dtFactor;
      const rotStep = dtFactor;
      let alive = false;
      let minX = targetW;
      let minY = targetH;
      let maxX = 0;
      let maxY = 0;
      let curAlpha = -1;

      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b];
        if (!list.length) continue;
        ctx.fillStyle = colors[b];

        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          if (p.alpha <= 0.02 || p.y >= vh + 40) continue;

          p.vx *= decay;
          p.vy = p.vy * decay + grav;
          p.x += p.vx * rotStep;
          p.y += p.vy * rotStep;
          p.rot += p.vrot * rotStep;
          p.tilt += p.vtilt * rotStep;
          if (p.y > fadeLine) p.alpha -= 0.04 * rotStep;
          if (p.alpha <= 0.02 || p.y >= vh + 40) continue;

          alive = true;
          const a = p.alpha >= 0.99 ? 1 : p.alpha < 0 ? 0 : p.alpha;
          if (a !== curAlpha) {
            ctx.globalAlpha = a;
            curAlpha = a;
          }

          const cos = Math.cos(p.rot);
          const sin = Math.sin(p.rot);
          const sy = Math.cos(p.tilt);
          const tx = p.x * dpr;
          const ty = p.y * dpr;
          ctx.setTransform(cos * dpr, sin * dpr, -sin * sy * dpr, cos * sy * dpr, tx, ty);

          if (p.star) {
            const hw = p.w * 0.6;
            const hh = p.w * 0.8;
            ctx.beginPath();
            ctx.moveTo(0, -hh);
            ctx.lineTo(hw, 0);
            ctx.lineTo(0, hh);
            ctx.lineTo(-hw, 0);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
          }

          const pad = p.w * dpr + 4;
          if (tx - pad < minX) minX = tx - pad;
          if (ty - pad < minY) minY = ty - pad;
          if (tx + pad > maxX) maxX = tx + pad;
          if (ty + pad > maxY) maxY = ty + pad;
        }
      }

      if (curAlpha !== 1) ctx.globalAlpha = 1;

      if (alive) {
        prevDirtyX = Math.max(0, Math.floor(minX));
        prevDirtyY = Math.max(0, Math.floor(minY));
        prevDirtyW = Math.min(targetW, Math.ceil(maxX)) - prevDirtyX;
        prevDirtyH = Math.min(targetH, Math.ceil(maxY)) - prevDirtyY;
        confettiRaf = requestAnimationFrame(step);
      } else {
        confettiRaf = 0;
        prevDirtyW = 0;
        prevDirtyH = 0;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, targetW, targetH);
        canvas.style.display = "none";
      }
    }
    confettiRaf = requestAnimationFrame(step);
  }

  function celebrateDownload() {
    playCelebrationSound();
    launchConfetti();
  }

  /* ==================== Localization & Data Helpers ==================== */
  function localizeGroup(rawGroup) {
    if (state.lang === "zh_cn" || state.lang === "zh_tw") return rawGroup;
    if (rawGroup === "默认") return t("groupDefault");
    if (rawGroup === "旧版") return t("groupOld");
    if (rawGroup.startsWith("组")) return t("groupSetPrefix") + rawGroup.slice(1);
    return rawGroup;
  }

  function translateMoodCategory(rawCategory) {
    if (!rawCategory) return "";
    if (state.lang === "zh_cn" || state.lang === "zh_tw") return rawCategory;
    for (const rule of MOOD_RULES) {
      if (rule.match.some((m) => rawCategory.includes(m))) {
        return rule[state.lang] || rule.en;
      }
    }
    return rawCategory;
  }

  function formatSpriteLabel(rawLabel) {
    if (!rawLabel) return "";
    if (state.lang === "zh_cn" || state.lang === "zh_tw") return rawLabel;
    const parts = rawLabel.split("/");
    if (parts.length > 1) {
      const cat = translateMoodCategory(parts[0]);
      return cat === parts[0] ? rawLabel : `${cat} · ${parts.slice(1).join("/")}`;
    }
    return rawLabel;
  }

  function getCharName(ch, lang = state.lang) {
    return ch.names[lang] || ch.names.en || ch.key;
  }

  function getSchoolName(schoolObj, lang = state.lang) {
    if (lang === "id" && schoolObj.id === "Extra") return "Lainnya";
    return schoolObj.names[lang] || schoolObj.names.en || schoolObj.id;
  }

  const R2_CUSTOM_BASE = "https://ba-cdn.somethingnicehere.com";
  const R2_PUBLIC_BASE = "";
  const JSDELIVR_BASE = "https://cdn.jsdelivr.net/gh/ggg555ttt/MoeTalk@main/GameData/BLDA/CharFace";
  const GITHUB_RAW_BASE = "https://raw.githubusercontent.com/ggg555ttt/MoeTalk/main/GameData/BLDA/CharFace";
  const MIRROR_JSDELIVR_BASE = "https://cdn.jsdelivr.net/gh/cabal312512/kivotos-expressions-mirror@main";
  const MIRROR_GITHUB_RAW_BASE = "https://raw.githubusercontent.com/cabal312512/kivotos-expressions-mirror/main";
  const CDN_PROBE_REL = "CFID_6/CharID_104/0.webp";
  const AUTO_CDN_TIERS = ["r2_cdn", "r2", "mirror_jsdelivr", "mirror_github", "jsdelivr", "github"];
  // r2.dev 公共访问已于 2026-11-21 关闭（防刷加固）。该层仍保留在 CDN 控制台
  // 展示（外观不变），但不再参与任何自动降级/回退链路。
  const RETIRED_CDN_TIERS = new Set(["r2"]);
  const AUTO_FALLBACK_TIERS = AUTO_CDN_TIERS.filter((tier) => !RETIRED_CDN_TIERS.has(tier));
  const tierProbeInFlight = new Map();
  const tierLastOkAt = new Map();
  const tierErrBurst = new Map();
  const PROBE_COOLDOWN_MS = 3000;
  const PROBE_TIMEOUT_MS = 5000;
  const FETCH_TIMEOUT_MS = 15000;

  function getSpriteRel(cfid, folder, idx) {
    return `${cfid}/${folder}/${idx}.webp`;
  }

  function getUrlForTier(tier, rel) {
    if (tier === "r2_cdn") return `${R2_CUSTOM_BASE}/${rel}`;
    if (tier === "r2") {
      return R2_PUBLIC_BASE ? `${R2_PUBLIC_BASE}/${rel}` : "";
    }
    if (tier === "github") return `${GITHUB_RAW_BASE}/${rel}`;
    if (tier === "mirror_jsdelivr") return `${MIRROR_JSDELIVR_BASE}/${rel}`;
    if (tier === "mirror_github") return `${MIRROR_GITHUB_RAW_BASE}/${rel}`;
    return `${JSDELIVR_BASE}/${rel}`;
  }

  function getActiveEffectiveTier() {
    if (state.cdnMode !== "auto") return state.cdnMode;
    return AUTO_FALLBACK_TIERS[Math.min(state.autoTierIdx, AUTO_FALLBACK_TIERS.length - 1)];
  }

  function getSpriteUrl(cfid, folder, idx) {
    return getUrlForTier(getActiveEffectiveTier(), getSpriteRel(cfid, folder, idx));
  }

  const tierHealth = new Map();

  const CDN_TIER_META = {
    r2_cdn: {
      name: "Cloudflare CDN",
      why: {
        zh_cn: "主链路通过 Cloudflare 全球边缘节点缓存分发，请求在就近节点响应，降低访问延迟。",
        zh_tw: "主鏈路透過 Cloudflare 全球邊緣節點快取分發，請求於就近節點回應，降低存取延遲。",
        en: "Primary route served through the Cloudflare global edge cache, answering requests from nearby PoPs with lower latency.",
        jp: "Cloudflare のグローバルエッジキャッシュ経由で配信し、最寄りの拠点から応答して遅延を抑えます。",
        kr: "Cloudflare 글로벌 엣지 캐시를 통해 배포하며, 가장 가까운 거점에서 응답해 지연을 줄입니다.",
        id: "Jalur utama melalui cache edge global Cloudflare yang melayani permintaan dari node terdekat agar latensi lebih rendah.",
      },
      risk: {
        zh_cn: "部分冷门节点首次回源耗时略长；异常爬虫标识或第三方盗链来源头（Referer）可能触发 WAF 防护拦截（HTTP 403）。",
        zh_tw: "部分冷門節點首次回源耗時略長；異常爬蟲標頭或第三方盜鏈來源標頭（Referer）可能觸發 WAF 攔截（HTTP 403）。",
        en: "First cold fetch on less-trafficked edge PoPs is slightly slower; malformed scraper headers or hotlink Referers trigger WAF 403 blocks.",
        jp: "未キャッシュ地域への初回配信はやや遅延する場合があります。また、不正なクローラUAや外部直リンクは WAF（403）で遮断されます。",
        kr: "미캐시 지역의 초기 조회는 다소 느릴 수 있으며, 비정상 크롤러 UA 및 외부 핫링크 Referer는 WAF 403으로 차단될 수 있습니다.",
        id: "Akses pertama pada node yang jarang dikunjungi sedikit lebih lambat; header scraper tidak valid atau hotlink Referer akan diblokir WAF (HTTP 403).",
      },
    },
    r2: {
      name: "Cloudflare ???",
      why: {
        zh_cn: "预留的 ??? 源站直连线路，当前已停用；日常流量始终走前面的边缘缓存链路。",
        zh_tw: "預留的 ??? 源站直連線路，目前已停用；日常流量皆走前面的邊緣快取鏈路。",
        en: "Reserved direct ??? origin route, now retired; normal traffic always stays on the edge-cache path above.",
        jp: "予備の ??? オリジン直結経路です。現在は廃止され、通常の配信は上のエッジキャッシュ経路のみを使用します。",
        kr: "예비 ??? 원본 직접 경로로, 현재 종료되었습니다. 일반 트래픽은 항상 위의 엣지 캐시 경로를 사용합니다.",
        id: "Jalur langsung ke origin ??? yang dicadangkan, kini telah dipensiunkan; trafik normal selalu memakai jalur cache edge di atas.",
      },
      risk: {
        zh_cn: "没有边缘缓存加速，跨区访问延迟更高；当前不可用。",
        zh_tw: "沒有邊緣快取加速，跨區存取延遲更高；目前不可用。",
        en: "No edge caching, so cross-region latency is higher; currently unavailable.",
        jp: "エッジキャッシュがないため地域間の遅延が大きくなります。現在は利用できません。",
        kr: "엣지 캐시가 없어 지역 간 지연이 더 높습니다. 현재 사용할 수 없습니다.",
        id: "Tanpa percepatan cache edge sehingga latensi lintas wilayah lebih tinggi; saat ini tidak tersedia.",
      },
    },
    mirror_jsdelivr: {
      name: "Backup · jsDelivr",
      why: {
        zh_cn: "借助 jsDelivr 公共多网 CDN 代理本站独立维护的全量 GitHub 镜像仓库。内容与主源完全一致，优先于上游原仓库启用，可避免上游结构调整造成缺图或无水印差异。",
        zh_tw: "借助 jsDelivr 公共多網 CDN 代理本站獨立維護的全量 GitHub 鏡像倉庫。內容與主源完全一致，優先於上游原倉庫啟用，可避免上游結構調整造成缺圖或無水印差異。",
        en: "Routes through jsDelivr multi-CDN over our self-hosted 69,299-sprite GitHub mirror before trying upstream, guaranteeing identical archive contents immune to upstream edits.",
        jp: "独自に保有する全69,299枚のミラー倉庫を本家より先に jsDelivr 経由で配信し、本家側の構成変更や独自版との差異による欠落を防ぎます。",
        kr: "자체 유지 중인 69,299장 전체 GitHub 미러를 원본보다 먼저 jsDelivr로 배포하여, 상위 저장소 변경에 따른 누락이나 버전 차이를 방지합니다.",
        id: "Menyalurkan repositori mirror GitHub mandiri berisi 69,299 gambar melalui multi-CDN jsDelivr sebelum mencoba repositori sumber, memastikan isi arsip selalu identik meski struktur sumber berubah.",
      },
      risk: {
        zh_cn: "冷门文件首次触发 CDN 缓存回源时存在约数百毫秒延迟；极高并发场景下可能触及 jsDelivr 公共速率限制。",
        zh_tw: "冷門檔案首次觸發 CDN 快取回源時存在約數百毫秒延遲；極高並發場景下可能觸及 jsDelivr 公共速率限制。",
        en: "First-access cold files incur ~500ms+ origin pull delay; sustained bursts may encounter jsDelivr public fair-use throttling.",
        jp: "初回キャッシュ取得時に数百ミリ秒の遅延が生じるほか、高負荷アクセス時には jsDelivr のレート制限に達する場合があります。",
        kr: "미캐시 파일 첫 조회 시 수백 ms의 지연이 발생할 수 있으며, 과부하 시 jsDelivr 공용 트래픽 제한이 적용될 수 있습니다.",
        id: "File yang belum ter-cache mengalami jeda penarikan awal sekitar beberapa ratus ms; lonjakan akses tinggi dapat terkena batas laju publik jsDelivr.",
      },
    },
    mirror_github: {
      name: "Backup · GitHub",
      why: {
        zh_cn: "直连独立维护的全量 GitHub 镜像仓库 Raw 源地址，在自有 CDN 与 jsDelivr 均不可达时优先使用本站同步图库，不依赖上游仓库稳定性。",
        zh_tw: "直連獨立維護的全量 GitHub 鏡像倉庫 Raw 源位址，在自有 CDN 與 jsDelivr 均不可達時優先使用本站同步圖庫，不依賴上游倉庫穩定性。",
        en: "Direct raw.githubusercontent.com fallback to the self-owned mirror repository, keeping archive-consistent sprites online even without intermediate CDNs.",
        jp: "仲介 CDN が利用できない場合に自前ミラーの GitHub Raw へ直接接続し、本家リポジトリの状態に左右されず同一差分を取得します。",
        kr: "중계 CDN 장애 시 원 저장소 상태와 무관하게 자체 미러의 GitHub Raw 원본으로 직접 연결하여 동일한 차분을 수신합니다.",
        id: "Cadangan langsung ke raw.githubusercontent.com dari repositori mirror mandiri, menjaga konsistensi arsip tetap tersedia meski CDN perantara mengalami gangguan.",
      },
      risk: {
        zh_cn: "单文件下载耗时较高，中国大陆等部分网络环境直连可能受限；高频连续请求时可能受 GitHub Raw 频次限制。",
        zh_tw: "單檔下載耗時較高，部分網路環境直連可能受限；高頻連續請求時可能受 GitHub Raw 頻次限制。",
        en: "Slower single-asset transfer rate, prone to regional throttling in mainland China, and subject to GitHub Raw request rate limits.",
        jp: "単体取得速度が他経路より低く、地域制限によるタイムアウトや高頻度アクセス時の GitHub 側レート制限を受ける恐れがあります。",
        kr: "단일 파일 전송 속도가 느리고 일부 지역에서 접속이 제한될 수 있으며, 대량 요청 시 GitHub Raw 속도 제한에 걸릴 수 있습니다.",
        id: "Kecepatan transfer per file lebih lambat, rawan pembatasan di jaringan tertentu, serta tunduk pada batas frekuensi permintaan GitHub Raw.",
      },
    },
    jsdelivr: {
      name: "MoeTalk · jsDelivr",
      why: {
        zh_cn: "借助 jsDelivr 公共多网 CDN 代理上游开源项目 MoeTalk 的 GitHub 仓库，作为自有主源与自有镜像均失效后的外部兜底节点。",
        zh_tw: "借助 jsDelivr 公共多網 CDN 代理上游開源專案 MoeTalk 的 GitHub 倉庫，作為自有主源與自有鏡像均失效後的外部備援節點。",
        en: "Secondary external fallback serving upstream MoeTalk via jsDelivr multi-CDN if all self-hosted ??? and mirror routes become unreachable.",
        jp: "自前 ???・独自ミラーの全系統が不通になった際の外部フェイルオーバーとして、本家 MoeTalk を jsDelivr 経由で配信します。",
        kr: "자체 ??? 및 자체 미러 회선이 모두 불안정할 경우, 상위 오픈소스 MoeTalk 저장소를 jsDelivr 멀티 CDN으로 중계하는 외부 예비 경로입니다.",
        id: "Cadangan eksternal melalui multi-CDN jsDelivr ke repositori GitHub sumber MoeTalk apabila seluruh jalur ??? dan mirror mandiri tidak dapat dijangkau.",
      },
      risk: {
        zh_cn: "强依赖上游仓库目录结构；若上游删改或本站后续独家扩充/水印版本与上游不同步，可能存在版本或缺图差异。",
        zh_tw: "強依賴上游倉庫目錄結構；若上游刪改或本站後續獨家擴充/浮水印版本與上游不同步，可能存在版本或缺圖差異。",
        en: "Coupled to upstream MoeTalk structure; archive-exclusive packs, watermarked builds, or upstream restructures may cause mismatches.",
        jp: "本家リポジトリ構成に依存するため、本家側の変更や本サイト独自追加分・透かし版とは差分が生じる場合があります。",
        kr: "상위 저장소 구조에 의존하므로 원본 변경이나 본 아카이브 독점·워터마크 버전과는 차이가 발생할 수 있습니다.",
        id: "Bergantung pada struktur repositori MoeTalk; perubahan di sumber atau paket eksklusif arsip ini dapat menimbulkan perbedaan isi.",
      },
    },
    github: {
      name: "MoeTalk · GitHub",
      why: {
        zh_cn: "终极容灾兜底线路，直连上游 MoeTalk 的 GitHub Raw 源文件接口，确保极端情况下仍可调取原始公网底库。",
        zh_tw: "終極容災備援鏈路，直連上游 MoeTalk 的 GitHub Raw 源檔介面，確保極端情況下仍可調取原始公網底庫。",
        en: "Final last-resort fallback connecting directly to upstream MoeTalk's GitHub Raw endpoint when every prior CDN and mirror fails.",
        jp: "全 CDN・ミラー経路が到達不能な極限状態向けの最終バックアップとして、本家 MoeTalk の GitHub Raw へ直接接続します。",
        kr: "앞선 모든 CDN과 자체 미러가 차단된 극단적 상황에서 원작자 MoeTalk GitHub Raw 원본에 직접 접속하는 최종 비상 경로입니다.",
        id: "Jalur cadangan terakhir yang terhubung langsung ke GitHub Raw milik MoeTalk jika seluruh CDN dan mirror sebelumnya gagal diakses.",
      },
      risk: {
        zh_cn: "响应延迟最高、中国大陆网络直连受限，且同样受上游结构变动与独占差异同步影响。",
        zh_tw: "回應延遲最高、部分網路環境直連受限，且同樣受上游結構變動與獨占差異同步影響。",
        en: "Highest latency, frequently throttled or blocked in mainland China, and subject to upstream structural differences.",
        jp: "応答速度が最も遅く地域制限を受けやすいほか、本家リポジトリ側の構成変更による影響を受けます。",
        kr: "응답 지연이 가장 크며 일부 지역에서 차단될 수 있고, 상위 저장소 구조 변동에 따른 차이를 겪을 수 있습니다.",
        id: "Latensi paling tinggi, mudah dibatasi pada beberapa jaringan regional, serta terdampak jika terjadi perubahan struktur di repositori sumber.",
      },
    },
  };

  function getTierHealth(tier) {
    return tierHealth.get(tier) || "unknown";
  }

  function updateCdnTriggerUI() {
    if (!els.cdnTriggerBtn || !els.cdnTriggerLed || !els.cdnTriggerLabel) return;
    const activeTier = getActiveEffectiveTier();
    const meta = CDN_TIER_META[activeTier] || CDN_TIER_META.r2_cdn;
    const isDown = getTierHealth(activeTier) === "down";
    els.cdnTriggerBtn.className = `cdn-trigger-btn nav-cdn tier-${activeTier}${isDown ? " is-down" : ""}`;
    const bezel = els.cdnTriggerBtn.querySelector(".cdn-led-bezel");
    if (bezel) bezel.classList.toggle("is-down-bezel", isDown);
    els.cdnTriggerLed.className = `cdn-led tier-${activeTier} ${isDown ? "is-down" : "is-selected"}`;
    els.cdnTriggerLabel.textContent = meta.name;
  }

  function formatCdnRedactedHtml(str) {
    return String(str || "").replace(/\?\?\?/g, '<span class="cdn-redacted-q">???</span>');
  }

  function renderCdnModal() {
    if (!els.cdnModal || !els.cdnTierList || !els.cdnDetailPanel) return;
    const activeTier = getActiveEffectiveTier();
    const inspectedTier = CDN_TIER_META[state.cdnInspectedTier] ? state.cdnInspectedTier : activeTier;

    const downArrowSvg = `<svg width="10" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 1.5v8"/><path d="M2.8 6.8 6 10l3.2-3.2"/></svg>`;

    els.cdnTierList.innerHTML = AUTO_CDN_TIERS.map((tier, idx) => {
      const meta = CDN_TIER_META[tier];
      const health = getTierHealth(tier);
      const isSelected = tier === activeTier;
      const isInspected = tier === inspectedTier;
      const retired = RETIRED_CDN_TIERS.has(tier);
      // Retired tiers use the existing "unavailable" (down) visual state:
      // LED fully extinguished, grey bezel, unavailable badge.
      const isDown = health === "down" || retired;

      let badgeHtml = "";
      if (isDown) {
        badgeHtml = `<span class="cdn-tier-state state-down">${t("cdnStateDown")}</span>`;
      } else if (isSelected) {
        badgeHtml = `<span class="cdn-tier-state state-active">${t("cdnStateActive")}</span>`;
      }

      const ledCls = `cdn-led tier-${tier}${isDown ? " is-down" : isSelected ? " is-selected" : ""}`;
      const rowCls = [
        "cdn-tier-item",
        `tier-${tier}`,
        isSelected ? "is-selected" : "",
        isInspected ? "is-inspected" : "",
        isDown ? "is-down" : "",
      ].filter(Boolean).join(" ");

      const rowHtml = `
        <button type="button" class="${rowCls}" data-tier="${tier}" role="radio" aria-checked="${isSelected}" ${isDown ? 'aria-disabled="true"' : ""}>
          <span class="cdn-led-bezel${isDown ? " is-down-bezel" : ""}"><span class="${ledCls}" aria-hidden="true"></span></span>
          <span class="cdn-tier-name">${formatCdnRedactedHtml(meta.name)}</span>
          ${badgeHtml}
        </button>`;

      if (idx < AUTO_CDN_TIERS.length - 1) {
        const nextDown = getTierHealth(AUTO_CDN_TIERS[idx + 1]) === "down" || isDown;
        return `${rowHtml}<div class="cdn-flow-arrow${nextDown ? " is-down-path" : ""}" aria-hidden="true">${downArrowSvg}</div>`;
      }
      return rowHtml;
    }).join("");

    // Render Right/Bottom Detail Panel for inspectedTier
    const dMeta = CDN_TIER_META[inspectedTier];
    const dHealth = getTierHealth(inspectedTier);
    const dSelected = inspectedTier === activeTier;
    const dRetired = RETIRED_CDN_TIERS.has(inspectedTier);
    const dDown = dHealth === "down" || dRetired;

    let dBadgeHtml = "";
    if (dDown) {
      dBadgeHtml = `<span class="cdn-tier-state state-down">${t("cdnStateDown")}</span>`;
    } else if (dSelected) {
      dBadgeHtml = `<span class="cdn-tier-state state-active">${t("cdnStateActive")}</span>`;
    }

    const dLedCls = `cdn-led tier-${inspectedTier}${dDown ? " is-down" : dSelected ? " is-selected" : ""}`;
    const whyText = formatCdnRedactedHtml(dMeta.why[state.lang] || dMeta.why.en);
    const riskText = formatCdnRedactedHtml(dMeta.risk[state.lang] || dMeta.risk.en);

    let noticeHtml = "";
    if (dRetired) {
      noticeHtml = `<div class="cdn-detail-notice notice-locked"><span>${formatCdnRedactedHtml(t("cdnLockedBanner"))}</span></div>`;
    } else if (dDown) {
      noticeHtml = `<div class="cdn-detail-notice notice-down"><span>${t("cdnDownBanner")}</span><button type="button" class="cdn-mini-action-btn" data-cdn-action="retry" data-tier="${inspectedTier}">${t("cdnRetryBtn")}</button></div>`;
    } else if (state.cdnMode !== "auto" && getTierHealth("r2_cdn") !== "down") {
      noticeHtml = `<div class="cdn-detail-notice notice-ok"><span>${t("cdnOkBanner")}</span><button type="button" class="cdn-mini-action-btn" data-cdn-action="restore">${t("cdnRestorePrimaryBtn")}</button></div>`;
    }

    els.cdnDetailPanel.innerHTML = `
      <div class="cdn-detail-top tier-${inspectedTier}">
        <div class="cdn-detail-heading">
          <span class="cdn-led-bezel${dDown ? " is-down-bezel" : ""}"><span class="${dLedCls}" aria-hidden="true"></span></span>
          <h3>${formatCdnRedactedHtml(dMeta.name)}</h3>
        </div>
        ${dBadgeHtml}
      </div>
      <div class="cdn-detail-points">
        <div class="cdn-point-row">
          <span class="cdn-point-tag">${t("cdnCauseLabel")}</span>
          <p>${whyText}</p>
        </div>
        <div class="cdn-point-row is-risk">
          <span class="cdn-point-tag">${t("cdnRiskLabel")}</span>
          <p>${riskText}</p>
        </div>
      </div>
      ${noticeHtml}`;
  }

  function refreshCdnUi() {
    updateCdnTriggerUI();
    if (els.cdnModal && !els.cdnModal.classList.contains("hidden")) {
      renderCdnModal();
    }
  }

  function markTierHealth(tier, status) {
    if (!tier || !CDN_TIER_META[tier]) return;
    if (status === "ok") state.cdnChainDown = false;
    if (tierHealth.get(tier) === status) return;
    tierHealth.set(tier, status);
    refreshCdnUi();
    renderTelemetryLights();
  }

  async function probeTierHealth(tier) {
    const url = getUrlForTier(tier, CDN_PROBE_REL);
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), PROBE_TIMEOUT_MS) : 0;
    try {
      const resp = await fetch(url, {
        method: "GET",
        mode: "cors",
        cache: "no-store",
        signal: ctrl ? ctrl.signal : undefined,
      });
      if (!resp.ok) {
        // HTTP 429 indicates temporary per-IP rate limiting rather than an origin outage
        if (resp.status !== 429) markTierHealth(tier, "down");
        return false;
      }
      if (resp.body && typeof resp.body.cancel === "function") {
        resp.body.cancel().catch(() => {});
      }
      markTierHealth(tier, "ok");
      return true;
    } catch {
      markTierHealth(tier, "down");
      return false;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function probeAllModalTiers(force = false) {
    const now = Date.now();
    if (!force && now - state.lastModalProbeAt < 15000) return;
    state.lastModalProbeAt = now;
    await probeTierHealth("r2_cdn");
    // The retired r2.dev tier is intentionally never probed: it stays locked.
    const targets = ["mirror_jsdelivr", "mirror_github", "jsdelivr", "github"];
    await Promise.allSettled(targets.map((tier) => probeTierHealth(tier)));
    if (els.cdnModal && !els.cdnModal.classList.contains("hidden")) {
      renderCdnModal();
    }
  }

  function openCdnModal() {
    if (!els.cdnModal) return;
    state.cdnInspectedTier = getActiveEffectiveTier();
    renderCdnModal();
    els.cdnModal.classList.remove("hidden");
    if (els.cdnTriggerBtn) els.cdnTriggerBtn.setAttribute("aria-expanded", "true");
    probeAllModalTiers(false);
  }

  function closeCdnModal() {
    if (!els.cdnModal) return;
    els.cdnModal.classList.add("hidden");
    if (els.cdnTriggerBtn) els.cdnTriggerBtn.setAttribute("aria-expanded", "false");
  }

  function applyTierSelection(tier, rowEl = null) {
    if (!CDN_TIER_META[tier]) return;
    const isDown = getTierHealth(tier) === "down";
    const retired = RETIRED_CDN_TIERS.has(tier);
    state.cdnInspectedTier = tier;

    if (isDown || retired) {
      renderCdnModal();
      const targetRow = els.cdnTierList && els.cdnTierList.querySelector(`[data-tier="${tier}"]`);
      if (targetRow) {
        targetRow.classList.remove("is-denied-shake");
        void targetRow.offsetWidth;
        targetRow.classList.add("is-denied-shake");
      }
      return;
    }

    if (tier === "r2_cdn") {
      state.cdnMode = "auto";
      state.autoTierIdx = 0;
      tierLastOkAt.clear();
      tierErrBurst.clear();
    } else {
      state.cdnMode = tier;
    }

    preloadCache.clear();
    refreshCdnUi();
    if (state.catalog) {
      updateStageSprite(state.activeSpriteIdx, false, false);
      renderVirtualGrid(false);
    }
  }

  function probeAndAdvanceTier(failedTier, force = false) {
    if (state.cdnMode !== "auto") return Promise.resolve(false);
    if (getActiveEffectiveTier() !== failedTier) return Promise.resolve(true);

    const failedIdx = AUTO_FALLBACK_TIERS.indexOf(failedTier);
    if (failedIdx < 0 || failedIdx >= AUTO_FALLBACK_TIERS.length - 1) return Promise.resolve(false);

    if (tierProbeInFlight.has(failedTier)) return tierProbeInFlight.get(failedTier);

    const lastOk = tierLastOkAt.get(failedTier) || 0;
    const burstCount = (tierErrBurst.get(failedTier) || 0) + 1;
    tierErrBurst.set(failedTier, burstCount);
    if (!force && burstCount < 2 && Date.now() - lastOk < PROBE_COOLDOWN_MS) return Promise.resolve(false);

    const job = (async () => {
      try {
        const stillAlive = await probeTierHealth(failedTier);
        if (stillAlive) {
          tierLastOkAt.set(failedTier, Date.now());
          tierErrBurst.set(failedTier, 0);
          return false;
        }
        if (state.cdnMode !== "auto" || getActiveEffectiveTier() !== failedTier) {
          return false;
        }
        for (let nextIdx = failedIdx + 1; nextIdx < AUTO_FALLBACK_TIERS.length; nextIdx++) {
          const cand = AUTO_FALLBACK_TIERS[nextIdx];
          if (await probeTierHealth(cand)) {
            state.cdnChainDown = false;
            if (state.cdnMode === "auto" && state.autoTierIdx < nextIdx) {
              state.autoTierIdx = nextIdx;
              tierErrBurst.clear();
              preloadCache.clear();
              refreshCdnUi();
              if (state.catalog) {
                updateStageSprite(state.activeSpriteIdx, false, false);
                renderVirtualGrid(false);
              }
            }
            return true;
          }
        }
        return false;
      } finally {
        tierProbeInFlight.delete(failedTier);
      }
    })();

    tierProbeInFlight.set(failedTier, job);
    return job;
  }

  function getActiveChar() {
    return state.charByCid.get(state.selectedCid) || state.catalog.characters[0];
  }

  function getSetsForActiveTab(ch) {
    if (!ch) return [];
    return ch.sets.filter((s) => s.cfid === state.activeCreatorTab);
  }

  function getActiveSet() {
    const ch = getActiveChar();
    const sets = getSetsForActiveTab(ch);
    return sets[state.activeSetIdx] || sets[0] || ch.sets[0];
  }

  function getSetIndices(set) {
    if (!set || !set.count) return [];
    if (set._indices) return set._indices;
    const skip = Array.isArray(set.skip) && set.skip.length ? new Set(set.skip) : null;
    const limit = skip ? set.count + skip.size : set.count;
    const indices = [];
    for (let i = 0; i < limit; i++) {
      if (!skip || !skip.has(i)) indices.push(i);
    }
    set._indices = indices;
    return indices;
  }

  function padIndex(n) {
    return String(n).padStart(3, "0");
  }

  function sanitizeFilename(s) {
    return String(s).replace(/[<>:"/\\|?*\s]+/g, "_").replace(/^_+|_+$/g, "");
  }

  function getCreatorLinks(creator) {
    if (!creator) return [];
    if (Array.isArray(creator.links) && creator.links.length) return creator.links;
    return [{ platform: creator.platform, url: creator.link }];
  }

  function buildCreditSnippet(ch, creator) {
    const cname = ch ? `${ch.names.en} (${ch.names.zh_cn})` : "Blue Archive";
    const linksText = creator
      ? getCreatorLinks(creator)
          .map((l) => `${PLAT_LABELS[l.platform] || l.platform}: ${l.url}`)
          .join(" | ")
      : "";
    const authorLine = creator ? `${creator.name} (${linksText})` : "MoeTalk Community Creators";
    return [
      `Expression Sprites: ${cname}`,
      `Sprite Creator: ${authorLine}`,
      `Curated via MoeTalk: https://github.com/ggg555ttt/MoeTalk`,
      `Archive: ${window.location.origin}`,
    ].join("\n");
  }

  function escapeHtmlText(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatHeroTitle(rawText) {
    const escaped = escapeHtmlText(rawText);
    return escaped.replace(
      /(非官方|非公式|Unofficial|비공식|Tidak Resmi)/g,
      '<span class="hero-unofficial">$1</span>'
    );
  }

  function formatHeroDescWithNums(rawText) {
    const escaped = escapeHtmlText(rawText);
    return escaped.replace(
      /(^|[^\w,])(69,299|145|11|6|5)(?=[^\w]|$)/g,
      '$1<span class="hero-num">$2</span>'
    );
  }

  function formatNonCommercialHtml(rawText) {
    const match = String(rawText || "").match(
      /^(.*?\s*)(严禁转售牟利|嚴禁轉售牟利|no resale|転売不可|재판매 금지|dilarang dijual kembali)$/
    );
    if (!match) {
      return `<span class="hero-nc-text">${escapeHtmlText(rawText)}</span>`;
    }
    return `<span class="hero-nc-text">${escapeHtmlText(match[1])}<span class="hero-nc-tail">${escapeHtmlText(match[2])}</span></span>`;
  }

  /* ==================== Language & Static Text Sync ==================== */
  /* CREATOR_NEWS_PURE_START */
  // Share of archive sprites made by a given creator, rounded to a whole percent.
  // Used by the "artist is on X" banner copy ({pct} placeholder); 90 is a safe
  // fallback for first paint / missing catalog data.
  function computeCreatorSharePct(creators, totalSprites, creatorId, fallback) {
    const list = Array.isArray(creators) ? creators : [];
    const total = Number(totalSprites) || 0;
    const creator = list.find((c) => c && c.id === creatorId);
    const count = creator ? Number(creator.spriteCount) || 0 : 0;
    if (!count || !total) return fallback;
    return Math.round((count / total) * 100);
  }
  /* CREATOR_NEWS_PURE_END */

  function updateCreatorNewsBanner() {
    const descEl = document.getElementById("creator-news-desc");
    if (!descEl) return;
    const creators = (state.catalog && state.catalog.creators) || [];
    const total = (state.catalog && state.catalog.meta && state.catalog.meta.totalSprites) || 0;
    const pct = computeCreatorSharePct(creators, total, "CFID_6", 90);
    descEl.textContent = t("creatorNewsDesc").replace("{pct}", String(pct));
  }

  const X_BRAND_SVG =
    '<svg class="x-brand-glyph" viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.966 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"/></svg>';

  function formatXBrandHtml(rawText) {
    return escapeHtmlText(rawText).replace(/\bX\b/g, X_BRAND_SVG);
  }

  function applyI18n() {
    document.documentElement.lang = state.lang.replace("_", "-");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k === "heroTitle") {
        el.innerHTML = formatHeroTitle(t(k));
      } else if (k === "heroDesc") {
        el.innerHTML = formatHeroDescWithNums(t(k));
      } else if (k === "heroNonCommercial") {
        el.innerHTML = formatNonCommercialHtml(t(k));
      } else if (k === "creatorNewsTitle" || k === "creatorNewsCta") {
        el.innerHTML = formatXBrandHtml(t(k));
      } else {
        el.textContent = t(k);
      }
    });
    els.searchInput.placeholder = t("searchPlaceholder");
    els.labelFilterInput.placeholder = t("filterLabelPlaceholder");
    syncSpotlightCollapseBtn();
    els.autoplayBtn.textContent = state.autoPlayTimer ? t("autoPause") : t("autoPlay");
    if (els.splitterDragLabel) {
      els.splitterDragLabel.textContent = state.stageCollapsed ? t("splitterRestore") : t("splitterExpand");
    }
    updateExportButtonLabels();
    updateActiveCreatorChip();
    refreshCdnUi();
    updateChangelogStatsUI();
    updateActiveSpriteLikeUI();
    if (els.changelogModal && !els.changelogModal.classList.contains("hidden")) {
      renderChangelogModal();
    }
    refreshAllScrollAffordances();
    applyChangelogPill();
    updateCreatorNewsBanner();
  }

  function canCopyWebp() {
    return (
      typeof ClipboardItem !== "undefined" &&
      typeof ClipboardItem.supports === "function" &&
      ClipboardItem.supports("image/webp")
    );
  }

  function updateExportButtonLabels() {
    const isPng = state.exportFormat === "png";
    const fmt = isPng ? "PNG" : "WebP";
    els.downloadSingleLabel.textContent = isPng ? t("downloadPng") : t("downloadWebp");
    if (els.copyPngBtn) {
      const span = els.copyPngBtn.querySelector("span");
      if (isPng) {
        if (span) span.textContent = t("copyPng");
        els.copyPngBtn.title = "";
      } else if (canCopyWebp()) {
        if (span) span.textContent = t("copyWebp");
        els.copyPngBtn.title = "";
      } else {
        if (span) span.textContent = t("copyImage");
        els.copyPngBtn.title = t("copyWebpClipboardHint");
      }
    }
    if (els.basketDirectLabel) {
      els.basketDirectLabel.textContent = `${t("downloadDirect")} (${fmt})`;
    }
    els.basketZipLabel.textContent = `${t("downloadZip")} (${fmt})`;
  }

  function updateActiveCreatorChip() {
    if (!state.activeCreatorFilter) {
      els.activeCreatorChip.classList.add("hidden");
      return;
    }
    const cr = state.creatorById.get(state.activeCreatorFilter);
    els.activeCreatorChip.textContent = `${t("creatorFilterPrefix")}${cr ? cr.name : state.activeCreatorFilter} ✕`;
    els.activeCreatorChip.classList.remove("hidden");
  }

  /* ==================== Creator Spotlight & Mobile Continuous Marquee ==================== */
  const PLAT_ICON_SVGS = {
    bilibili:
      '<svg class="plat-icon-svg plat-icon-bili" viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.658.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c0-.373.129-.689.386-.947.258-.257.574-.386.947-.386zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373z"/></svg>',
    tieba:
      '<svg class="plat-icon-svg plat-icon-tieba" viewBox="3 2 18.5 18.5" width="14" height="14" fill="currentColor" aria-hidden="true"><ellipse cx="6.2" cy="8.2" rx="2.1" ry="2.7" transform="rotate(-18 6.2 8.2)"/><ellipse cx="10.2" cy="5.6" rx="2" ry="2.6" transform="rotate(-5 10.2 5.6)"/><ellipse cx="14.7" cy="5.7" rx="2" ry="2.6" transform="rotate(8 14.7 5.7)"/><ellipse cx="18.3" cy="8.6" rx="2.1" ry="2.6" transform="rotate(20 18.3 8.6)"/><path d="M12.2 10.2c-2.6 0-5.4 2.2-5.4 5.1 0 2.3 1.8 3.9 3.7 3.9 1 0 1.4-.4 1.7-.4.3 0 .7.4 1.7.4 1.9 0 3.7-1.6 3.7-3.9 0-2.9-2.8-5.1-5.4-5.1z"/></svg>',
    x: X_BRAND_SVG,
  };

  function platformLabelHtml(plat) {
    if (plat === "x") return X_BRAND_SVG;
    return escapeHtmlText(PLAT_LABELS[plat] || plat);
  }

  function platformBadgeHtml(plat) {
    const label = PLAT_LABELS[plat] || plat;
    const iconHtml = PLAT_ICON_SVGS[plat] || escapeHtmlText(label);
    return `<span class="platform-badge plat-${plat}" aria-label="${escapeHtmlText(label)}" title="${escapeHtmlText(label)}">${iconHtml}</span>`;
  }

  function creatorCardHtml(c, idx, isClone = false) {
    const active = state.activeCreatorFilter === c.id ? "active" : "";
    const cloneCls = isClone ? "creator-card-clone" : "";
    const isVipGold = c.id === "CFID_6";
    const goldCls = isVipGold ? "creator-vip-gold" : "";
    const avatarSrc = c.avatar || "assets/creators/moetalk.jpg";
    const links = getCreatorLinks(c);
    const linkPills = links
      .map(
        (l) =>
          `<a class="creator-home-link" href="${l.url}" target="_blank" rel="noopener noreferrer"${l.platform === "x" ? ' aria-label="X"' : ""} onclick="event.stopPropagation()">${platformLabelHtml(l.platform)} ↗</a>`
      )
      .join("");
    const cardDeco = isVipGold
      ? `<svg class="creator-vip-sparkles" viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M56 12L57.7 16.5L62.2 18.2L57.7 19.9L56 24.4L54.3 19.9L49.8 18.2L54.3 16.5L56 12Z" fill="currentColor" opacity="0.9"/>
          <path d="M68 33L69.1 36L72.1 37.1L69.1 38.2L68 41.2L66.9 38.2L63.9 37.1L66.9 36L68 33Z" fill="currentColor" opacity="0.78"/>
          <path d="M36 9L36.8 11.2L39 12L36.8 12.8L36 15L35.2 12.8L33 12L35.2 11.2L36 9Z" fill="currentColor" opacity="0.62"/>
          <circle cx="48" cy="27" r="1.3" fill="currentColor" opacity="0.55"/>
          <circle cx="64" cy="23" r="1.05" fill="currentColor" opacity="0.5"/>
        </svg>
        <svg class="creator-vip-sparkles-bl" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <path d="M16 32L17.2 35.2L20.4 36.4L17.2 37.6L16 40.8L14.8 37.6L11.6 36.4L14.8 35.2L16 32Z" fill="currentColor" opacity="0.82"/>
          <circle cx="26" cy="43" r="1.2" fill="currentColor" opacity="0.52"/>
          <circle cx="10" cy="24" r="1" fill="currentColor" opacity="0.45"/>
        </svg>`
      : `<svg class="creator-card-sparkles" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <path d="M30 9L31.1 11.9L34 13L31.1 14.1L30 17L28.9 14.1L26 13L28.9 11.9L30 9Z" fill="currentColor" opacity="0.88"/>
          <path d="M18 6L18.6 7.5L20.1 8.1L18.6 8.7L18 10.2L17.4 8.7L15.9 8.1L17.4 7.5L18 6Z" fill="currentColor" opacity="0.58"/>
          <circle cx="35" cy="22" r="1.05" fill="currentColor" opacity="0.55"/>
        </svg>`;
    const crownSvg = isVipGold
      ? `<svg class="creator-vip-crown" viewBox="0 0 36 22" fill="none" aria-hidden="true">
          <path d="M5 17L3.2 8.2L10.4 11.8L18 3.6L25.6 11.8L32.8 8.2L31 17H5Z" fill="#b45309"/>
          <path d="M5.6 16.5L4.4 9.2L11.2 12.6L18 4.4L24.8 12.6L31.6 9.2L30.4 16.5H5.6Z" fill="#f59e0b"/>
          <path d="M18 4.4L11.2 12.6L14.2 16.5H21.8L24.8 12.6L18 4.4Z" fill="#fbbf24"/>
          <path d="M18 5.2L15.4 12.2L18 16.2L20.6 12.2L18 5.2Z" fill="#fde047"/>
          <rect x="4.8" y="16.5" width="26.4" height="3.2" rx="1.4" fill="#d97706"/>
          <rect x="5.6" y="16.9" width="24.8" height="1.1" rx="0.55" fill="#fef08a"/>
          <circle cx="3.8" cy="7.5" r="1.5" fill="#fef3c7" stroke="#d97706" stroke-width="0.9"/>
          <circle cx="32.2" cy="7.5" r="1.5" fill="#fef3c7" stroke="#d97706" stroke-width="0.9"/>
          <circle cx="18" cy="2.9" r="1.8" fill="#fef08a" stroke="#b45309" stroke-width="0.9"/>
          <path d="M18 10.6L20.1 13.1L18 15.6L15.9 13.1L18 10.6Z" fill="#00aeef" stroke="#fffbeb" stroke-width="0.6"/>
          <path d="M18 11.2L19 12.8L18 13.4L17 12.8L18 11.2Z" fill="#bae6fd"/>
          <circle cx="10.4" cy="14" r="1.2" fill="#fb7185" stroke="#fffbeb" stroke-width="0.45"/>
          <circle cx="25.6" cy="14" r="1.2" fill="#fb7185" stroke="#fffbeb" stroke-width="0.45"/>
        </svg>`
      : "";
    const totalAll = (state.catalog && state.catalog.meta && state.catalog.meta.totalSprites) || 69299;
    const sharePct = Math.round((c.spriteCount / totalAll) * 100);
    const vipShareHtml = isVipGold
      ? `<div class="creator-vip-share"><span class="vip-star" aria-hidden="true">✦</span><span>${t("vipShareLine").replace("{pct}", String(sharePct))}</span><span class="vip-star" aria-hidden="true">✦</span></div>`
      : "";
    const formerHtml = c.formerName
      ? `<div class="creator-former" title="${escapeHtmlText(c.formerName)}"><span class="creator-former-tag">${t("akaLabel")}</span><span class="creator-former-text">${escapeHtmlText(c.formerName)}</span></div>`
      : "";
    const avatarDim = isVipGold ? 72 : 48;
    const avatarLoadAttr = isClone ? 'loading="lazy"' : "";
    return `
      <article class="creator-card ${active} ${goldCls} ${cloneCls}" data-cfid="${c.id}" style="animation-delay:${Math.min(idx * 24, 240)}ms" tabindex="${isClone ? "-1" : "0"}" role="button" aria-pressed="${Boolean(active)}" ${isClone ? 'aria-hidden="true"' : ""}>
        ${cardDeco}
        <div class="creator-card-row">
          <div class="creator-avatar-wrap">
            ${crownSvg}
            <img class="creator-avatar-img ring-${c.platform}" src="${avatarSrc}" alt="${c.name}" width="${avatarDim}" height="${avatarDim}" ${avatarLoadAttr} decoding="async" draggable="false" />
          </div>
          <div class="creator-info">
            <div class="creator-badges">
              ${links.map((l) => platformBadgeHtml(l.platform)).join("")}
            </div>
            <div class="creator-name" title="${c.name}">${c.name}</div>
            ${formerHtml}
          </div>
        </div>
        ${vipShareHtml}
        <div class="creator-bottom">
          <span class="creator-stat-pill">
            <svg class="cstat-icon" viewBox="0 0 12 12" width="10" height="10" fill="none" aria-hidden="true"><rect x="1.5" y="2.8" width="6.8" height="6.8" rx="1.4" stroke="currentColor" stroke-width="1.2"/><path d="M4.2 1.3h5.1A1.4 1.4 0 0 1 10.7 2.7v5.1" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>
            <span class="cstat-pair"><strong class="cstat-num">${c.spriteCount.toLocaleString()}</strong><span class="cstat-unit">${t("spritesUnit")}</span></span>
            <span class="cstat-divider" aria-hidden="true"></span>
            <span class="cstat-pair"><strong class="cstat-num">${c.charCount}</strong><span class="cstat-unit">${t("charsUnit")}</span></span>
          </span>
          <div class="creator-links-row">${linkPills}</div>
        </div>
      </article>`;
  }

  const creatorMobileMq =
    typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(max-width: 640px)") : null;

  function renderCreators() {
    const primary = state.catalog.creators.map((c, idx) => creatorCardHtml(c, idx, false)).join("");
    const clones =
      creatorMobileMq && creatorMobileMq.matches
        ? state.catalog.creators.map((c, idx) => creatorCardHtml(c, idx, true)).join("")
        : "";
    els.creatorStrip.innerHTML = primary + clones;
    els.clearCreatorFilter.classList.toggle("hidden", !state.activeCreatorFilter);
    updateActiveCreatorChip();
  }

  function initCreatorMarquee() {
    const strip = els.creatorStrip;
    const mobileMq = window.matchMedia("(max-width: 640px)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pausedUntil = 0;
    let activeTouches = 0;
    let pointerActive = false;
    let floatPos = strip.scrollLeft || 0;
    let lastTs = 0;
    let marqueeVisible = true;
    let scrollingPageUntil = 0;
    let marqueeRaf = 0;

    if (typeof IntersectionObserver === "function") {
      new IntersectionObserver(
        (entries) => {
          marqueeVisible = Boolean(entries[0] && entries[0].isIntersecting);
        },
        { threshold: 0.02 }
      ).observe(strip);
    }

    window.addEventListener(
      "scroll",
      () => {
        if (mobileMq.matches) scrollingPageUntil = performance.now() + 220;
      },
      { passive: true }
    );

    const pause = (ms = 1200) => {
      pausedUntil = performance.now() + ms;
      floatPos = strip.scrollLeft || 0;
    };

    strip.addEventListener(
      "touchstart",
      (e) => {
        activeTouches = e.touches ? e.touches.length : 1;
        pause(1600);
      },
      { passive: true }
    );
    strip.addEventListener(
      "touchend",
      (e) => {
        activeTouches = e.touches ? e.touches.length : 0;
        if (activeTouches === 0) pointerActive = false;
        pause(1100);
      },
      { passive: true }
    );
    strip.addEventListener(
      "touchcancel",
      () => {
        activeTouches = 0;
        pointerActive = false;
        pause(900);
      },
      { passive: true }
    );
    strip.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType === "mouse") {
          pointerActive = true;
        }
        pause(1600);
      },
      { passive: true }
    );
    const clearPointer = () => {
      pointerActive = false;
      activeTouches = 0;
    };
    window.addEventListener("pointerup", clearPointer, { passive: true });
    window.addEventListener("pointercancel", clearPointer, { passive: true });
    window.addEventListener("blur", clearPointer);
    strip.addEventListener("wheel", () => pause(1300), { passive: true });
    strip.addEventListener(
      "scroll",
      () => {
        if (activeTouches > 0 || pointerActive || performance.now() < pausedUntil) {
          floatPos = strip.scrollLeft || 0;
        }
      },
      { passive: true }
    );

    function tick(ts) {
      marqueeRaf = 0;
      if (!mobileMq.matches || reducedMotionMq.matches || document.hidden) {
        lastTs = 0;
        return;
      }
      if (lastTs === 0) lastTs = ts;
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;

      const sheetOpen = els.inspectorPane && els.inspectorPane.classList.contains("sheet-open");
      const modalOpen =
        (els.creditsModal && !els.creditsModal.classList.contains("hidden")) ||
        (els.cdnModal && !els.cdnModal.classList.contains("hidden")) ||
        (els.changelogModal && !els.changelogModal.classList.contains("hidden")) ||
        (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) ||
        (els.saveSheetModal && !els.saveSheetModal.classList.contains("hidden"));
      if (
        marqueeVisible &&
        ts >= scrollingPageUntil &&
        !state.spotlightCollapsed &&
        !sheetOpen &&
        !modalOpen &&
        activeTouches === 0 &&
        !pointerActive &&
        ts >= pausedUntil
      ) {
        const half = strip.scrollWidth / 2;
        if (half > strip.clientWidth) {
          // Brisk, silky subpixel accumulator (~96 px/sec) with seamless loop
          floatPos += dt * 0.096;
          if (floatPos >= half) {
            floatPos -= half;
          }
          strip.scrollLeft = floatPos;
        }
      } else {
        floatPos = strip.scrollLeft || 0;
      }
      marqueeRaf = requestAnimationFrame(tick);
    }

    function syncMarqueeLoop() {
      if (mobileMq.matches && !reducedMotionMq.matches && !document.hidden) {
        if (!marqueeRaf) marqueeRaf = requestAnimationFrame(tick);
      } else if (marqueeRaf) {
        cancelAnimationFrame(marqueeRaf);
        marqueeRaf = 0;
        lastTs = 0;
      }
    }

    const onCreatorBreakpointChange = () => {
      if (state.catalog) renderCreators();
      syncMarqueeLoop();
    };
    mobileMq.addEventListener?.("change", onCreatorBreakpointChange);
    reducedMotionMq.addEventListener?.("change", syncMarqueeLoop);
    document.addEventListener("visibilitychange", syncMarqueeLoop);
    syncMarqueeLoop();
  }

  /* ==================== Horizontal Scroll Edge Glow & Chevrons ==================== */
  let cachedHScrollWraps = null;
  let hScrollRefreshRaf = 0;

  function getHScrollTrack(wrap) {
    if (!wrap) return null;
    if (!wrap._hTrack) wrap._hTrack = wrap.querySelector(".h-scroll-track");
    return wrap._hTrack;
  }

  function applyHScrollWrapState(wrap, scrollable, hasLeft, hasRight) {
    wrap.classList.toggle("has-left", hasLeft);
    wrap.classList.toggle("has-right", hasRight);
    if (wrap.id === "creator-tabs-wrap" && els.artistScrollCue) {
      els.artistScrollCue.classList.toggle("visible", scrollable);
    }
  }

  function updateHScrollWrap(wrap) {
    if (!wrap) return;
    const track = getHScrollTrack(wrap);
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const scrollable = maxScroll > 6;
    const hasLeft = scrollable && track.scrollLeft > 4;
    const hasRight = scrollable && track.scrollLeft < maxScroll - 4;
    applyHScrollWrapState(wrap, scrollable, hasLeft, hasRight);
  }

  function refreshAllScrollAffordances() {
    if (hScrollRefreshRaf) return;
    hScrollRefreshRaf = requestAnimationFrame(() => {
      hScrollRefreshRaf = 0;
      const wraps = cachedHScrollWraps || document.querySelectorAll(".h-scroll-wrap");
      const batch = [];
      for (const wrap of wraps) {
        const track = getHScrollTrack(wrap);
        if (!track) continue;
        const maxScroll = track.scrollWidth - track.clientWidth;
        const scrollable = maxScroll > 6;
        batch.push({
          wrap,
          scrollable,
          hasLeft: scrollable && track.scrollLeft > 4,
          hasRight: scrollable && track.scrollLeft < maxScroll - 4,
        });
      }
      for (const item of batch) {
        applyHScrollWrapState(item.wrap, item.scrollable, item.hasLeft, item.hasRight);
      }
    });
  }

  function initHScrollAffordances() {
    const rafMap = new WeakMap();
    const scheduleUpdate = (wrap) => {
      if (rafMap.get(wrap)) return;
      rafMap.set(
        wrap,
        requestAnimationFrame(() => {
          rafMap.delete(wrap);
          updateHScrollWrap(wrap);
        })
      );
    };

    cachedHScrollWraps = Array.from(document.querySelectorAll(".h-scroll-wrap"));
    const sharedRo =
      typeof ResizeObserver === "function"
        ? new ResizeObserver((entries) => {
            if (state.isDraggingStage) return;
            for (const entry of entries) {
              const wrap = entry.target._hWrap || (entry.target.classList.contains("h-scroll-wrap") ? entry.target : null);
              if (wrap) scheduleUpdate(wrap);
            }
          })
        : null;

    cachedHScrollWraps.forEach((wrap) => {
      const track = getHScrollTrack(wrap);
      const leftBtn = wrap.querySelector(".h-scroll-left");
      const rightBtn = wrap.querySelector(".h-scroll-right");
      if (!track) return;
      track._hWrap = wrap;

      track.addEventListener("scroll", () => scheduleUpdate(wrap), { passive: true });
      if (leftBtn) {
        leftBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          track.scrollBy({ left: -Math.max(150, Math.round(track.clientWidth * 0.65)), behavior: "smooth" });
        });
      }
      if (rightBtn) {
        rightBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          track.scrollBy({ left: Math.max(150, Math.round(track.clientWidth * 0.65)), behavior: "smooth" });
        });
      }
      if (sharedRo) {
        sharedRo.observe(wrap);
        sharedRo.observe(track);
      }

      if (track.id === "school-pills") {
        let activeDown = false;
        let dragging = false;
        let startX = 0;
        let startScroll = 0;
        let suppressClickUntil = 0;

        const onMouseMove = (e) => {
          if (!activeDown) return;
          const dx = e.clientX - startX;
          if (!dragging && Math.abs(dx) > 5) {
            dragging = true;
            track.classList.add("is-dragging");
          }
          if (dragging) {
            e.preventDefault();
            track.scrollLeft = startScroll - dx;
          }
        };

        const endDrag = () => {
          if (!activeDown) return;
          activeDown = false;
          window.removeEventListener("mousemove", onMouseMove);
          window.removeEventListener("mouseup", endDrag);
          window.removeEventListener("blur", endDrag);
          if (dragging) {
            dragging = false;
            track.classList.remove("is-dragging");
            suppressClickUntil = performance.now() + 90;
            scheduleUpdate(wrap);
          }
        };

        track.addEventListener("mousedown", (e) => {
          if (e.button !== 0 || track.scrollWidth <= track.clientWidth + 4) return;
          activeDown = true;
          dragging = false;
          startX = e.clientX;
          startScroll = track.scrollLeft;
          window.addEventListener("mousemove", onMouseMove);
          window.addEventListener("mouseup", endDrag);
          window.addEventListener("blur", endDrag);
        });

        track.addEventListener(
          "click",
          (e) => {
            if (performance.now() < suppressClickUntil) {
              e.preventDefault();
              e.stopPropagation();
              suppressClickUntil = 0;
            }
          },
          true
        );
      }
    });
    window.addEventListener("resize", refreshAllScrollAffordances, { passive: true });
  }

  /* ==================== School Pills & Roster Filtering ==================== */
  const defaultCharCollator =
    typeof Intl !== "undefined" && Intl.Collator ? new Intl.Collator() : null;

  function syncActiveSchoolPill() {
    const pills = els.schoolPills.querySelectorAll(".school-pill");
    if (!pills.length) return false;
    pills.forEach((btn) => {
      const isActive = btn.dataset.school === state.activeSchool;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    return true;
  }

  function renderSchools() {
    const prevScrollLeft = els.schoolPills.scrollLeft;
    const totalCount = state.catalog.characters.length;
    const allActive = state.activeSchool === "ALL";
    const pills = [
      `<button type="button" class="school-pill school-pill-all ${allActive ? "active" : ""}" data-school="ALL" role="tab" aria-selected="${allActive ? "true" : "false"}">
        <span>${t("allSchools")}</span>
        <span class="school-pill-count">${totalCount}</span>
      </button>`,
    ];
    for (const s of state.catalog.schools) {
      const isActive = state.activeSchool === s.id;
      pills.push(`
        <button type="button" class="school-pill ${isActive ? "active" : ""}" data-school="${s.id}" role="tab" aria-selected="${isActive ? "true" : "false"}">
          <span class="school-icon-badge"><img src="${s.icon}" alt="" loading="lazy" decoding="async" draggable="false" /></span>
          <span>${getSchoolName(s)}</span>
          <span class="school-pill-count">${s.count}</span>
        </button>`);
    }
    els.schoolPills.innerHTML = pills.join("");
    if (prevScrollLeft) els.schoolPills.scrollLeft = prevScrollLeft;
    refreshAllScrollAffordances();
  }

  function getFilteredCharacters() {
    const q = state.searchQuery.trim().toLowerCase();
    const creatorFilter = state.activeCreatorFilter;
    const list = state.catalog.characters.filter((ch) => {
      if (state.activeSchool !== "ALL" && ch.schoolId !== state.activeSchool) return false;
      if (creatorFilter && !(ch._creatorSet ? ch._creatorSet.has(creatorFilter) : ch.creatorIds.includes(creatorFilter))) {
        return false;
      }
      if (!q) return true;
      if (`charid_${ch.cid}` === q || String(ch.cid) === q) return true;
      if (ch._searchText !== undefined) return ch._searchText.includes(q);
      const fields = [
        ch.names.en,
        ch.names.jp,
        ch.names.kr,
        ch.names.zh_cn,
        ch.names.zh_tw,
        ch.names.pinyin,
        ch.clubNames.en,
        ch.clubNames.jp,
        ch.clubNames.zh_cn,
        ch.schoolId,
      ];
      return fields.some((v) => v && v.toLowerCase().includes(q));
    });

    if (state.sortBy === "name") {
      list.sort((a, b) =>
        defaultCharCollator
          ? defaultCharCollator.compare(getCharName(a), getCharName(b))
          : getCharName(a).localeCompare(getCharName(b))
      );
    } else if (state.sortBy === "cid") {
      list.sort((a, b) => a.cid - b.cid);
    } else {
      list.sort((a, b) => {
        const countA = creatorFilter
          ? ((a._creatorCounts && a._creatorCounts[creatorFilter]) || 0)
          : a.totalSprites;
        const countB = creatorFilter
          ? ((b._creatorCounts && b._creatorCounts[creatorFilter]) || 0)
          : b.totalSprites;
        return countB - countA || a.cid - b.cid;
      });
    }
    return list;
  }

  function renderRoster(withTransition = false) {
    const filtered = getFilteredCharacters();
    els.rosterCountBadge.textContent = `${filtered.length} / ${state.catalog.characters.length}`;
    els.rosterEmpty.classList.toggle("hidden", filtered.length > 0);
    const creatorFilter = state.activeCreatorFilter;

    const draw = () => {
      els.rosterGrid.innerHTML = filtered
        .map((ch, idx) => {
          const school = state.schoolById.get(ch.schoolId);
          const count = creatorFilter
            ? ((ch._creatorCounts && ch._creatorCounts[creatorFilter]) || 0)
            : ch.totalSprites;
          const mainName = getCharName(ch);
          const subName = state.lang === "en" || state.lang === "id" ? `${ch.names.jp} · ${ch.names.zh_cn}` : ch.names.en;
          const active = ch.cid === state.selectedCid ? "active" : "";
          const imgAttrs = idx < 12 ? (idx < 6 ? 'fetchpriority="high"' : "") : 'loading="lazy"';
          return `
          <article class="char-card ${active}" data-cid="${ch.cid}" tabindex="0">
            <div class="char-avatar-box">
              <img src="${ch.avatar}" alt="${mainName}" width="160" height="160" ${imgAttrs} decoding="async" draggable="false" />
              ${school ? `<div class="char-school-dot"><img src="${school.icon}" alt="" width="22" height="22" loading="lazy" decoding="async" draggable="false" /></div>` : ""}
              <div class="char-count-pill"><span>${count.toLocaleString()}</span></div>
            </div>
            <div class="char-name-main" title="${mainName}">${mainName}</div>
            <div class="char-name-sub" title="${subName}">${subName}</div>
          </article>`;
        })
        .join("");
    };

    if (
      withTransition &&
      typeof document.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      document.startViewTransition(draw);
    } else {
      draw();
    }
  }

  /* ==================== 3D Tilt & Spotlight Pointer Effects ==================== */
  function attachTiltDelegate(container, selector) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let activeCard = null;
    let pendingEvent = null;
    let tiltRaf = 0;

    function resetCard(card) {
      if (!card) return;
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    }

    function applyTiltFrame() {
      tiltRaf = 0;
      const ev = pendingEvent;
      if (!ev || state.isPageScrolling) return;
      const card = ev.card;
      if (!card || !card.isConnected) {
        activeCard = null;
        return;
      }
      if (activeCard && activeCard !== card) {
        resetCard(activeCard);
      }
      activeCard = card;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const rx = ((y / rect.height - 0.5) * -7).toFixed(2);
      const ry = ((x / rect.width - 0.5) * 7).toFixed(2);
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.setProperty("--rx", `${rx}deg`);
      card.style.setProperty("--ry", `${ry}deg`);
    }

    container.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || state.isPageScrolling) return;
      const card = e.target.closest(selector);
      if (!card) return;
      pendingEvent = { card, clientX: e.clientX, clientY: e.clientY };
      if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTiltFrame);
    }, { passive: true });
    container.addEventListener("pointerleave", () => {
      pendingEvent = null;
      if (tiltRaf) {
        cancelAnimationFrame(tiltRaf);
        tiltRaf = 0;
      }
      resetCard(activeCard);
      activeCard = null;
    });
    container.addEventListener(
      "pointerout",
      (e) => {
        const card = e.target.closest(selector);
        if (card && !card.contains(e.relatedTarget)) {
          resetCard(card);
          if (activeCard === card) activeCard = null;
        }
      },
      true
    );
  }

  /* ==================== Inspector & Virtual Thumbnail Grid ==================== */
  function stopAutoPlay() {
    if (state.autoPlayTimer) {
      clearInterval(state.autoPlayTimer);
      state.autoPlayTimer = null;
      els.autoplayBtn.classList.remove("playing");
      els.autoplayBtn.textContent = t("autoPlay");
      syncActiveSpriteLike(getCurrentSpriteRel());
    }
  }

  let inspectorGuideTimers = [];
  let inspectorGuideRafs = [];
  let inspectorGuideSeqToken = 0;

  function clearInspectorGuideTimers() {
    inspectorGuideSeqToken += 1;
    while (inspectorGuideTimers.length) {
      clearTimeout(inspectorGuideTimers.pop());
    }
    while (inspectorGuideRafs.length) {
      cancelAnimationFrame(inspectorGuideRafs.pop());
    }
    if (els.creatorControlBox) els.creatorControlBox.classList.remove("hint-flash");
    if (els.setsControlBox) els.setsControlBox.classList.remove("hint-flash", "sets-flash");
    if (els.thumbSplitterBar) els.thumbSplitterBar.classList.remove("splitter-flash");
    if (els.creatorHintBubble) els.creatorHintBubble.classList.remove("bubble-flash");
    if (els.setsHintBubble) els.setsHintBubble.classList.remove("bubble-flash");
    if (els.splitterHintBubble) els.splitterHintBubble.classList.remove("bubble-flash");
  }

  function dismissHintBubble(flagKey, bubbleEl) {
    state[flagKey] = true;
    if (!bubbleEl || bubbleEl.classList.contains("hidden")) return;
    bubbleEl.classList.remove("bubble-flash");
    bubbleEl.classList.add("fade-out");
    setTimeout(() => bubbleEl.classList.add("hidden"), 280);
  }

  function dismissCreatorBubble() {
    dismissHintBubble("creatorBubbleDismissed", els.creatorHintBubble);
  }

  function dismissSetsBubble() {
    dismissHintBubble("setsBubbleDismissed", els.setsHintBubble);
  }

  function dismissSplitterBubble() {
    dismissHintBubble("splitterBubbleDismissed", els.splitterHintBubble);
  }

  function triggerStepFlash(boxEl, boxClass, bubbleEl, isDismissed) {
    if (window.innerWidth <= 1024 && !els.inspectorPane.classList.contains("sheet-open")) return;
    const seqToken = inspectorGuideSeqToken;
    const showBubble = Boolean(bubbleEl && !isDismissed());
    if (boxEl) boxEl.classList.remove(boxClass);
    if (showBubble) {
      syncHintDotBreathPhase(bubbleEl);
      bubbleEl.classList.remove("hidden", "fade-out", "bubble-flash");
    }
    // Wait until the unhidden bubble completes initial layout/paint so box + bubble ::after start on the exact same frame.
    const rafId = requestAnimationFrame(() => {
      if (seqToken !== inspectorGuideSeqToken) return;
      if (boxEl) boxEl.classList.add(boxClass);
      if (showBubble) bubbleEl.classList.add("bubble-flash");
      inspectorGuideTimers.push(
        setTimeout(() => {
          if (boxEl) boxEl.classList.remove(boxClass);
          if (showBubble) bubbleEl.classList.remove("bubble-flash");
        }, 1150)
      );
    });
    inspectorGuideRafs.push(rafId);
  }

  function runInspectorGuideSequence(startDelayMs = 260) {
    if (state.inspectorGuideRuns >= 2) return;
    clearInspectorGuideTimers();
    state.inspectorGuideRuns += 1;

    const steps = [
      {
        box: els.creatorControlBox,
        boxClass: "hint-flash",
        bubble: els.creatorHintBubble,
        isDismissed: () => state.creatorBubbleDismissed,
      },
      {
        box: els.setsControlBox,
        boxClass: "hint-flash",
        bubble: els.setsHintBubble,
        isDismissed: () => state.setsBubbleDismissed,
      },
      {
        box: els.thumbSplitterBar,
        boxClass: "splitter-flash",
        bubble: els.splitterHintBubble,
        isDismissed: () => state.splitterBubbleDismissed,
      },
    ];

    let offset = startDelayMs;
    for (const step of steps) {
      if (step.isDismissed()) continue;
      const fireAt = offset;
      offset += 1200;
      inspectorGuideTimers.push(
        setTimeout(() => {
          triggerStepFlash(step.box, step.boxClass, step.bubble, step.isDismissed);
        }, fireAt)
      );
    }
  }

  function setStageCollapsed(collapsed, customHeight = null) {
    state.stageCollapsed = Boolean(collapsed);
    state.customStageHeight = collapsed ? null : customHeight;
    state.isDraggingStage = false;
    const shell = els.stageFoldShell;
    const pane = els.inspectorPane;
    if (!shell || !pane) return;

    shell.classList.remove("dragging", "fold-locked");
    pane.classList.remove("dragging-stage");
    els.stageCard.style.height = "";
    els.thumbSplitterBar.classList.remove("active-drag");

    if (collapsed) {
      pane.classList.add("stage-collapsed");
      pane.classList.remove("has-custom-stage");
      shell.classList.remove("has-custom-height");
      shell.style.height = "0px";
      els.stageCard.style.setProperty("--fold", "1");
      els.splitterMiniBadge.classList.remove("hidden");
    } else if (typeof customHeight === "number" && customHeight > 0) {
      pane.classList.remove("stage-collapsed");
      pane.classList.add("has-custom-stage");
      shell.classList.add("has-custom-height");
      shell.style.height = `${Math.round(customHeight)}px`;
      els.stageCard.style.setProperty("--fold", "0");
      els.splitterMiniBadge.classList.add("hidden");
    } else {
      pane.classList.remove("stage-collapsed", "has-custom-stage");
      shell.classList.remove("has-custom-height");
      shell.style.height = "";
      els.stageCard.style.removeProperty("--fold");
      els.splitterMiniBadge.classList.add("hidden");
    }

    els.toggleStageFoldBtn.setAttribute("aria-expanded", String(!collapsed));
    els.splitterDragLabel.textContent = collapsed ? t("splitterRestore") : t("splitterExpand");
    setTimeout(() => renderVirtualGrid(false), 380);
  }

  function initStageSplitter() {
    const bar = els.thumbSplitterBar;
    const shell = els.stageFoldShell;
    if (!bar || !shell) return;

    let dragging = false;
    let activePointerId = null;
    let startY = 0;
    let startH = 0;
    let baseNaturalH = 260;
    let maxStageH = 420;
    let lastY = 0;
    let lastTime = 0;
    let lastVy = 0;
    let moved = false;
    let dragRaf = 0;
    let latestClientY = 0;
    let latestMoveTime = 0;
    let foldCardLocked = false;
    let baseVpH = 220;

    const getNaturalStageHeight = () => {
      const wasCollapsed = state.stageCollapsed;
      const hadCustom = shell.classList.contains("has-custom-height");
      if (!wasCollapsed && !hadCustom) {
        return Math.max(190, shell.getBoundingClientRect().height || 260);
      }
      return Math.min(300, Math.max(210, Math.round(els.inspectorPane.clientHeight * 0.36)));
    };

    const applyDragFrame = () => {
      dragRaf = 0;
      if (!dragging) return;

      const dy = latestClientY - startY;
      if (Math.abs(dy) > 3) moved = true;
      const nextH = Math.max(0, Math.min(maxStageH, startH + dy));
      const dt = latestMoveTime - lastTime;
      if (dt > 0) {
        lastVy = (latestClientY - lastY) / dt;
        lastY = latestClientY;
        lastTime = latestMoveTime;
      }

      const isMobileLayout = window.innerWidth <= 1024;
      const lockThreshold = isMobileLayout
        ? Math.round(baseNaturalH)
        : Math.min(180, Math.max(120, Math.round(baseNaturalH * 0.68)));
      const foldThreshold = isMobileLayout ? Math.round(baseNaturalH * 0.94) : lockThreshold;

      const shouldLockCard = nextH < lockThreshold;
      if (shouldLockCard !== foldCardLocked) {
        foldCardLocked = shouldLockCard;
        if (shouldLockCard) {
          els.stageCard.style.height = `${lockThreshold}px`;
          shell.classList.add("fold-locked");
        } else {
          els.stageCard.style.height = "";
          shell.classList.remove("fold-locked");
        }
      }

      const roundedH = Math.round(nextH);
      shell.style.height = `${roundedH}px`;

      const foldProgress = nextH < foldThreshold ? Math.min(1, (foldThreshold - nextH) / foldThreshold) : 0;
      els.stageCard.style.setProperty("--fold", foldProgress.toFixed(3));

      // Skip mid-drag virtual grid reflows unless expanded beyond pre-rendered bottom overscan rows
      const approxExpandedVp = baseVpH + (startH - roundedH);
      if (hasMoreRowsBelow && lastScrollTop + approxExpandedVp > lastRenderedBottomPx - 24) {
        renderVirtualGrid(false);
      }
    };

    const onPointerMove = (e) => {
      if (!dragging || e.pointerId !== activePointerId) return;
      latestClientY = e.clientY;
      latestMoveTime = performance.now();
      if (!dragRaf) {
        dragRaf = requestAnimationFrame(applyDragFrame);
      }
    };

    const finishDrag = (e) => {
      if (!dragging || (e && e.pointerId !== undefined && e.pointerId !== activePointerId)) return;
      if (dragRaf) {
        cancelAnimationFrame(dragRaf);
        dragRaf = 0;
        applyDragFrame();
      }
      dragging = false;
      state.isDraggingStage = false;
      activePointerId = null;
      bar.releasePointerCapture?.(e?.pointerId);

      const finalH = shell.getBoundingClientRect().height;
      if (!moved) {
        // Restore cleanly without altering state if it wasn't dragged
        if (state.stageCollapsed) setStageCollapsed(true);
        else setStageCollapsed(false, state.customStageHeight);
        return;
      }

      if ((lastVy < -0.45 && finalH < baseNaturalH + 20) || finalH < 105) {
        setStageCollapsed(true);
      } else if (lastVy > 0.45 && startH <= 10 && finalH > 20) {
        setStageCollapsed(false, null);
      } else if (Math.abs(finalH - baseNaturalH) <= 22) {
        setStageCollapsed(false, null);
      } else {
        setStageCollapsed(false, Math.max(130, Math.round(finalH)));
      }
      renderVirtualGrid(false);
    };

    if (els.splitterHintBubble) {
      els.splitterHintBubble.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
      });
      els.splitterHintBubble.addEventListener("click", (e) => {
        e.stopPropagation();
        dismissSplitterBubble();
      });
    }

    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest("#toggle-stage-fold-btn") || e.target.closest("#splitter-hint-bubble")) return;
      if (e.button !== undefined && e.button !== 0) return;
      dismissSplitterBubble();

      baseNaturalH = getNaturalStageHeight();
      maxStageH = Math.max(260, Math.min(440, Math.round(els.inspectorPane.clientHeight * 0.56)));
      startH = state.stageCollapsed ? 0 : shell.getBoundingClientRect().height || baseNaturalH;
      baseVpH = els.thumbViewport.clientHeight || 220;
      startY = e.clientY;
      lastY = e.clientY;
      latestClientY = e.clientY;
      lastTime = performance.now();
      latestMoveTime = lastTime;
      lastVy = 0;
      moved = false;
      foldCardLocked = false;
      dragging = true;
      state.isDraggingStage = true;
      activePointerId = e.pointerId;

      els.inspectorPane.classList.remove("stage-collapsed");
      els.inspectorPane.classList.add("has-custom-stage", "dragging-stage");
      shell.classList.add("dragging", "has-custom-height");
      bar.classList.add("active-drag");
      shell.style.height = `${Math.round(startH)}px`;
      if (startH < Math.round(baseNaturalH)) {
        const lockH =
          window.innerWidth <= 1024
            ? Math.round(baseNaturalH)
            : Math.min(180, Math.max(120, Math.round(baseNaturalH * 0.68)));
        if (startH < lockH) {
          els.stageCard.style.height = `${lockH}px`;
          shell.classList.add("fold-locked");
          foldCardLocked = true;
        }
      }
      bar.setPointerCapture?.(e.pointerId);
    });

    bar.addEventListener("pointermove", onPointerMove);
    bar.addEventListener("pointerup", finishDrag);
    bar.addEventListener("pointercancel", finishDrag);

    bar.addEventListener("dblclick", (e) => {
      if (e.target.closest("#toggle-stage-fold-btn") || e.target.closest("#splitter-hint-bubble")) return;
      dismissSplitterBubble();
      setStageCollapsed(!state.stageCollapsed);
    });

    els.toggleStageFoldBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dismissSplitterBubble();
      setStageCollapsed(!state.stageCollapsed);
    });
  }

  let labelFilterDebounce = 0;

  function clearLabelFilterState() {
    clearTimeout(labelFilterDebounce);
    labelFilterDebounce = 0;
    state.labelFilter = "";
    if (els.labelFilterInput) els.labelFilterInput.value = "";
  }

  function selectCharacter(cid, openMobileSheet = false, opts = null) {
    const ch = state.charByCid.get(cid);
    if (!ch) return;
    stopAutoPlay();
    state.selectedCid = cid;
    state.activeMoodFilter = "ALL";
    clearLabelFilterState();

    if (opts && opts.creatorTab && ch.creatorIds.includes(opts.creatorTab)) {
      state.activeCreatorTab = opts.creatorTab;
    } else if (state.activeCreatorFilter && ch.creatorIds.includes(state.activeCreatorFilter)) {
      state.activeCreatorTab = state.activeCreatorFilter;
    } else if (!ch.creatorIds.includes(state.activeCreatorTab)) {
      state.activeCreatorTab = ch.creatorIds[0];
    }
    const setsForTab = getSetsForActiveTab(ch);
    state.activeSetIdx = opts && Number.isFinite(opts.setIdx) && opts.setIdx < setsForTab.length ? opts.setIdx : 0;
    const targetSet = setsForTab[state.activeSetIdx] || ch.sets[0];
    const validIndices = getSetIndices(targetSet);
    state.activeSpriteIdx =
      opts && Number.isFinite(opts.spriteIdx) && validIndices.includes(opts.spriteIdx)
        ? opts.spriteIdx
        : validIndices[0] ?? 0;
    resetStageTransform();

    document.querySelectorAll(".char-card.active").forEach((el) => el.classList.remove("active"));
    const card = els.rosterGrid.querySelector(`.char-card[data-cid="${cid}"]`);
    if (card) card.classList.add("active");

    renderInspector();

    if (openMobileSheet && window.innerWidth <= 1024) {
      els.inspectorPane.classList.add("sheet-open");
      els.inspectorBackdrop.classList.add("open");
      document.body.style.overflow = "hidden";
      runInspectorGuideSequence(300);
    } else if (window.innerWidth > 1024) {
      runInspectorGuideSequence(opts ? 520 : 180);
    }
  }

  function closeMobileSheet() {
    stopAutoPlay();
    clearInspectorGuideTimers();
    els.inspectorPane.classList.remove("sheet-open");
    els.inspectorBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderInspector() {
    const ch = getActiveChar();
    if (!ch) return;
    const school = state.schoolById.get(ch.schoolId);

    els.inspAvatar.src = ch.avatar;
    els.inspAvatar.alt = getCharName(ch);
    els.inspName.textContent = getCharName(ch);
    els.inspCid.textContent = `CharID_${ch.cid}`;
    els.inspSubnames.textContent = `${ch.names.en} · ${ch.names.jp} · ${ch.names.kr} · ${ch.names.zh_cn}`;
    if (school) {
      els.inspSchoolIcon.src = school.icon;
      els.inspSchoolClub.textContent = `${getSchoolName(school)} · ${ch.clubNames[state.lang] || ch.clubNames.en}`;
    }
    els.inspTotalCount.textContent = `${ch.totalSprites.toLocaleString()} ${t("spritesUnit")}`;

    els.inspCreatorTabs.innerHTML = ch.creatorIds
      .map((cfid) => {
        const cr = state.creatorById.get(cfid);
        const sum = (ch._creatorCounts && ch._creatorCounts[cfid]) || ch.sets.filter((s) => s.cfid === cfid).reduce((a, s) => a + s.count, 0);
        const active = cfid === state.activeCreatorTab ? "active" : "";
        const avatarImg = cr && cr.avatar ? `<img class="creator-tab-avatar" src="${cr.avatar}" alt="" decoding="async" draggable="false" />` : "";
        const primaryUrl = cr ? getCreatorLinks(cr)[0].url : "";
        return `
        <div class="creator-tab ${active}" data-cfid="${cfid}" role="tab" tabindex="0" aria-selected="${Boolean(active)}" title="${cr && cr.formerName ? cr.formerName : ""}">
          ${avatarImg}
          <span class="creator-tab-name">${cr ? cr.name : cfid}</span>
          <span>(${sum.toLocaleString()})</span>
          ${primaryUrl ? `<a href="${primaryUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" title="Homepage">↗</a>` : ""}
        </div>`;
      })
      .join("");

    const sets = getSetsForActiveTab(ch);
    if (state.activeSetIdx >= sets.length) state.activeSetIdx = 0;
    if (els.setGroupLabel) {
      els.setGroupLabel.textContent = `${t("setsLabel")} (${sets.length})`;
    }
    els.inspSetPills.innerHTML = sets
      .map((s, idx) => {
        const active = idx === state.activeSetIdx ? "active" : "";
        return `<button type="button" class="set-pill ${active}" data-set-idx="${idx}">${localizeGroup(s.group)} (${s.count})</button>`;
      })
      .join("");

    const activeSet = getActiveSet();
    els.downloadSetZipLabel.textContent = `${t("downloadSetZip")} (${activeSet.count})`;

    renderMoodChips(activeSet);
    rebuildVisibleItems(activeSet);
    renderVirtualGrid(true);
    const firstIdx = getSetIndices(activeSet)[0] ?? 0;
    updateStageSprite(state.activeSpriteIdx, state.activeSpriteIdx > firstIdx, false);
    refreshAllScrollAffordances();
  }

  function renderMoodChips(activeSet) {
    const labels = activeSet.labels || {};
    const keys = Object.keys(labels);
    if (keys.length === 0) {
      els.emotionChips.innerHTML = "";
      refreshAllScrollAffordances();
      return;
    }
    const catMap = new Map();
    for (const k of keys) {
      const raw = labels[k];
      const cat = raw.includes("/") ? raw.split("/")[0] : "";
      if (cat && !catMap.has(cat)) {
        catMap.set(cat, translateMoodCategory(cat));
      }
    }
    if (catMap.size === 0) {
      els.emotionChips.innerHTML = "";
      refreshAllScrollAffordances();
      return;
    }
    const chips = [
      `<button type="button" class="emotion-chip ${state.activeMoodFilter === "ALL" ? "active" : ""}" data-mood="ALL">${t("allMoods")}</button>`,
    ];
    for (const [rawCat, translated] of catMap.entries()) {
      const active = state.activeMoodFilter === rawCat ? "active" : "";
      chips.push(
        `<button type="button" class="emotion-chip ${active}" data-mood="${rawCat.replace(/"/g, "&quot;")}">${translated}</button>`
      );
    }
    els.emotionChips.innerHTML = chips.join("");
    refreshAllScrollAffordances();
  }

  function rebuildVisibleItems(activeSet) {
    const q = state.labelFilter.trim().toLowerCase();
    const labels = activeSet.labels || {};
    const items = [];
    for (const i of getSetIndices(activeSet)) {
      const rawLabel = labels[String(i)] || "";
      if (state.activeMoodFilter !== "ALL") {
        if (!rawLabel.startsWith(state.activeMoodFilter + "/")) continue;
      }
      if (q) {
        const display = formatSpriteLabel(rawLabel).toLowerCase();
        const pad = padIndex(i);
        if (!pad.includes(q) && !String(i).includes(q) && !rawLabel.toLowerCase().includes(q) && !display.includes(q)) {
          continue;
        }
      }
      items.push({ index: i, rawLabel });
    }
    state.visibleItems = items;
    if (items.length > 0 && !items.some((x) => x.index === state.activeSpriteIdx)) {
      state.activeSpriteIdx = items[0].index;
    }
    updateSelectAllButton();
  }

  function updateStageSprite(spriteIndex, scrollThumb = false, animatePop = false) {
    const ch = getActiveChar();
    const set = getActiveSet();
    if (!ch || !set) return;
    state.activeSpriteIdx = spriteIndex;

    const rel = getSpriteRel(set.cfid, set.folder, spriteIndex);
    const activeTier = getActiveEffectiveTier();
    const url = getUrlForTier(activeTier, rel);
    const rawLabel = (set.labels && set.labels[String(spriteIndex)]) || "";
    const labelText = rawLabel ? formatSpriteLabel(rawLabel) : `${localizeGroup(set.group)} #${padIndex(spriteIndex)}`;

    els.activeSpriteIdx.textContent = `#${padIndex(spriteIndex)}`;
    if (els.splitterMiniBadge) {
      els.splitterMiniBadge.textContent = `#${padIndex(spriteIndex)}`;
    }
    els.activeSpriteLabel.textContent = labelText;
    els.activeSpriteLabel.title = rawLabel || labelText;
    syncActiveSpriteLike(rel);

    const cached = preloadCache.get(url);
    const alreadyShown = els.stageImg.src === url && els.stageImg.complete && els.stageImg.naturalWidth > 0;
    if ((!cached || !cached.complete) && !alreadyShown) {
      els.stageSpinner.classList.remove("hidden");
    }
    if (animatePop) {
      els.stageImg.classList.remove("stage-img-pop");
      void els.stageImg.offsetWidth;
      els.stageImg.classList.add("stage-img-pop");
    }
    els.stageImg.dataset.rel = rel;
    els.stageImg.dataset.tier = activeTier;
    els.stageImg.dataset.fbIdx = String(Math.max(0, AUTO_FALLBACK_TIERS.indexOf(activeTier)));
    els.stageImg.src = url;
    els.stageImg.alt = `${getCharName(ch)} ${labelText}`;

    const pos = state.visibleItems.findIndex((x) => x.index === spriteIndex);
    for (const offset of [-1, 1, 2, 3]) {
      const adj = state.visibleItems[pos + offset];
      if (adj) {
        const adjUrl = getSpriteUrl(set.cfid, set.folder, adj.index);
        if (!preloadCache.has(adjUrl)) {
          const im = new Image();
          im.crossOrigin = "anonymous";
          im.decoding = "async";
          im.src = adjUrl;
          preloadCache.set(adjUrl, im);
          if (preloadCache.size > 48) {
            const oldest = preloadCache.keys().next().value;
            preloadCache.delete(oldest);
          }
        }
      }
    }

    const prevActive = els.thumbGrid.querySelector(".thumb-cell.active");
    if (prevActive && Number(prevActive.dataset.idx) !== spriteIndex) {
      prevActive.classList.remove("active");
    }
    const nextActive = els.thumbGrid.querySelector(`.thumb-cell[data-idx="${spriteIndex}"]`);
    if (nextActive) nextActive.classList.add("active");

    const bKey = basketKey(ch.cid, set.cfid, set.folder, spriteIndex);
    const inBasket = state.basket.has(bKey);
    els.selectCurrentBtn.classList.toggle("selected", inBasket);
    els.selectCurrentBtn.querySelector("span").textContent = inBasket ? t("selectedSprite") : t("selectSprite");

    if (scrollThumb && pos >= 0) {
      const row = Math.floor(pos / vCols);
      const top = row * (vCellH + vGap);
      const bottom = top + vCellH;
      const vp = els.thumbViewport;
      if (top < vp.scrollTop) vp.scrollTop = top;
      else if (bottom > vp.scrollTop + vp.clientHeight - 16) vp.scrollTop = bottom - vp.clientHeight + 24;
      renderVirtualGrid(false);
    }
  }

  /* ==================== Virtual Grid Engine ==================== */
  function computeVirtualLayout(clientW = els.thumbViewport.clientWidth) {
    const w = Math.max(240, clientW - 14);
    const minCard = window.innerWidth <= 640 ? 74 : 90;
    vGap = 8;
    vCols = Math.max(3, Math.floor((w + vGap) / (minCard + vGap)));
    vCellW = (w - vGap * (vCols - 1)) / vCols;
    vCellH = Math.round(vCellW + 24);
  }

  function renderVirtualGrid(resetScroll = false) {
    const vp = els.thumbViewport;
    if (resetScroll) {
      vp.scrollTop = 0;
      lastGridSignature = "";
      lastSpacerHeight = -1;
    }

    // Batch all layout reads before any DOM style writes to avoid forced synchronous reflow
    const vpWidth = vp.clientWidth;
    const vpHeight = vp.clientHeight || 360;
    const scrollTop = vp.scrollTop;

    computeVirtualLayout(vpWidth);
    const items = state.visibleItems;
    const totalRows = Math.ceil(items.length / vCols);
    const totalHeight = Math.max(120, totalRows * (vCellH + vGap) - vGap);

    const rowStep = vCellH + vGap;
    const startRow = Math.max(0, Math.floor(scrollTop / rowStep) - 2);
    const endRow = Math.min(totalRows - 1, Math.ceil((scrollTop + vpHeight) / rowStep) + 3);
    lastRenderedBottomPx = (endRow + 1) * rowStep;
    lastScrollTop = scrollTop;
    hasMoreRowsBelow = endRow < totalRows - 1;

    const ch = getActiveChar();
    const set = getActiveSet();
    const activeTier = getActiveEffectiveTier();
    const datasetKey = `${ch.cid}|${set.cfid}|${set.folder}|${state.activeMoodFilter}|${state.labelFilter}|${state.lang}|${state.cdnMode}|${activeTier}`;
    const sig = `${datasetKey}|${vCols}|${startRow}|${endRow}`;

    if (lastSpacerHeight !== totalHeight) {
      els.thumbSpacer.style.height = `${totalHeight}px`;
      lastSpacerHeight = totalHeight;
    }
    if (sig === lastGridSignature) return;
    lastGridSignature = sig;

    if (resetScroll || datasetKey !== lastDatasetKey) {
      els.thumbGrid.innerHTML = "";
      lastDatasetKey = datasetKey;
    }

    const existing = new Map();
    for (const child of els.thumbGrid.children) {
      existing.set(Number(child.dataset.idx), child);
    }

    const needed = new Set();
    const frag = document.createDocumentFragment();
    for (let r = startRow; r <= endRow; r++) {
      for (let c = 0; c < vCols; c++) {
        const i = r * vCols + c;
        if (i >= items.length) break;
        const item = items[i];
        needed.add(item.index);

        const x = Math.round(c * (vCellW + vGap));
        const y = Math.round(r * rowStep);
        const isActive = item.index === state.activeSpriteIdx;
        const bKey = basketKey(ch.cid, set.cfid, set.folder, item.index);
        const checked = state.basket.has(bKey);

        const prev = existing.get(item.index);
        const layoutSig = `${vCellW}x${vCellH}@${x},${y}`;
        if (prev) {
          if (prev.classList.contains("active") !== isActive) {
            prev.classList.toggle("active", isActive);
          }
          if (prev._layoutSig !== layoutSig) {
            prev.style.width = `${vCellW}px`;
            prev.style.height = `${vCellH}px`;
            prev.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            prev._layoutSig = layoutSig;
          }
          if (prev._chkBtn) prev._chkBtn.classList.toggle("checked", checked);
          continue;
        }

        const cell = document.createElement("div");
        cell.className = "thumb-cell" + (isActive ? " active" : "");
        cell.dataset.idx = String(item.index);
        cell.style.width = `${vCellW}px`;
        cell.style.height = `${vCellH}px`;
        cell.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cell._layoutSig = layoutSig;

        const label = item.rawLabel ? formatSpriteLabel(item.rawLabel) : "";
        const itemRel = getSpriteRel(set.cfid, set.folder, item.index);
        cell.innerHTML = `
          <div class="thumb-img-wrap">
            <img src="${getUrlForTier(activeTier, itemRel)}" alt="#${padIndex(item.index)}" crossorigin="anonymous" loading="lazy" decoding="async" draggable="false" />
            <button type="button" class="thumb-check ${checked ? "checked" : ""}" data-check="${item.index}" aria-label="Select sprite">✓</button>
          </div>
          <div class="thumb-caption">
            <span>#${padIndex(item.index)}</span>
            ${label ? `<span class="thumb-caption-label" title="${label}">${label}</span>` : ""}
          </div>`;
        cell._chkBtn = cell.querySelector(".thumb-check");
        const imgWrap = cell.querySelector(".thumb-img-wrap");
        const imgEl = cell.querySelector("img");
        imgEl.dataset.rel = itemRel;
        imgEl.dataset.tier = activeTier;
        if (imgEl.complete && imgEl.naturalWidth > 0) {
          state.cdnChainDown = false;
          imgWrap.classList.add("loaded");
          if (imgEl.dataset.tier) markTierHealth(imgEl.dataset.tier, "ok");
        } else {
          imgEl.addEventListener("load", () => {
            state.cdnChainDown = false;
            imgWrap.classList.add("loaded");
            if (imgEl.dataset.tier) markTierHealth(imgEl.dataset.tier, "ok");
          }, { once: true });
        }
        imgEl.addEventListener("error", () => {
          const failedTier = imgEl.dataset.tier;
          if (state.cdnMode !== "auto") {
            if (failedTier) probeTierHealth(failedTier);
            imgWrap.classList.add("loaded");
            return;
          }
          const rel = imgEl.dataset.rel;
          probeAndAdvanceTier(failedTier);
          const startIdx = Math.max(0, AUTO_FALLBACK_TIERS.indexOf(failedTier));
          const step = imgEl.dataset.fbIdx !== undefined ? Number(imgEl.dataset.fbIdx) : startIdx;
          const nextIdx = step + 1;
          if (nextIdx >= 0 && nextIdx < AUTO_FALLBACK_TIERS.length && rel) {
            const nextTier = AUTO_FALLBACK_TIERS[nextIdx];
            imgEl.dataset.fbIdx = String(nextIdx);
            imgEl.dataset.tier = nextTier;
            imgEl.src = getUrlForTier(nextTier, rel);
          } else {
            state.cdnChainDown = true;
            imgWrap.classList.add("loaded");
          }
        });
        frag.appendChild(cell);
      }
    }

    for (const [idx, node] of existing.entries()) {
      if (!needed.has(idx)) node.remove();
    }
    if (frag.childNodes.length) {
      els.thumbGrid.appendChild(frag);
    }
  }

  /* ==================== Stage Zoom & Pan ==================== */
  function applyStageTransform() {
    els.stageImg.style.transform = `translate3d(${state.panX}px, ${state.panY}px, 0) scale(${state.zoom})`;
    els.zoomReadout.textContent = `${Math.round(state.zoom * 100)}%`;
  }

  function resetStageTransform() {
    state.zoom = 1;
    state.panX = 0;
    state.panY = 0;
    applyStageTransform();
  }

  /* ==================== Export, Canvas PNG & ZIP Packaging ==================== */
  function basketKey(cid, cfid, folder, idx) {
    return `${cid}|${cfid}|${folder}|${idx}`;
  }

  async function fetchBlob(url, timeoutMs = FETCH_TIMEOUT_MS) {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : 0;
    try {
      const resp = await fetch(url, { mode: "cors", signal: ctrl ? ctrl.signal : undefined });
      if (!resp.ok) {
        const err = new Error(`HTTP ${resp.status}`);
        err.status = resp.status;
        throw err;
      }
      return await resp.blob();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function createBatchPacer(totalItems, minGapMs = 22) {
    let nextDispatchAt = 0;
    return async function paceBatchFetch() {
      if (totalItems <= 120 || getActiveEffectiveTier() !== "r2_cdn") return;
      const now = Date.now();
      const wait = Math.max(0, nextDispatchAt - now);
      nextDispatchAt = Math.max(now, nextDispatchAt) + minGapMs;
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    };
  }

  async function fetchSpriteBlob(cfid, folder, idx) {
    const rel = getSpriteRel(cfid, folder, idx);
    const activeTier = getActiveEffectiveTier();
    if (state.cdnMode !== "auto") {
      return await fetchBlob(getUrlForTier(activeTier, rel));
    }

    const startIdx = Math.max(0, AUTO_FALLBACK_TIERS.indexOf(activeTier));
    let lastErr = null;
    for (let i = startIdx; i < AUTO_FALLBACK_TIERS.length; i++) {
      const tier = AUTO_FALLBACK_TIERS[i];
      try {
        const blob = await fetchBlob(getUrlForTier(tier, rel));
        state.cdnChainDown = false;
        return blob;
      } catch (err) {
        lastErr = err;
        // On 429 rate-limit burst, fall back cleanly for this file without condemning r2_cdn
        if (i === startIdx && (!err || err.status !== 429)) {
          await probeAndAdvanceTier(tier, true);
        }
      }
    }
    state.cdnChainDown = true;
    throw lastErr || new Error("Failed to fetch sprite from all CDN tiers");
  }

  async function blobToPngBlob(webpBlob) {
    const bitmapUrl = URL.createObjectURL(webpBlob);
    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = bitmapUrl;
      });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      return await new Promise((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Canvas toBlob failed"))), "image/png")
      );
    } finally {
      URL.revokeObjectURL(bitmapUrl);
    }
  }

  async function getSpriteExportBlob(cfid, folder, idx, format) {
    const rawBlob = await fetchSpriteBlob(cfid, folder, idx);
    if (format === "webp") return rawBlob;
    return await blobToPngBlob(rawBlob);
  }

  function isInAppWebView() {
    const ua = navigator.userAgent || "";
    if (/Twitter|MicroMessenger|WeChat|QQ\/|Weibo|FBAN|FBAV|Instagram|Line\/|TikTok|BytedanceWebview|\bwv\b/i.test(ua)) {
      return true;
    }
    if (/(iPhone|iPad|iPod).*AppleWebKit(?!.*Safari)/i.test(ua)) {
      return true;
    }
    return false;
  }

  function isTouchMobile() {
    return window.innerWidth <= 1024 || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
  }

  // The orange "in-app browser" notice is only meaningful inside WebViews,
  // exactly like the save helper sheet. Normal mobile/desktop browsers hide it.
  function syncMobileInAppTip() {
    const tip = els.mobileInappTip;
    if (!tip) return;
    tip.classList.toggle("hidden", !isInAppWebView());
  }

  async function copyTextSafely(text) {
    if (!text) return false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below for restricted mobile WebViews
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      ta.setSelectionRange(0, text.length);
    } catch {
      // Ignore if input type doesn't support selection range
    }
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("FileReader failed"));
      reader.readAsDataURL(blob);
    });
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  let activeSaveModalEntries = [];
  let activeZipContext = null;
  let inAppFallbackCheckTimer = null;

  function showSaveActionStatus(msg) {
    if (!els.saveActionStatus) return;
    els.saveActionStatus.textContent = msg;
    els.saveActionStatus.classList.remove("hidden");
  }

  function clearSaveActionStatus() {
    if (inAppFallbackCheckTimer) {
      clearTimeout(inAppFallbackCheckTimer);
      inAppFallbackCheckTimer = null;
    }
    if (els.saveActionStatus) {
      els.saveActionStatus.textContent = "";
      els.saveActionStatus.classList.add("hidden");
    }
    if (els.saveTryDownloadBtn) els.saveTryDownloadBtn.disabled = false;
    if (els.saveShareBtn) els.saveShareBtn.disabled = false;
  }

  function startInAppFallbackWatch(btn, blockedLabel, failMsg) {
    const span = btn ? btn.querySelector("span") : null;
    const onLeave = () => {
      if (document.visibilityState === "hidden" && inAppFallbackCheckTimer) {
        clearTimeout(inAppFallbackCheckTimer);
        inAppFallbackCheckTimer = null;
      }
    };
    document.addEventListener("visibilitychange", onLeave, { once: true });

    inAppFallbackCheckTimer = setTimeout(() => {
      inAppFallbackCheckTimer = null;
      document.removeEventListener("visibilitychange", onLeave);
      if (!els.saveSheetModal || els.saveSheetModal.classList.contains("hidden")) return;
      if (span) span.textContent = blockedLabel;
      if (btn) btn.disabled = false;
      if (els.saveTryDownloadBtn) els.saveTryDownloadBtn.disabled = false;
      if (els.saveShareBtn) els.saveShareBtn.disabled = false;
      showSaveActionStatus(failMsg);
      if (els.saveActionStatus && els.saveActionStatus.scrollIntoView) {
        els.saveActionStatus.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }, 900);
  }

  function closeSaveSheetModal() {
    clearSaveActionStatus();
    if (els.saveSheetModal) els.saveSheetModal.classList.add("hidden");
  }

  async function openSaveSheetModal(entryOrEntries, opts = {}) {
    if (!els.saveSheetModal) return;
    clearSaveActionStatus();
    const { isInApp = false, zipWarning = false, zipContext = null } = opts;
    const entries = Array.isArray(entryOrEntries)
      ? entryOrEntries.filter(Boolean)
      : entryOrEntries
      ? [entryOrEntries]
      : [];
    activeSaveModalEntries = entries;
    activeZipContext = zipWarning ? zipContext : null;

    if (zipWarning) {
      els.saveSheetEyebrow.textContent = activeZipContext ? activeZipContext.zipFilename : "IN-APP BROWSER NOTICE";
      if (els.saveSheetTitle) els.saveSheetTitle.textContent = t("zipModalTitle");
      els.saveInappText.textContent = t("zipInAppNotice");
      els.saveInappBanner.classList.remove("hidden");
      els.saveSheetStage.classList.add("hidden");
      if (els.saveSheetGallery) els.saveSheetGallery.classList.add("hidden");
      els.saveLongpressTip.classList.add("hidden");

      const trySpan = els.saveTryDownloadBtn ? els.saveTryDownloadBtn.querySelector("span") : null;
      if (trySpan) trySpan.textContent = t("tryZipDownloadBtn");
      if (els.saveTryDownloadBtn) els.saveTryDownloadBtn.classList.toggle("hidden", !activeZipContext);

      let canShareZip = false;
      try {
        if (activeZipContext && navigator.share && typeof File !== "undefined") {
          const testZip = new File([new Blob(["PK"], { type: "application/zip" })], "test.zip", { type: "application/zip" });
          canShareZip = !navigator.canShare || navigator.canShare({ files: [testZip] });
        }
      } catch {
        canShareZip = false;
      }
      const shareSpan = els.saveShareBtn ? els.saveShareBtn.querySelector("span") : null;
      if (shareSpan) shareSpan.textContent = t("tryZipShareBtn");
      if (els.saveShareBtn) els.saveShareBtn.classList.toggle("hidden", !canShareZip);

      els.saveSheetModal.classList.remove("hidden");
      return;
    }

    if (!entries.length) return;
    for (const item of entries) {
      if (!item.dataUrl) {
        item.dataUrl = await blobToDataUrl(item.blob);
      }
    }

    if (els.saveSheetTitle) els.saveSheetTitle.textContent = t("saveModalTitle");

    if (entries.length === 1) {
      const single = entries[0];
      els.saveSheetEyebrow.textContent = single.filename;
      els.saveSheetImg.src = single.mime === "image/webp" && single.httpsUrl ? single.httpsUrl : single.dataUrl;
      els.saveSheetImg.alt = single.filename;
      els.saveSheetStage.classList.remove("hidden");
      if (els.saveSheetGallery) {
        els.saveSheetGallery.classList.add("hidden");
        els.saveSheetGallery.innerHTML = "";
      }
    } else {
      els.saveSheetEyebrow.textContent = `${entries.length} IMAGES`;
      els.saveSheetStage.classList.add("hidden");
      if (els.saveSheetGallery) {
        els.saveSheetGallery.innerHTML = "";
        const frag = document.createDocumentFragment();
        for (const item of entries) {
          const card = document.createElement("div");
          card.className = "save-gallery-item";
          const img = document.createElement("img");
          img.className = "save-sheet-img";
          img.src = item.mime === "image/webp" && item.httpsUrl ? item.httpsUrl : item.dataUrl;
          img.alt = item.filename;
          const cap = document.createElement("span");
          cap.className = "save-gallery-name";
          cap.textContent = item.filename;
          card.appendChild(img);
          card.appendChild(cap);
          frag.appendChild(card);
        }
        els.saveSheetGallery.appendChild(frag);
        els.saveSheetGallery.classList.remove("hidden");
      }
    }

    // Always keep fallback button available in both single & multi-image modes when in-app
    const trySpan = els.saveTryDownloadBtn ? els.saveTryDownloadBtn.querySelector("span") : null;
    if (trySpan) {
      trySpan.textContent = isInApp ? t("saveDirectWebpBtn") : t("saveTryDownloadBtn");
    }
    if (els.saveTryDownloadBtn) {
      els.saveTryDownloadBtn.classList.toggle("hidden", !isInApp);
    }

    els.saveLongpressTip.classList.remove("hidden");
    els.saveInappText.textContent = t("saveInAppTip");
    els.saveInappBanner.classList.toggle("hidden", !isInApp);

    let canShareFiles = false;
    try {
      if (navigator.share && typeof File !== "undefined") {
        const testFiles = entries.map((item) => new File([item.blob], item.filename, { type: item.mime }));
        canShareFiles = !navigator.canShare || navigator.canShare({ files: testFiles });
      }
    } catch {
      canShareFiles = false;
    }
    const shareSpan = els.saveShareBtn ? els.saveShareBtn.querySelector("span") : null;
    if (shareSpan) shareSpan.textContent = t("saveShareBtn");
    els.saveShareBtn.classList.toggle("hidden", !canShareFiles);
    els.saveSheetModal.classList.remove("hidden");
  }

  function buildExportFilename(ch, set, idx, ext) {
    const creator = state.creatorById.get(set.cfid);
    const cname = sanitizeFilename(ch.names.en || `CharID_${ch.cid}`);
    const aname = sanitizeFilename(creator ? creator.name : set.cfid);
    const grp = sanitizeFilename(localizeGroup(set.group));
    const rawLabel = (set.labels && set.labels[String(idx)]) || "";
    const tag = rawLabel ? "_" + sanitizeFilename(rawLabel.split("/").pop()) : "";
    return `${cname}_${aname}_${grp}_${padIndex(idx)}${tag}.${ext}`;
  }

  function showCreditToast(titleText, ch, creator) {
    els.toastTitle.textContent = titleText;
    els.toastSub.textContent = creator
      ? `Sprites by ${creator.name} (${PLAT_LABELS[creator.platform] || creator.platform}) · via MoeTalk`
      : "Curated via ggg555ttt/MoeTalk";
    state.lastToastCredit = buildCreditSnippet(ch, creator);
    els.creditToast.classList.remove("hidden");
  }

  async function downloadCurrentSprite() {
    unlockAudio();
    const ch = getActiveChar();
    const set = getActiveSet();
    const idx = state.activeSpriteIdx;
    const ext = state.exportFormat;
    const mime = ext === "png" ? "image/png" : "image/webp";
    const creator = state.creatorById.get(set.cfid);
    const filename = buildExportFilename(ch, set, idx, ext);

    els.downloadSingleBtn.disabled = true;
    try {
      const blob = await getSpriteExportBlob(set.cfid, set.folder, idx, ext);
      const rel = getSpriteRel(set.cfid, set.folder, idx);
      const httpsUrl = getUrlForTier(getActiveEffectiveTier(), rel);
      const entry = { blob, filename, mime, rel, httpsUrl, dataUrl: null, ch, creator };

      if (isInAppWebView()) {
        // In-app WebViews (X/Twitter, WeChat, etc.) silently drop <a download="blob:...">
        await openSaveSheetModal(entry, { isInApp: true });
        return;
      }

      if (isTouchMobile()) {
        entry.dataUrl = await blobToDataUrl(blob);
      }
      triggerDownload(blob, filename);
      trackDownloadCount(1);
      celebrateDownload();
      showCreditToast(`Saved ${filename}`, ch, creator);
    } catch (err) {
      alert(`Download failed: ${err.message}`);
    } finally {
      els.downloadSingleBtn.disabled = false;
    }
  }

  async function copyCurrentPng() {
    const ch = getActiveChar();
    const set = getActiveSet();
    const idx = state.activeSpriteIdx;

    if (!navigator.clipboard || typeof ClipboardItem === "undefined") {
      alert(t("clipboardFail"));
      return;
    }
    els.copyPngBtn.disabled = true;
    try {
      let copiedFmt = "PNG";
      let written = false;
      if (state.exportFormat === "webp" && canCopyWebp()) {
        try {
          const webpBlob = await getSpriteExportBlob(set.cfid, set.folder, idx, "webp");
          await navigator.clipboard.write([new ClipboardItem({ "image/webp": webpBlob })]);
          copiedFmt = "WebP";
          written = true;
        } catch {
          written = false;
        }
      }
      if (!written) {
        const pngBlob = await getSpriteExportBlob(set.cfid, set.folder, idx, "png");
        await navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlob })]);
        copiedFmt = "PNG";
      }
      els.copyPngBtn.querySelector("span").textContent = t("copied");
      setTimeout(() => {
        updateExportButtonLabels();
      }, 1500);
      showCreditToast(`Copied #${padIndex(idx)} ${copiedFmt} to clipboard`, ch, state.creatorById.get(set.cfid));
    } catch {
      alert(t("clipboardFail"));
    } finally {
      els.copyPngBtn.disabled = false;
    }
  }

  async function buildZipBlob(items, progressCb) {
    if (!window.fflate || !items.length) return null;
    const format = state.exportFormat;
    const filesObj = {};
    const usedCreators = new Map();
    let done = 0;
    const concurrency = 4;
    const paceBatchFetch = createBatchPacer(items.length);
    let cursor = 0;

    async function worker() {
      while (cursor < items.length) {
        const item = items[cursor++];
        const ch = state.charByCid.get(item.cid);
        const set = item.set;
        const cr = state.creatorById.get(set.cfid);
        if (cr) usedCreators.set(cr.id, cr);
        await paceBatchFetch();
        const blob = await getSpriteExportBlob(set.cfid, set.folder, item.index, format);
        const buf = new Uint8Array(await blob.arrayBuffer());
        const folderName = sanitizeFilename(ch.names.en || `CharID_${ch.cid}`);
        const fname = buildExportFilename(ch, set, item.index, format);
        filesObj[`${folderName}/${fname}`] = buf;
        done++;
        if (progressCb) progressCb(done, items.length);
      }
    }

    await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));

    const creditsText = [
      "=== KIVOTOS EXPRESSION ARCHIVE · CREDITS & USAGE NOTICE ===",
      "",
      "Original Fan-Made Sprite Creators included in this pack:",
      ...Array.from(usedCreators.values()).map((c) => {
        const ls = getCreatorLinks(c).map((l) => `${PLAT_LABELS[l.platform] || l.platform}: ${l.url}`).join(" | ");
        return `- ${c.name}${c.formerName ? ` (${c.formerName})` : ""} -> ${ls}`;
      }),
      "",
      "Upstream Open-Source Project (Dataset & Metadata):",
      "- ggg555ttt/MoeTalk: https://github.com/ggg555ttt/MoeTalk",
      "- Derived from Raun0129/MolluTalk: https://github.com/Raun0129/MolluTalk",
      "",
      "Usage Terms:",
      "1. Fan-made expressions remain the work of the creators listed above.",
      "   Please credit them when sharing videos, memes, or edits!",
      "2. Strictly non-commercial. Do NOT resell or use for AI model training.",
      "3. Blue Archive characters & official IP belong to NEXON Games & Yostar.",
    ].join("\n");
    filesObj["CREDITS.txt"] = window.fflate.strToU8(creditsText);

    const zipped = window.fflate.zipSync(filesObj, { level: 0 });
    return new Blob([zipped], { type: "application/zip" });
  }

  async function packAndDownloadZip(items, zipFilename, progressCb, primaryCh, primaryCreator) {
    const zipBlob = await buildZipBlob(items, progressCb);
    if (!zipBlob) return;
    triggerDownload(zipBlob, zipFilename);
    trackDownloadCount(items.length);
    celebrateDownload();
    showCreditToast(`Exported ${zipFilename} (${items.length} files)`, primaryCh, primaryCreator);
  }

  async function downloadActiveSetZip() {
    unlockAudio();
    const ch = getActiveChar();
    const set = getActiveSet();
    const cr = state.creatorById.get(set.cfid);
    const items = [];
    for (const i of getSetIndices(set)) {
      items.push({ cid: ch.cid, set, index: i });
    }
    const zipName = `${sanitizeFilename(ch.names.en)}_${sanitizeFilename(cr ? cr.name : set.cfid)}_${sanitizeFilename(localizeGroup(set.group))}_${state.exportFormat.toUpperCase()}.zip`;
    if (isInAppWebView()) {
      openSaveSheetModal(null, {
        isInApp: true,
        zipWarning: true,
        zipContext: { items, zipFilename: zipName, primaryCh: ch, primaryCreator: cr, cachedBlob: null },
      });
      return;
    }
    els.downloadSetZipBtn.disabled = true;
    try {
      await packAndDownloadZip(
        items,
        zipName,
        (done, total) => {
          els.downloadSetZipLabel.textContent = `${done}/${total}`;
        },
        ch,
        cr
      );
    } catch (err) {
      alert(`ZIP export failed: ${err.message}`);
    } finally {
      els.downloadSetZipBtn.disabled = false;
      els.downloadSetZipLabel.textContent = `${t("downloadSetZip")} (${set.count})`;
    }
  }

  async function downloadBasketZip() {
    unlockAudio();
    const items = Array.from(state.basket.values());
    if (!items.length) return;
    const first = items[0];
    const ch = state.charByCid.get(first.cid);
    const cr = state.creatorById.get(first.set.cfid);
    const zipName = `Kivotos_Selected_${items.length}_${state.exportFormat.toUpperCase()}.zip`;
    if (isInAppWebView()) {
      openSaveSheetModal(null, {
        isInApp: true,
        zipWarning: true,
        zipContext: { items, zipFilename: zipName, primaryCh: ch, primaryCreator: cr, cachedBlob: null },
      });
      return;
    }
    els.basketZipBtn.disabled = true;
    if (els.basketDirectBtn) els.basketDirectBtn.disabled = true;
    try {
      await packAndDownloadZip(
        items,
        zipName,
        (done, total) => {
          els.basketZipLabel.textContent = `${done}/${total}`;
        },
        ch,
        cr
      );
    } catch (err) {
      alert(`ZIP export failed: ${err.message}`);
    } finally {
      els.basketZipBtn.disabled = false;
      if (els.basketDirectBtn) els.basketDirectBtn.disabled = false;
      updateExportButtonLabels();
    }
  }

  async function downloadBasketDirect() {
    unlockAudio();
    const items = Array.from(state.basket.values());
    if (!items.length) return;
    const format = state.exportFormat;
    const mime = format === "png" ? "image/png" : "image/webp";
    const first = items[0];
    const firstCh = state.charByCid.get(first.cid);
    const firstCr = state.creatorById.get(first.set.cfid);
    const inApp = isInAppWebView();

    els.basketDirectBtn.disabled = true;
    els.basketZipBtn.disabled = true;
    try {
      const prepared = [];
      let done = 0;
      const concurrency = 4;
      const paceBatchFetch = createBatchPacer(items.length);
      let cursor = 0;

      async function fetchWorker() {
        while (cursor < items.length) {
          const i = cursor++;
          const item = items[i];
          const ch = state.charByCid.get(item.cid);
          const set = item.set;
          await paceBatchFetch();
          const blob = await getSpriteExportBlob(set.cfid, set.folder, item.index, format);
          const rel = getSpriteRel(set.cfid, set.folder, item.index);
          const httpsUrl = getUrlForTier(getActiveEffectiveTier(), rel);
          const filename = buildExportFilename(ch, set, item.index, format);
          prepared[i] = { blob, filename, mime, rel, httpsUrl, dataUrl: null, ch, creator: state.creatorById.get(set.cfid) };
          done++;
          els.basketDirectLabel.textContent = `${done}/${items.length}`;
        }
      }

      await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, fetchWorker));

      if (inApp) {
        await openSaveSheetModal(prepared, { isInApp: true });
        return;
      }

      for (let i = 0; i < prepared.length; i++) {
        const entry = prepared[i];
        if (!entry) continue;
        triggerDownload(entry.blob, entry.filename);
        if (i < prepared.length - 1) {
          await new Promise((r) => setTimeout(r, 180));
        }
      }

      trackDownloadCount(prepared.length);
      celebrateDownload();
      showCreditToast(`Saved ${items.length} ${format.toUpperCase()} files`, firstCh, firstCr);
    } catch (err) {
      alert(`Batch download failed: ${err.message}`);
    } finally {
      els.basketDirectBtn.disabled = false;
      els.basketZipBtn.disabled = false;
      updateExportButtonLabels();
    }
  }

  /* ==================== Basket Selection Helpers ==================== */
  function toggleBasketItem(ch, set, idx) {
    const key = basketKey(ch.cid, set.cfid, set.folder, idx);
    if (state.basket.has(key)) state.basket.delete(key);
    else state.basket.set(key, { cid: ch.cid, set, index: idx });
    syncBasketUI();
  }

  function syncBasketUI() {
    const n = state.basket.size;
    els.basketCount.textContent = String(n);
    const wasHidden = els.basketDock.classList.contains("hidden");
    els.basketDock.classList.toggle("hidden", n === 0);
    if (n > 0 && wasHidden && !state.basketShownOnce) {
      state.basketShownOnce = true;
      els.basketDock.classList.remove("dock-flash");
      void els.basketDock.offsetWidth;
      els.basketDock.classList.add("dock-flash");
    } else if (n === 0) {
      els.basketDock.classList.remove("dock-flash");
    }

    const ch = getActiveChar();
    const set = getActiveSet();
    if (ch && set) {
      const activeKey = basketKey(ch.cid, set.cfid, set.folder, state.activeSpriteIdx);
      const inBasket = state.basket.has(activeKey);
      els.selectCurrentBtn.classList.toggle("selected", inBasket);
      els.selectCurrentBtn.querySelector("span").textContent = inBasket ? t("selectedSprite") : t("selectSprite");

      els.thumbGrid.querySelectorAll(".thumb-check").forEach((btn) => {
        const idx = Number(btn.dataset.check);
        btn.classList.toggle("checked", state.basket.has(basketKey(ch.cid, set.cfid, set.folder, idx)));
      });
    }
    updateSelectAllButton();
  }

  function updateSelectAllButton() {
    const ch = getActiveChar();
    const set = getActiveSet();
    if (!ch || !set || !state.visibleItems.length) return;
    const allChecked = state.visibleItems.every((it) =>
      state.basket.has(basketKey(ch.cid, set.cfid, set.folder, it.index))
    );
    els.selectVisibleBtn.textContent = allChecked ? t("deselectAllVisible") : t("selectAllVisible");
  }

  /* ==================== Credits & 3-Layer Disclaimer Modal ==================== */
  function renderModalContent() {
    const mtab = state.modalTab;
    const statLabels = {
      en: ["Sprites", "Students"],
      id: ["Gambar", "Murid"],
      zh: ["差分", "学生"],
      jp: ["差分", "生徒"],
      kr: ["표정", "학생"],
    }[mtab] || ["Sprites", "Students"];
    const creatorsTable = `
      <div class="modal-table-wrap">
        <table class="modal-table">
          <thead>
            <tr>
              <th>Creator</th>
              <th>Sprites</th>
              <th>Students</th>
              <th>Homepages</th>
            </tr>
          </thead>
          <tbody>
            ${state.catalog.creators
              .map((c) => {
                const linksHtml = getCreatorLinks(c)
                  .map(
                    (l) =>
                      `<a href="${l.url}" target="_blank" rel="noopener noreferrer"${l.platform === "x" ? ' aria-label="X"' : ""}>${platformLabelHtml(l.platform)} ↗</a>`
                  )
                  .join(" ");
                return `
              <tr>
                <td class="modal-td-creator">
                  <div class="modal-creator-cell">
                    <img class="modal-creator-avatar" src="${c.avatar || "assets/creators/moetalk.jpg"}" alt="" loading="lazy" decoding="async" draggable="false" />
                    <div>
                      <div><strong>${c.name}</strong>${c.hasNamedLabels ? " ✦" : ""}</div>
                      ${c.formerName ? `<div style="font-size:0.71rem;color:#6e85ac">${c.formerName}</div>` : ""}
                    </div>
                  </div>
                </td>
                <td class="modal-td-stat" data-label="${statLabels[0]}">${c.spriteCount.toLocaleString()}</td>
                <td class="modal-td-stat" data-label="${statLabels[1]}">${c.charCount}</td>
                <td class="modal-td-links">${linksHtml}</td>
              </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>`;

    const sections = {
      en: `
        <div class="modal-section">
          <h3>1. Community Creators' Rights &amp; Attribution</h3>
          <p>All 69,299 fan-made custom expression sprites belong to the 11 Chinese community creators listed below. This archive provides multi-language indexing and lossless WebP-to-PNG conversion solely to help global creators discover and credit their work.</p>
          <ul>
            <li><strong>Allowed:</strong> Non-commercial fan videos, YouTube/TikTok skits, MomoTalk stories, and community memes.</li>
            <li><strong>Prohibited:</strong> Commercial resale, paid asset packs, or training generative AI models without explicit permission from the original creators.</li>
            <li><strong>Creator Notice &amp; Removal:</strong> This archive is built purely out of appreciation to help share community creators' work. If hosting your sprites causes any inconvenience, concern, or copyright issue, we sincerely apologize — please contact me via X (Twitter) below and I will update credits or remove your work immediately.</li>
          </ul>
          <a class="maintainer-contact-card" href="https://x.com/cabal312512_" target="_blank" rel="noopener noreferrer">
            <img class="maintainer-avatar" src="assets/ui/maintainer.jpg" alt="@cabal312512_" draggable="false" />
            <div class="maintainer-meta">
              <div class="maintainer-title">
                <span class="maintainer-x-badge">𝕏</span>
                <strong>@cabal312512_</strong>
              </div>
              <div class="maintainer-sub">Contact via X (Twitter) · Credit edits &amp; removal</div>
            </div>
            <span class="maintainer-arrow">↗</span>
          </a>
        </div>
        <div class="modal-section">
          <h3>2. Upstream Open-Source Project &amp; Ongoing Collection</h3>
          <p>Sprite files and multilingual student metadata are sourced from <a href="https://github.com/ggg555ttt/MoeTalk" target="_blank" rel="noopener noreferrer"><strong>ggg555ttt/MoeTalk</strong></a> (<a href="https://gitlab.com/ggg555ttt/MoeTalk" target="_blank" rel="noopener noreferrer">GitLab</a> · <a href="https://space.bilibili.com/13973390" target="_blank" rel="noopener noreferrer">Bilibili</a> · <a href="https://tieba.baidu.com/home/main?id=tb.1.d2d4f09b.LxF8uVhDXtkxCW64CyB4PQ" target="_blank" rel="noopener noreferrer">Tieba</a>), derived from <a href="https://github.com/Raun0129/MolluTalk" target="_blank" rel="noopener noreferrer">Raun0129/MolluTalk</a>. We will continue collecting fan-made packs from additional artists &amp; sources over time.</p>
        </div>
        <div class="modal-section">
          <h3>3. Official IP Disclaimer</h3>
          <p><em>Blue Archive</em>, its original game assets, lore, character designs, names, school emblems, and trademarks are the exclusive intellectual property of <strong>NEXON Games</strong> and <strong>Yostar</strong> (and their regional affiliates). This archive claims no ownership over any official intellectual property.</p>
          <p>All expression sprites hosted here are unofficial fan-made derivatives crafted by community artists and indexed solely for non-profit fan appreciation. They are <strong>not official game assets and are not authorized, endorsed, or sponsored by NEXON Games or Yostar</strong>, with no affiliation whatsoever.</p>
          <p>Visitors should follow the official <em>Blue Archive</em> fan-creation guidelines when using derivative works. If official rights holders request the removal or modification of any content, please contact the maintainer via X (<strong>@cabal312512_</strong>) above and it will be removed immediately.</p>
        </div>`,
      zh: `
        <div class="modal-section">
          <h3>1. 同人二创作者署名与使用规范</h3>
          <p>本站展示的 69,299 张非官方拓展差分均归下方 11 位社区原作者所有。本站仅提供公益性的多语言索引、海外浏览镜像与格式转换，旨在把国内大佬们的优秀差分分享给全球创作者。</p>
          <ul>
            <li><strong>允许用途：</strong>非盈利同人视频、小剧场、MomoTalk 剧情二创等。</li>
            <li><strong>禁止用途：</strong>严禁用于任何商业售卖、付费素材包转卖或用于 AI 模型训练。</li>
            <li><strong>作者联系与移除：</strong>本站纯粹出于对各位作者作品的喜爱而自发整理分享，绝无冒犯或商业意图。若本站的收录给您带来任何困扰、不适或侵权方面的顾虑，在此致以最诚挚的歉意；恳请随时通过下方推特（X）联系我，看到后必将在第一时间无条件配合修改署名或彻底撤下相关内容。</li>
          </ul>
          <a class="maintainer-contact-card" href="https://x.com/cabal312512_" target="_blank" rel="noopener noreferrer">
            <img class="maintainer-avatar" src="assets/ui/maintainer.jpg" alt="@cabal312512_" draggable="false" />
            <div class="maintainer-meta">
              <div class="maintainer-title">
                <span class="maintainer-x-badge">𝕏</span>
                <strong>@cabal312512_</strong>
              </div>
              <div class="maintainer-sub">通过我的推特 (X) 联系 · 修改署名 / 下架移除</div>
            </div>
            <span class="maintainer-arrow">↗</span>
          </a>
        </div>
        <div class="modal-section">
          <h3>2. 上游开源项目致谢与持续收录</h3>
          <p>当前差分资源与多语言角色表提取自开源项目 <a href="https://github.com/ggg555ttt/MoeTalk" target="_blank" rel="noopener noreferrer"><strong>ggg555ttt/MoeTalk</strong></a>（<a href="https://gitlab.com/ggg555ttt/MoeTalk" target="_blank" rel="noopener noreferrer">GitLab</a> · <a href="https://space.bilibili.com/13973390" target="_blank" rel="noopener noreferrer">Bilibili</a> · <a href="https://tieba.baidu.com/home/main?id=tb.1.d2d4f09b.LxF8uVhDXtkxCW64CyB4PQ" target="_blank" rel="noopener noreferrer">贴吧</a>），衍生自 <a href="https://github.com/Raun0129/MolluTalk" target="_blank" rel="noopener noreferrer">Raun0129/MolluTalk</a>。本站之后也会持续收集其他渠道的同人差分并保持更新。前端代码采用 <strong>MIT License</strong> 开源。</p>
        </div>
        <div class="modal-section">
          <h3>3. 官方版权免责声明</h3>
          <p>《碧蓝档案 / 蔚蓝档案（Blue Archive）》游戏原作、世界观设定、角色形象、姓名、校徽、美术设计及商标等所有官方知识产权，均独家归属于 <strong>NEXON Games</strong> 与 <strong>Yostar（悠星）</strong>（含各地区关联运营方）所有；本站不主张任何官方知识产权。</p>
          <p>本站仅作为民间非营利同人交流索引站运营，所收录的拓展差分均为社区画师制作的非官方二次创作作品，<strong>并非游戏官方素材，亦未获得官方授权、背书或赞助</strong>，与 NEXON Games、Yostar 及任何官方机构均无任何隶属或合作关系。</p>
          <p>访客使用相关二次创作差分时，请自觉遵守官方二次创作指导方针。若官方版权方认为本站展示或索引的任何内容存在不妥或需要下架，请通过上方 X（Twitter：<strong>@cabal312512_</strong>）联系维护者，收到通知后将第一时间无条件删除并停止展示。</p>
        </div>`,
      jp: `
        <div class="modal-section">
          <h3>1. 制作者の権利とクレジット表記について</h3>
          <p>収録されている 69,299 点の非公式カスタム表情差分は、下記の 11 名のコミュニティ制作者に帰属します。本サイトは多言語検索およびブラウザ上での PNG 変換を提供する非営利アーカイブです。</p>
          <ul>
            <li><strong>許可事項：</strong>非営利の二次創作動画・ストーリー作成・ミーム制作等。</li>
            <li><strong>禁止事項：</strong>商用再販、有料素材集としての配布、AI 学習データセットへの無断利用を固く禁じます。</li>
            <li><strong>掲載修正・削除のご連絡：</strong>本サイトは制作者様への敬意と非営利ファン活動の一環として運営しており、権利侵害の意図は一切ございません。万が一、掲載によりご迷惑や不利益、著作権上の懸念をおかけしておりましたら心より深くお詫び申し上げます。大変お手数ですが下記の X (Twitter) よりご連絡いただければ、確認次第ただちに表記修正または掲載削除いたします。</li>
          </ul>
          <a class="maintainer-contact-card" href="https://x.com/cabal312512_" target="_blank" rel="noopener noreferrer">
            <img class="maintainer-avatar" src="assets/ui/maintainer.jpg" alt="@cabal312512_" draggable="false" />
            <div class="maintainer-meta">
              <div class="maintainer-title">
                <span class="maintainer-x-badge">𝕏</span>
                <strong>@cabal312512_</strong>
              </div>
              <div class="maintainer-sub">X (Twitter) で連絡する · 表記修正・掲載削除</div>
            </div>
            <span class="maintainer-arrow">↗</span>
          </a>
        </div>
        <div class="modal-section">
          <h3>2. 元オープンソースプロジェクト・今後の拡張</h3>
          <p>差分データおよび多言語生徒リストは <a href="https://github.com/ggg555ttt/MoeTalk" target="_blank" rel="noopener noreferrer"><strong>ggg555ttt/MoeTalk</strong></a>（派生元：<a href="https://github.com/Raun0129/MolluTalk" target="_blank" rel="noopener noreferrer">Raun0129/MolluTalk</a>）に由来します。今後も他の制作者や情報源からの非公式差分を順次追加予定です。</p>
        </div>
        <div class="modal-section">
          <h3>3. 公式 IP に関する免責事項</h3>
          <p>『ブルーアーカイブ（Blue Archive）』の原作ゲーム、世界観、キャラクターデザイン、名称、学園エンブレム、ロゴおよび商標などすべての公式知的財産権は、<strong>NEXON Games</strong> および <strong>Yostar</strong>（各地域の関連運営会社を含む）に独占的に帰属します。当サイトはこれらの権利を一切主張しません。</p>
          <p>当サイトは非営利のファンコミュニティ向けアーカイブであり、掲載している拡張表情差分はコミュニティ制作者による非公式の二次創作作品です。<strong>公式ゲーム素材ではなく、公式による許諾・推奨・協賛を受けたものではありません。</strong>公式運営・権利元とは一切関係ございません。</p>
          <p>ご利用の際は公式の二次創作ガイドラインを遵守してください。万が一公式権利者様より掲載内容の修正・削除要請がございましたら、上記の X（<strong>@cabal312512_</strong>）までご連絡いただければ、確認次第ただちに無条件で削除・公開停止いたします。</p>
        </div>`,
      kr: `
        <div class="modal-section">
          <h3>1. 원작자 출처 표기 및 이용 안내</h3>
          <p>본 아카이브에 수록된 69,299점의 비공식 확장 표정 차분은 아래 11명의 커뮤니티 제작자분들께 권리가 있습니다. 본 사이트는 다국어 검색과 브라우저 내 무손실 PNG 변환을 지원하는 비영리 팬 아카이브입니다.</p>
          <ul>
            <li><strong>허용 범위:</strong> 비영리 팬 영상, 스킷, 모모톡 스토리 창작 등 비상업적 팬 활동.</li>
            <li><strong>금지 사항:</strong> 상업적 판매, 유료 리소스 팩 재배포 및 생성형 AI 학습 데이터로의 무단 사용을 엄격히 금지합니다.</li>
            <li><strong>원작자 문의 및 삭제 안내:</strong> 본 사이트는 오직 제작자분들의 작품을 향한 애정과 존경에서 자발적으로 정리한 공간이며, 결코 권리를 침해하거나 상업적으로 이용할 의도가 없습니다. 만약 수록으로 인해 조금이라도 불편함이나 피해, 저작권 관련 우려를 끼쳤다면 진심으로 사과드립니다. 아래 X(트위터)로 편하게 연락해 주시면 확인 즉시 무조건 출처 수정 또는 즉시 삭제 조치하겠습니다.</li>
          </ul>
          <a class="maintainer-contact-card" href="https://x.com/cabal312512_" target="_blank" rel="noopener noreferrer">
            <img class="maintainer-avatar" src="assets/ui/maintainer.jpg" alt="@cabal312512_" draggable="false" />
            <div class="maintainer-meta">
              <div class="maintainer-title">
                <span class="maintainer-x-badge">𝕏</span>
                <strong>@cabal312512_</strong>
              </div>
              <div class="maintainer-sub">X(트위터)로 연락하기 · 출처 수정 및 삭제</div>
            </div>
            <span class="maintainer-arrow">↗</span>
          </a>
        </div>
        <div class="modal-section">
          <h3>2. 원본 오픈소스 프로젝트 및 지속 업데이트</h3>
          <p>표정 차분 데이터 및 다국어 학생 정보는 오픈소스 프로젝트 <a href="https://github.com/ggg555ttt/MoeTalk" target="_blank" rel="noopener noreferrer"><strong>ggg555ttt/MoeTalk</strong></a>(<a href="https://gitlab.com/ggg555ttt/MoeTalk" target="_blank" rel="noopener noreferrer">GitLab</a> · <a href="https://space.bilibili.com/13973390" target="_blank" rel="noopener noreferrer">Bilibili</a> · <a href="https://tieba.baidu.com/home/main?id=tb.1.d2d4f09b.LxF8uVhDXtkxCW64CyB4PQ" target="_blank" rel="noopener noreferrer">Tieba</a>)에서 정리되었으며, <a href="https://github.com/Raun0129/MolluTalk" target="_blank" rel="noopener noreferrer">Raun0129/MolluTalk</a>을 기반으로 합니다. 앞으로도 다른 제작자와 출처의 비공식 표정 차분을 꾸준히 추가해 나갈 예정입니다.</p>
        </div>
        <div class="modal-section">
          <h3>3. 공식 IP 면책 조항</h3>
          <p>『블루 아카이브(Blue Archive)』의 원작 게임, 세계관, 캐릭터 디자인, 이름, 학원 엠블럼, 로고 및 상표 등 모든 공식 지식재산권은 <strong>NEXON Games</strong> 및 <strong>Yostar</strong>(각 지역 운영 법인 포함)에 독점 귀속됩니다. 본 사이트는 공식 지식재산권에 대해 어떠한 권리도 주장하지 않습니다.</p>
          <p>본 사이트는 비영리 팬 커뮤니티 아카이브로, 수록된 확장 표정 차분은 커뮤니티 제작자들이 만든 비공식 2차 창작물입니다. <strong>공식 게임 리소스가 아니며 공식 운영사로부터 허가·인증·후원을 받은 바 없는</strong> 완전히 독립적인 팬 프로젝트입니다.</p>
          <p>2차 창작물 활용 시에는 공식 2차 창작 가이드라인을 준수해 주시기 바랍니다. 공식 권리자로부터 게시 중단이나 삭제 요청이 있을 경우 상단의 X(<strong>@cabal312512_</strong>)로 연락해 주시면 확인 즉시 지체 없이 삭제 조치하겠습니다.</p>
        </div>`,
      id: `
        <div class="modal-section">
          <h3>1. Hak Kreator Komunitas &amp; Pencantuman Kredit</h3>
          <p>Seluruh 69,299 gambar ekspresi kustom buatan penggemar ini merupakan hak cipta 11 kreator komunitas Tiongkok yang tercantum di bawah. Arsip non-profit ini menyediakan pencarian multibahasa dan konversi WebP ke PNG lossless semata-mata untuk membantu kreator global menemukan dan mencantumkan kredit karya mereka dengan benar.</p>
          <ul>
            <li><strong>Diperbolehkan:</strong> Video fan non-komersial, konten YouTube/TikTok, cerita MomoTalk, dan meme komunitas.</li>
            <li><strong>Dilarang:</strong> Penjualan ulang komersial, distribusi paket aset berbayar, atau pelatihan model AI generatif tanpa izin tertulis dari kreator aslinya.</li>
            <li><strong>Permintaan Koreksi &amp; Penghapusan:</strong> Arsip ini dibuat murni atas rasa hormat terhadap karya para kreator tanpa niat melanggar hak apa pun. Apabila penayangan karya Anda menimbulkan ketidaknyamanan atau kekhawatiran hak cipta, kami memohon maaf sebesar-besarnya — silakan hubungi saya melalui X (Twitter) di bawah dan kami akan segera memperbarui kredit atau menghapusnya tanpa syarat.</li>
          </ul>
          <a class="maintainer-contact-card" href="https://x.com/cabal312512_" target="_blank" rel="noopener noreferrer">
            <img class="maintainer-avatar" src="assets/ui/maintainer.jpg" alt="@cabal312512_" draggable="false" />
            <div class="maintainer-meta">
              <div class="maintainer-title">
                <span class="maintainer-x-badge">𝕏</span>
                <strong>@cabal312512_</strong>
              </div>
              <div class="maintainer-sub">Hubungi via X (Twitter) · Koreksi kredit &amp; penghapusan</div>
            </div>
            <span class="maintainer-arrow">↗</span>
          </a>
        </div>
        <div class="modal-section">
          <h3>2. Proyek Open-Source Sumber &amp; Koleksi Berkelanjutan</h3>
          <p>Berkas gambar dan metadata murid multibahasa dikurasi dari proyek open-source <a href="https://github.com/ggg555ttt/MoeTalk" target="_blank" rel="noopener noreferrer"><strong>ggg555ttt/MoeTalk</strong></a> (<a href="https://gitlab.com/ggg555ttt/MoeTalk" target="_blank" rel="noopener noreferrer">GitLab</a> · <a href="https://space.bilibili.com/13973390" target="_blank" rel="noopener noreferrer">Bilibili</a> · <a href="https://tieba.baidu.com/home/main?id=tb.1.d2d4f09b.LxF8uVhDXtkxCW64CyB4PQ" target="_blank" rel="noopener noreferrer">Tieba</a>), yang merupakan turunan dari <a href="https://github.com/Raun0129/MolluTalk" target="_blank" rel="noopener noreferrer">Raun0129/MolluTalk</a>. Ke depannya, arsip ini juga akan terus menghimpun paket ekspresi buatan penggemar dari kreator dan sumber komunitas lainnya.</p>
        </div>
        <div class="modal-section">
          <h3>3. Penafian Hak Kekayaan Intelektual Resmi</h3>
          <p>Seluruh hak kekayaan intelektual resmi atas game <em>Blue Archive</em>—termasuk dunia cerita, desain karakter, nama, lambang sekolah, aset seni, dan merek dagang—sepenuhnya milik eksklusif <strong>NEXON Games</strong> dan <strong>Yostar</strong> (beserta entitas operasional regional terkait). Situs ini tidak mengklaim hak kekayaan intelektual resmi apa pun.</p>
          <p>Situs ini dijalankan secara independen sebagai arsip komunitas penggemar non-profit. Seluruh ekspresi yang dimuat adalah karya turunan tidak resmi buatan kreator komunitas, <strong>bukan aset resmi game serta tidak berafiliasi, disetujui, atau disponsori oleh pihak resmi mana pun</strong>.</p>
          <p>Harap patuhi pedoman karya turunan (fan-work) resmi saat menggunakan gambar ini. Jika pemegang hak resmi menghendaki penghapusan konten apa pun, silakan hubungi pengelola melalui X (<strong>@cabal312512_</strong>) di atas dan konten terkait akan segera dihapus tanpa syarat.</p>
        </div>`,
    };

    els.modalBody.innerHTML = `
      ${sections[mtab] || sections.en}
      <div class="modal-section">
        <h3>11 Community Creators (${state.catalog.meta.totalSprites.toLocaleString()} Sprites)</h3>
        ${creatorsTable}
      </div>`;
  }

  /* ==================== Changelog & Cumulative Download Counter ==================== */
  const LOCAL_DOWNLOADS_KEY = "kea_local_downloads_v1";

  function syncSpotlightCollapseBtn() {
    const btn = els.toggleSpotlightBtn;
    if (!btn) return;
    const labelEl = btn.querySelector(".collapse-label");
    const labelText = state.spotlightCollapsed ? t("expandBtn") : t("collapseBtn");
    if (labelEl) labelEl.textContent = labelText;
    else btn.textContent = labelText;
    btn.classList.toggle("is-collapsed", state.spotlightCollapsed);
    btn.setAttribute("aria-expanded", String(!state.spotlightCollapsed));
    const section = btn.closest(".spotlight-section");
    if (section) section.classList.toggle("is-collapsed", state.spotlightCollapsed);
  }

  const CHANGELOG_ENTRIES = [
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
          "未识别访问地区或定位异常时的默认兜底语言调整为英语；12 月期间进站可体验冬季飘雪与互动彩蛋。",
        ],
        zh_tw: [
          { text: "新增朽神「美代」182 張與「陽葵」711 張全新二創差分，全庫總數更新至 69,299。", red: true },
          "未識別造訪地區或定位異常時的預設語言調整為英語；12 月期間進站可體驗冬季飄雪與互動彩蛋。",
        ],
        en: [
          { text: "Added 182 new Miyo and 711 new Himari fan-crafted sprites (+893), bringing the archive total to 69,299.", red: true },
          "Updated the fallback language to English when IP region is unavailable, and enabled December snow & interactive holiday effects.",
        ],
        jp: [
          { text: "ミヨ 182 枚・ヒマリ 711 枚の新規ファン制作差分（計 893 枚）を追加し、総数 69,299 枚に更新。", red: true },
          "IP 地域が判別できない場合のデフォルト言語を英語に変更し、12 月限定の降雪＆インタラクティブ演出を追加しました。",
        ],
        kr: [
          { text: "미요 182장·히마리 711장의 신규 2차 창작 차분(총 893장)을 추가하여 전체 69,299장으로 갱신.", red: true },
          "IP 지역을 판별할 수 없을 때의 기본 언어를 영어로 변경하고, 12월 한정 눈 내림·인터랙티브 효과를 추가했습니다.",
        ],
        id: [
          { text: "Menambahkan 182 gambar baru Miyo dan 711 gambar baru Himari (+893), menjadikan total arsip 69,299.", red: true },
          "Mengubah bahasa bawaan saat wilayah IP tidak terdeteksi menjadi bahasa Inggris, serta menambahkan efek salju interaktif khusus bulan Desember.",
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
  function normalizeChangelogItem(item) {
    if (typeof item === "string") return { text: item, red: false };
    if (item && typeof item.text === "string") return { text: item.text, red: Boolean(item.red) };
    return { text: "", red: false };
  }

  function pickNewestChangelogEntry(entries) {
    if (!Array.isArray(entries) || !entries.length) return null;
    return entries.reduce((newest, entry) => {
      if (!entry || typeof entry.date !== "string") return newest;
      if (!newest) return entry;
      return entry.date > newest.date ? entry : newest;
    }, null);
  }

  function changelogEntryHasNewSprites(entry) {
    if (!entry || !entry.items) return false;
    return Object.keys(entry.items).some((langKey) => {
      const items = entry.items[langKey];
      return Array.isArray(items) && items.some((item) => normalizeChangelogItem(item).red);
    });
  }

  function formatChangelogPillDate(isoDate) {
    const matched = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || ""));
    return matched ? matched[2] + "." + matched[3] : "";
  }

  function computeChangelogPillState(entries) {
    const latest = pickNewestChangelogEntry(entries);
    if (!latest) return { iso: "", label: "", hasNewSprites: false };
    return {
      iso: latest.date,
      label: formatChangelogPillDate(latest.date),
      hasNewSprites: changelogEntryHasNewSprites(latest),
    };
  }

  function applyChangelogPillState(state, button) {
    if (!button || !state) return false;
    const verEl = typeof button.querySelector === "function" ? button.querySelector(".hero-mini-ver") : null;
    if (verEl && state.label) verEl.textContent = state.label;
    if (button.classList && typeof button.classList.toggle === "function") {
      button.classList.toggle("has-new-sprites", Boolean(state.hasNewSprites));
    }
    return Boolean(state.hasNewSprites);
  }
  /* CHANGELOG_PURE_END */

  function applyChangelogPill() {
    const btn = els.openChangelogBtn;
    if (!btn) return;
    const state = computeChangelogPillState(CHANGELOG_ENTRIES);
    applyChangelogPillState(state, btn);
    if (state.iso) {
      btn.title = t("changelogBtn") + " · " + state.iso;
      btn.setAttribute("aria-label", t("changelogBtn") + " " + state.label);
    }
  }

  function formatCompactDownloadCount(n, lang) {
    const val = Math.max(0, Math.floor(Number(n) || 0));
    const trimZero = (v) => v.toFixed(1).replace(/\.0$/, "");
    if (lang === "zh_cn" || lang === "zh_tw" || lang === "jp" || lang === "kr") {
      const wanUnit = lang === "kr" ? "만" : "万";
      const yiUnit = lang === "kr" ? "억" : (lang === "jp" || lang === "zh_tw") ? "億" : "亿";
      if (val >= 1e8) return `${trimZero(val / 1e8)}${yiUnit}`;
      if (val >= 1e4) return `${trimZero(val / 1e4)}${wanUnit}`;
      return val.toLocaleString();
    }
    if (val >= 1e9) return `${trimZero(val / 1e9)}B`;
    if (val >= 1e6) return `${trimZero(val / 1e6)}M`;
    if (val >= 1e3) return `${trimZero(val / 1e3)}K`;
    return val.toLocaleString();
  }

  function updateChangelogStatsUI() {
    const val = Math.max(0, Number(state.totalDownloads) || 0);
    const compact = formatCompactDownloadCount(val, state.lang || "en");
    const exactStr = val.toLocaleString();
    if (els.heroDownloadCount) {
      els.heroDownloadCount.textContent = compact;
    }
    if (els.heroDownloadsPill) {
      els.heroDownloadsPill.title = `${t("changelogTotalDownloads")}: ${exactStr}`;
    }
    if (els.downloadsExactNum) {
      els.downloadsExactNum.textContent = exactStr;
    }
  }

  function positionDownloadsPopover() {
    const pop = els.downloadsPopover;
    const anchor = els.heroDownloadsPill;
    if (!pop || !anchor || pop.classList.contains("hidden")) return;

    const vw = window.innerWidth || document.documentElement.clientWidth || 360;
    const vh = window.innerHeight || document.documentElement.clientHeight || 640;
    const rect = anchor.getBoundingClientRect();

    // Hide cleanly if the anchor pill scrolled completely out of the viewport
    if (rect.bottom < -12 || rect.top > vh + 12) {
      closeDownloadsPopover();
      return;
    }

    const popW = pop.offsetWidth || Math.min(206, vw - 20);
    const popH = pop.offsetHeight || 116;
    const anchorCenter = rect.left + rect.width / 2;

    let left = anchorCenter - popW / 2;
    left = Math.max(10, Math.min(vw - popW - 10, left));

    let isAbove = false;
    let top = rect.bottom + 9;
    if (top + popH > vh - 12 && rect.top - popH - 9 > 12) {
      top = rect.top - popH - 9;
      isAbove = true;
    }

    const caretX = Math.max(18, Math.min(popW - 18, anchorCenter - left));
    pop.classList.toggle("is-above", isAbove);
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.setProperty("--caret-x", `${Math.round(caretX)}px`);
  }

  function openDownloadsPopover() {
    if (!els.downloadsPopover) return;
    updateChangelogStatsUI();
    els.downloadsPopover.classList.remove("hidden");
    if (els.heroDownloadsPill) els.heroDownloadsPill.setAttribute("aria-expanded", "true");
    positionDownloadsPopover();
    fetchDownloadCount();
  }

  function closeDownloadsPopover() {
    if (!els.downloadsPopover) return;
    els.downloadsPopover.classList.add("hidden");
    if (els.heroDownloadsPill) els.heroDownloadsPill.setAttribute("aria-expanded", "false");
  }

  function toggleDownloadsPopover() {
    if (!els.downloadsPopover) return;
    if (els.downloadsPopover.classList.contains("hidden")) {
      openDownloadsPopover();
    } else {
      closeDownloadsPopover();
    }
  }

  /* ==================== Anchored System Telemetry Popover & Status Probe ==================== */
  function positionNetStatusPopover() {
    const pop = els.netStatusPopover;
    const anchor = els.netStatusBtn;
    if (!pop || !anchor || pop.classList.contains("hidden")) return;

    const vw = window.innerWidth || document.documentElement.clientWidth || 360;
    const vh = window.innerHeight || document.documentElement.clientHeight || 640;
    const rect = anchor.getBoundingClientRect();

    if (rect.bottom < -12 || rect.top > vh + 12) {
      closeNetStatusPopover();
      return;
    }

    const popW = pop.offsetWidth || Math.min(290, vw - 20);
    const popH = pop.offsetHeight || 260;
    const anchorCenter = rect.left + rect.width / 2;

    let left = anchorCenter - popW / 2;
    left = Math.max(10, Math.min(vw - popW - 10, left));

    let isAbove = false;
    let top = rect.bottom + 9;
    if (top + popH > vh - 12 && rect.top - popH - 9 > 12) {
      top = rect.top - popH - 9;
      isAbove = true;
    }

    const caretX = Math.max(18, Math.min(popW - 18, anchorCenter - left));
    pop.classList.toggle("is-above", isAbove);
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.setProperty("--caret-x", `${Math.round(caretX)}px`);
  }

  /* ---- 4-light system telemetry: every light is real, sharing one cached probe ---- */
  const TELEMETRY_TTL_MS = 60000;
  // Green must really mean fast edge RTT; several hundred ms is a warning.
  const TELEMETRY_RTT_OK_MS = 250;
  const TELEMETRY_RTT_WARN_MS = 800;

  /* TELEMETRY_PURE_START */
  function computeTelemetryLights(snapshot, client, thresholds) {
    const rttOk = (thresholds && thresholds.rttOk) || 800;
    const rttWarn = (thresholds && thresholds.rttWarn) || 2500;
    const online = !client || client.online !== false;
    const tierStatus = (client && client.tierStatus) || "unknown";
    const fallbackActive = Boolean(client && client.fallbackActive);
    const allTiersDown = Boolean(client && client.allTiersDown);
    const cdnChainDown = Boolean(client && client.cdnChainDown);
    const result = {
      fnc: { status: "standby", badge: "..." },
      db: { status: "standby", badge: "..." },
      cdn: { status: "standby", badge: "..." },
      net: { status: "standby", badge: "..." },
    };

    if (snapshot) {
      const status = Number(snapshot.status) || 0;
      if (snapshot.error) {
        result.fnc = { status: "error", badge: "DOWN" };
        result.db = { status: "error", badge: "DOWN" };
      } else if (status === 200 && snapshot.ok) {
        result.fnc = { status: "ok", badge: "OK" };
        result.db = snapshot.persisted && snapshot.source === "d1"
          ? { status: "ok", badge: "D1" }
          : { status: "error", badge: "NO-D1" };
      } else if (status === 429) {
        result.fnc = { status: "warn", badge: "429" };
        result.db = { status: "warn", badge: "STANDBY" };
      } else {
        result.fnc = { status: !status || status >= 500 ? "error" : "warn", badge: status ? "HTTP " + status : "ERR" };
        result.db = { status: !status || status >= 500 ? "error" : "warn", badge: "ERR" };
      }
    }

    if (!online || cdnChainDown || allTiersDown) {
      result.cdn = { status: "error", badge: "DOWN" };
    } else if (tierStatus === "ok") {
      result.cdn = fallbackActive
        ? { status: "warn", badge: "FALLBACK" }
        : { status: "ok", badge: "OK" };
    } else if (tierStatus === "down") {
      result.cdn = { status: "error", badge: "DOWN" };
    }

    if (!online) {
      result.net = { status: "error", badge: "OFFLINE" };
    } else if (snapshot && !snapshot.error) {
      const rtt = Math.max(0, Math.round(Number(snapshot.rtt) || 0));
      if (rtt <= rttOk) result.net = { status: "ok", badge: rtt + "ms" };
      else if (rtt <= rttWarn) result.net = { status: "warn", badge: "SLOW" };
      else result.net = { status: "error", badge: "SLOW" };
    } else if (snapshot) {
      result.net = { status: "error", badge: "DOWN" };
    }
    return result;
  }
  /* TELEMETRY_PURE_END */

  function applyTelemetryLights(lights) {
    ["fnc", "db", "cdn", "net"].forEach((key) => {
      const light = (lights && lights[key]) || { status: "standby", badge: "..." };
      const cell = document.getElementById("hud-cell-" + key);
      const badge = document.getElementById("telem-badge-" + key);
      if (cell) {
        cell.classList.remove("is-ok", "is-standby", "is-warn", "is-error");
        cell.classList.add("is-" + light.status);
      }
      if (badge) {
        badge.classList.remove("is-ok", "is-standby", "is-warn", "is-error");
        badge.classList.add("is-" + light.status);
        if (badge.textContent !== light.badge) badge.textContent = light.badge;
      }
    });
  }

  function collectTelemetryClientSignals() {
    const effectiveTier = getActiveEffectiveTier();
    const tierStates = AUTO_FALLBACK_TIERS.map((tier) => getTierHealth(tier));
    return {
      online: typeof navigator === "undefined" ? true : navigator.onLine !== false,
      tierStatus: getTierHealth(effectiveTier),
      fallbackActive: state.cdnMode === "auto" ? state.autoTierIdx > 0 : true,
      allTiersDown: tierStates.every((status) => status === "down"),
      cdnChainDown: Boolean(state.cdnChainDown),
    };
  }

  function renderTelemetryLights() {
    applyTelemetryLights(
      computeTelemetryLights(
        state.telemetrySnapshot || null,
        collectTelemetryClientSignals(),
        { rttOk: TELEMETRY_RTT_OK_MS, rttWarn: TELEMETRY_RTT_WARN_MS }
      )
    );
  }

  function updateTelemetryPingBadge(snapshot) {
    const badge = els.telemetryPingBadge;
    if (!badge) return;
    badge.classList.remove("is-warn", "is-error");
    if (!snapshot) {
      badge.textContent = "-- ms";
      return;
    }
    if (snapshot.error) {
      badge.textContent = "OFFLINE";
      badge.classList.add("is-error");
    } else if (snapshot.status === 429) {
      badge.textContent = "429";
      badge.classList.add("is-warn");
    } else if (snapshot.status !== 200 || !snapshot.ok) {
      badge.textContent = snapshot.status ? "ERR " + snapshot.status : "ERR";
      badge.classList.add("is-warn");
    } else {
      badge.textContent = snapshot.rtt + " ms";
    }
  }

  async function refreshDownloadsAndTelemetry(force) {
    const cached = state.telemetrySnapshot;
    if (!force && cached && Date.now() - cached.at < TELEMETRY_TTL_MS) {
      updateTelemetryPingBadge(cached);
      renderTelemetryLights();
      return;
    }
    const nowMs = () =>
      typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    const startedAt = nowMs();
    const outcome = { ok: false, status: 0, persisted: false, source: "", rtt: 0, error: "" };
    try {
      const resp = await fetch(apiUrl("/api/downloads"), {
        cache: force ? "no-store" : "default",
        headers: { Accept: "application/json" },
      });
      outcome.status = resp.status;
      outcome.ok = Boolean(resp.ok);
      outcome.rtt = Math.round(nowMs() - startedAt);
      if (resp.ok) {
        try {
          const data = await resp.json();
          outcome.persisted = Boolean(data && data.persisted);
          outcome.source = (data && data.source) || "";
          if (data && data.persisted && typeof data.total === "number") {
            state.totalDownloads = Math.max(state.totalDownloads, data.total);
            state.downloadsSource = data.source || "d1";
            state.downloadsPersisted = true;
          } else if (data && data.source) {
            state.downloadsSource = data.source;
          }
        } catch {
          outcome.error = "bad-json";
          outcome.ok = false;
        }
      }
    } catch {
      outcome.error = "network";
      outcome.rtt = Math.round(nowMs() - startedAt);
    }
    state.telemetrySnapshot = {
      at: Date.now(),
      ok: outcome.ok,
      status: Number(outcome.status) || 0,
      persisted: Boolean(outcome.persisted),
      source: outcome.source || "",
      rtt: Math.max(0, Math.round(Number(outcome.rtt) || 0)),
      error: outcome.error || "",
    };
    if (!state.telemetrySnapshot.persisted) {
      let localFallback = 0;
      try {
        localFallback = Math.max(0, parseInt(localStorage.getItem(LOCAL_DOWNLOADS_KEY) || "0", 10) || 0);
      } catch {
        localFallback = 0;
      }
      state.totalDownloads = Math.max(state.totalDownloads, localFallback);
      state.downloadsPersisted = false;
    }
    updateChangelogStatsUI();
    updateTelemetryPingBadge(state.telemetrySnapshot);
    renderTelemetryLights();
  }

  function probeTelemetryStatus(force) {
    return refreshDownloadsAndTelemetry(force === true);
  }

  function fetchDownloadCount() {
    return refreshDownloadsAndTelemetry(false);
  }

  function openNetStatusPopover() {
    if (!els.netStatusPopover) return;
    els.netStatusPopover.classList.remove("hidden");
    if (els.netStatusBtn) els.netStatusBtn.setAttribute("aria-expanded", "true");
    positionNetStatusPopover();
    probeTelemetryStatus(false);
  }

  function closeNetStatusPopover() {
    if (!els.netStatusPopover) return;
    els.netStatusPopover.classList.add("hidden");
    if (els.netStatusBtn) els.netStatusBtn.setAttribute("aria-expanded", "false");
  }

  function toggleNetStatusPopover() {
    if (!els.netStatusPopover) return;
    if (els.netStatusPopover.classList.contains("hidden")) {
      openNetStatusPopover();
    } else {
      closeNetStatusPopover();
    }
  }

  /* ==================== Per-Sprite Heart Likes (Session-Once + Rate-Guarded) ==================== */
  function getCurrentSpriteRel() {
    const set = getActiveSet();
    if (!set) return "";
    return getSpriteRel(set.cfid, set.folder, state.activeSpriteIdx);
  }

  function updateActiveSpriteLikeUI(rel = getCurrentSpriteRel()) {
    if (!els.spriteLikeBtn || !els.spriteLikeCount) return;
    const likes = Math.max(0, Number(state.spriteLikesCache.get(rel)) || 0);
    const liked = Boolean(rel && state.likedSpritesThisLoad.has(rel));
    els.spriteLikeBtn.classList.toggle("is-liked", liked);
    els.spriteLikeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
    els.spriteLikeCount.textContent = formatCompactDownloadCount(likes, state.lang || "en");
    els.spriteLikeBtn.title = `${t("likeTooltipPrefix")}: ${likes.toLocaleString()}`;
  }

  function syncActiveSpriteLike(rel) {
    updateActiveSpriteLikeUI(rel);
    if (!rel) return;
    if (state.likeFetchTimer) clearTimeout(state.likeFetchTimer);
    if (state.spriteLikesCache.has(rel)) return;
    // When autoplay is actively cycling sprites, skip network fetches
    if (state.autoPlayTimer) return;
    state.likeFetchTimer = setTimeout(() => {
      state.likeFetchTimer = 0;
      fetchSpriteLikes(rel);
    }, 500);
  }

  async function fetchSpriteLikes(rel) {
    if (!rel) return;
    try {
      const resp = await fetch(apiUrl(`/api/likes?path=${encodeURIComponent(rel)}`));
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && typeof data.likes === "number") {
        const cur = Number(state.spriteLikesCache.get(rel)) || 0;
        state.spriteLikesCache.set(rel, Math.max(cur, data.likes));
        if (rel === getCurrentSpriteRel()) {
          updateActiveSpriteLikeUI(rel);
        }
      }
    } catch {
      // Offline / dev fallback
    }
  }

  function spawnLikeBurstParticles(anchorEl) {
    if (!anchorEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    anchorEl.classList.remove("is-popping");
    void anchorEl.offsetWidth;
    anchorEl.classList.add("is-popping");
    if (state.likeBurstTimer) clearTimeout(state.likeBurstTimer);
    state.likeBurstTimer = setTimeout(() => {
      anchorEl.classList.remove("is-popping");
    }, 540);

    const colors = ["#fb7185", "#f43f5e", "#fda4af", "#fbbf24", "#38bdf8", "#f472b6"];
    const vectors = [
      [-16, -20],
      [-5, -26],
      [9, -24],
      [18, -14],
      [-18, -6],
      [14, 12],
    ];
    vectors.forEach(([dx, dy], i) => {
      const dot = document.createElement("span");
      dot.className = "like-spark";
      dot.style.setProperty("--sx", `${dx}px`);
      dot.style.setProperty("--sy", `${dy}px`);
      dot.style.setProperty("--spark-color", colors[i % colors.length]);
      anchorEl.appendChild(dot);
      setTimeout(() => dot.remove(), 620);
    });
  }

  function handleSpriteLikeClick() {
    const rel = getCurrentSpriteRel();
    if (!rel || !els.spriteLikeBtn) return;

    // Allowed once per sprite per page load; refreshing resets in-memory Set
    if (state.likedSpritesThisLoad.has(rel)) {
      spawnLikeBurstParticles(els.spriteLikeBtn);
      return;
    }

    // Client burst guard: max 15 likes within 15s to prevent rapid hammering
    const now = Date.now();
    state.likeClickTimestamps = state.likeClickTimestamps.filter((ts) => now - ts < 15000);
    if (state.likeClickTimestamps.length >= 15) {
      spawnLikeBurstParticles(els.spriteLikeBtn);
      return;
    }
    state.likeClickTimestamps.push(now);

    state.likedSpritesThisLoad.add(rel);
    const nextLikes = (Number(state.spriteLikesCache.get(rel)) || 0) + 1;
    state.spriteLikesCache.set(rel, nextLikes);
    updateActiveSpriteLikeUI(rel);
    spawnLikeBurstParticles(els.spriteLikeBtn);

    fetch(apiUrl("/api/likes"), {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({ path: rel }),
      keepalive: true,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.persisted && typeof data.likes === "number") {
          const base = Number(state.spriteLikesCache.get(rel)) || 0;
          state.spriteLikesCache.set(rel, Math.max(base, data.likes));
          if (rel === getCurrentSpriteRel()) {
            updateActiveSpriteLikeUI(rel);
          }
        }
      })
      .catch(() => {});
  }

  function renderChangelogModal() {
    updateChangelogStatsUI();
    if (!els.changelogList) return;
    const lang = state.lang || "en";
    const latestIso = (pickNewestChangelogEntry(CHANGELOG_ENTRIES) || {}).date || "";
    els.changelogList.innerHTML = CHANGELOG_ENTRIES.map((entry) => {
      const title = entry.title[lang] || entry.title.en;
      const items = entry.items[lang] || entry.items.en;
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

  function openChangelogModal() {
    if (!els.changelogModal) return;
    renderChangelogModal();
    els.changelogModal.classList.remove("hidden");
    fetchDownloadCount();
  }

  function closeChangelogModal() {
    if (!els.changelogModal) return;
    els.changelogModal.classList.add("hidden");
  }

  function trackDownloadCount(delta = 1) {
    const count = Math.max(1, Math.round(Number(delta) || 1));
    state.totalDownloads = (Number(state.totalDownloads) || 0) + count;
    try {
      const prev = Math.max(0, parseInt(localStorage.getItem(LOCAL_DOWNLOADS_KEY) || "0", 10) || 0);
      localStorage.setItem(LOCAL_DOWNLOADS_KEY, String(prev + count));
    } catch {}
    updateChangelogStatsUI();

    fetch(apiUrl("/api/downloads"), {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({ delta: count }),
      keepalive: true,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.persisted && typeof data.total === "number") {
          state.totalDownloads = Math.max(state.totalDownloads, data.total);
          state.downloadsSource = data.source || "d1";
          state.downloadsPersisted = true;
          updateChangelogStatsUI();
        }
      })
      .catch(() => {});
  }

  /* ==================== Passive Page Scroll Activity Guard ==================== */
  const scrollIdleCallbacks = [];
  let pageScrollIdleTimer = 0;
  let pageScrollWatcherBound = false;

  function initPageScrollGuard() {
    if (pageScrollWatcherBound) return;
    pageScrollWatcherBound = true;
    window.addEventListener(
      "scroll",
      () => {
        state.isPageScrolling = true;
        if (pageScrollIdleTimer) clearTimeout(pageScrollIdleTimer);
        pageScrollIdleTimer = setTimeout(() => {
          pageScrollIdleTimer = 0;
          state.isPageScrolling = false;
          for (let i = 0; i < scrollIdleCallbacks.length; i++) {
            scrollIdleCallbacks[i]();
          }
        }, 140);
      },
      { passive: true }
    );
  }

  /* ==================== Creative Sky Halos & Geometric Particle Canvas ==================== */
  function initParticles() {
    const canvas = $("bg-particles");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canvas || reducedMotionMq.matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0;
    let h = 0;
    const motes = [];
    const halos = [];
    const count = 24;
    const haloCount = 5;
    let lastDraw = 0;
    const frameInterval = 42; // Smooth ~24fps cap reduces background canvas work without visible stutter
    let particleRaf = 0;
    let resizeRaf = 0;

    function resize() {
      const prevW = w;
      if (window.innerWidth <= 1024) {
        if (canvas.width) canvas.width = 0;
        if (canvas.height) canvas.height = 0;
        w = 0;
        h = 0;
        return;
      }
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (w === nextW && h === nextH) return;
      w = canvas.width = nextW;
      h = canvas.height = nextH;
      if (prevW === 0 && motes.length && halos.length) {
        for (let i = 0; i < motes.length; i++) {
          motes[i].x = Math.random() * w;
          motes[i].y = Math.random() * h;
        }
        for (let i = 0; i < halos.length; i++) {
          halos[i].x = (i + 0.5) * (w / haloCount) + (Math.random() - 0.5) * 80;
          halos[i].y = h * (0.2 + Math.random() * 0.6);
        }
      }
    }
    resize();
    window.addEventListener(
      "resize",
      () => {
        if (!resizeRaf) {
          resizeRaf = requestAnimationFrame(() => {
            resizeRaf = 0;
            resize();
            syncParticleLoop();
          });
        }
      },
      { passive: true }
    );

    for (let i = 0; i < count; i++) {
      const alpha = 0.14 + Math.random() * 0.28;
      motes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 2 + Math.random() * 4.5,
        vy: -0.16 - Math.random() * 0.3,
        vx: (Math.random() - 0.5) * 0.2,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.012,
        fillStyle: `rgba(0, 174, 239, ${alpha.toFixed(3)})`,
        diamond: i % 2 === 0,
      });
    }

    for (let i = 0; i < haloCount; i++) {
      const alpha = 0.07 + Math.random() * 0.06;
      halos.push({
        x: (i + 0.5) * (w / haloCount) + (Math.random() - 0.5) * 80,
        y: h * (0.2 + Math.random() * 0.6),
        rx: 42 + Math.random() * 48,
        ry: 14 + Math.random() * 14,
        tilt: -0.25 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.008,
        driftX: (Math.random() - 0.5) * 0.12,
        outerStyle: `rgba(0, 174, 239, ${alpha.toFixed(3)})`,
        innerStyle: `rgba(18, 138, 250, ${(alpha * 0.75).toFixed(3)})`,
      });
    }

    function shouldRunParticles() {
      return !document.hidden && !reducedMotionMq.matches && window.innerWidth > 1024 && !state.isPageScrolling;
    }

    function frame(ts) {
      particleRaf = 0;
      if (!shouldRunParticles()) return;

      const elapsed = lastDraw ? ts - lastDraw : frameInterval;
      if (elapsed < frameInterval || state.isDraggingStage) {
        particleRaf = requestAnimationFrame(frame);
        return;
      }

      const modalOpen =
        (els.creditsModal && !els.creditsModal.classList.contains("hidden")) ||
        (els.cdnModal && !els.cdnModal.classList.contains("hidden")) ||
        (els.changelogModal && !els.changelogModal.classList.contains("hidden")) ||
        (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) ||
        (els.saveSheetModal && !els.saveSheetModal.classList.contains("hidden"));
      if (!modalOpen) {
        const dtScale = Math.min(2.5, elapsed / 16.67);
        lastDraw = ts;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Translucent floating BA Halo rings
        for (const hl of halos) {
          hl.phase += hl.speed * dtScale;
          hl.x += hl.driftX * dtScale;
          if (hl.x < -120) hl.x = w + 120;
          if (hl.x > w + 120) hl.x = -120;
          const dy = Math.sin(hl.phase) * 10;
          const angle = hl.tilt + Math.sin(hl.phase * 0.6) * 0.06;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);

          ctx.setTransform(cos, sin, -sin, cos, hl.x, hl.y + dy);
          ctx.strokeStyle = hl.outerStyle;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(0, 0, hl.rx, hl.ry, 0, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = hl.innerStyle;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.ellipse(0, 0, hl.rx * 0.64, hl.ry * 0.6, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Shimmering crystal diamonds & orbs
        for (const m of motes) {
          m.x += m.vx * dtScale;
          m.y += m.vy * dtScale;
          m.rot += m.vrot * dtScale;
          if (m.y < -20) {
            m.y = h + 20;
            m.x = Math.random() * w;
          }
          if (m.x < -20) m.x = w + 20;
          if (m.x > w + 20) m.x = -20;

          const cos = Math.cos(m.rot);
          const sin = Math.sin(m.rot);
          ctx.setTransform(cos, sin, -sin, cos, m.x, m.y);
          ctx.fillStyle = m.fillStyle;
          if (m.diamond) {
            ctx.beginPath();
            ctx.moveTo(0, -m.r);
            ctx.lineTo(m.r * 0.75, 0);
            ctx.lineTo(0, m.r);
            ctx.lineTo(-m.r * 0.75, 0);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, m.r * 0.65, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      }
      particleRaf = requestAnimationFrame(frame);
    }

    function syncParticleLoop() {
      if (shouldRunParticles()) {
        if (!particleRaf) {
          lastDraw = 0;
          particleRaf = requestAnimationFrame(frame);
        }
      } else if (particleRaf) {
        cancelAnimationFrame(particleRaf);
        particleRaf = 0;
      }
    }

    document.addEventListener("visibilitychange", syncParticleLoop);
    reducedMotionMq.addEventListener?.("change", syncParticleLoop);
    scrollIdleCallbacks.push(syncParticleLoop);
    syncParticleLoop();
  }

  /* ==================== Event Bindings & Bootstrap ==================== */
  function syncSearchClearBtn() {
    els.searchClearBtn.classList.toggle("hidden", !els.searchInput.value);
  }

  function bindEvents() {
    els.langSelect.addEventListener("change", async () => {
      const val = els.langSelect.value;
      if (val === "auto") {
        localStorage.removeItem("kea_lang");
        await detectVisitorLanguage();
      } else {
        localStorage.setItem("kea_lang", val);
        state.lang = val;
        state.langMode = "manual";
        els.geoBadge.textContent = "Manual";
      }
      applyI18n();
      renderCreators();
      renderSchools();
      renderRoster(false);
      renderInspector();
    });

    if (els.cdnTriggerBtn) {
      els.cdnTriggerBtn.addEventListener("click", () => {
        if (els.cdnModal && !els.cdnModal.classList.contains("hidden")) {
          closeCdnModal();
        } else {
          openCdnModal();
        }
      });
    }
    if (els.closeCdnModalBtn) {
      els.closeCdnModalBtn.addEventListener("click", closeCdnModal);
    }
    if (els.cdnModal) {
      els.cdnModal.addEventListener("click", (e) => {
        if (e.target === els.cdnModal) closeCdnModal();
      });
    }
    if (els.cdnTierList) {
      els.cdnTierList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-tier]");
        if (!btn) return;
        applyTierSelection(btn.dataset.tier, btn);
      });
    }
    if (els.cdnDetailPanel) {
      els.cdnDetailPanel.addEventListener("click", async (e) => {
        const actBtn = e.target.closest("[data-cdn-action]");
        if (!actBtn) return;
        const action = actBtn.dataset.cdnAction;
        if (action === "retry") {
          const tier = actBtn.dataset.tier;
          actBtn.disabled = true;
          const ok = await probeTierHealth(tier);
          if (ok && tier === "r2_cdn") {
            state.cdnMode = "auto";
            state.autoTierIdx = 0;
            tierLastOkAt.clear();
            tierErrBurst.clear();
            refreshCdnUi();
            if (state.catalog) {
              updateStageSprite(state.activeSpriteIdx, false, false);
              renderVirtualGrid(false);
            }
          } else {
            renderCdnModal();
          }
        } else if (action === "restore") {
          applyTierSelection("r2_cdn");
        }
      });
    }

    document.querySelectorAll("[data-format]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-format]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.exportFormat = btn.dataset.format;
        updateExportButtonLabels();
      });
    });

    els.sortSeg.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sort]");
      if (!btn) return;
      els.sortSeg.querySelectorAll("[data-sort]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.sortBy = btn.dataset.sort;
      renderRoster(true);
    });

    els.toggleSpotlightBtn.addEventListener("click", () => {
      state.spotlightCollapsed = !state.spotlightCollapsed;
      els.creatorStrip.classList.toggle("collapsed", state.spotlightCollapsed);
      syncSpotlightCollapseBtn();
    });

    const clearCreatorFilter = () => {
      state.activeCreatorFilter = null;
      renderCreators();
      renderRoster(true);
    };

    els.creatorStrip.addEventListener("click", (e) => {
      const card = e.target.closest(".creator-card");
      if (!card) return;
      const cfid = card.dataset.cfid;
      state.activeCreatorFilter = state.activeCreatorFilter === cfid ? null : cfid;
      renderCreators();
      renderRoster(true);
      const filtered = getFilteredCharacters();
      if (filtered.length && !filtered.some((c) => c.cid === state.selectedCid)) {
        selectCharacter(filtered[0].cid, false);
      } else {
        selectCharacter(state.selectedCid, false);
      }
    });

    els.clearCreatorFilter.addEventListener("click", clearCreatorFilter);
    els.activeCreatorChip.addEventListener("click", clearCreatorFilter);

    els.schoolPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".school-pill");
      if (!pill) return;
      state.activeSchool = pill.dataset.school;
      if (!syncActiveSchoolPill()) renderSchools();
      const wrap = els.schoolPills.closest(".h-scroll-wrap");
      if (wrap) {
        const pillRect = pill.getBoundingClientRect();
        const wrapRect = wrap.getBoundingClientRect();
        const edgePad = 36;
        if (pillRect.left < wrapRect.left + edgePad || pillRect.right > wrapRect.right - edgePad) {
          pill.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }
      }
      renderRoster(true);
    });

    let searchDebounce = 0;
    els.searchInput.addEventListener("input", () => {
      state.searchQuery = els.searchInput.value;
      syncSearchClearBtn();
      clearTimeout(searchDebounce);
      if (!state.searchQuery) {
        renderRoster(false);
        return;
      }
      searchDebounce = setTimeout(() => renderRoster(false), 65);
    });

    els.searchClearBtn.addEventListener("click", () => {
      clearTimeout(searchDebounce);
      els.searchInput.value = "";
      state.searchQuery = "";
      syncSearchClearBtn();
      renderRoster(false);
      els.searchInput.focus();
    });

    els.resetAllFilters.addEventListener("click", () => {
      state.searchQuery = "";
      state.activeSchool = "ALL";
      state.activeCreatorFilter = null;
      els.searchInput.value = "";
      syncSearchClearBtn();
      renderCreators();
      renderSchools();
      renderRoster(true);
    });

    els.rosterGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".char-card");
      if (!card) return;
      const cid = Number(card.dataset.cid);
      const keepInitial =
        cid === state.selectedCid &&
        (!state.activeCreatorFilter || state.activeCreatorFilter === state.activeCreatorTab);
      if (keepInitial && window.innerWidth <= 1024) {
        els.inspectorPane.classList.add("sheet-open");
        els.inspectorBackdrop.classList.add("open");
        document.body.style.overflow = "hidden";
        runInspectorGuideSequence(300);
        return;
      }
      selectCharacter(cid, true);
    });

    if (els.creatorHintBubble) {
      els.creatorHintBubble.addEventListener("click", (e) => {
        e.stopPropagation();
        dismissCreatorBubble();
      });
    }
    if (els.creatorTabsWrap) {
      els.creatorTabsWrap.addEventListener("pointerdown", dismissCreatorBubble, { once: true });
    }

    els.inspCreatorTabs.addEventListener("click", (e) => {
      if (window.getSelection && window.getSelection().toString().trim().length > 0) return;
      const tab = e.target.closest(".creator-tab");
      if (!tab) return;
      dismissCreatorBubble();
      stopAutoPlay();
      state.activeCreatorTab = tab.dataset.cfid;
      state.activeSetIdx = 0;
      state.activeMoodFilter = "ALL";
      clearLabelFilterState();
      renderInspector();
    });

    els.inspCreatorTabs.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const tab = e.target.closest(".creator-tab");
      if (!tab) return;
      e.preventDefault();
      stopAutoPlay();
      state.activeCreatorTab = tab.dataset.cfid;
      state.activeSetIdx = 0;
      state.activeMoodFilter = "ALL";
      clearLabelFilterState();
      renderInspector();
    });

    if (els.setsHintBubble) {
      els.setsHintBubble.addEventListener("click", (e) => {
        e.stopPropagation();
        dismissSetsBubble();
      });
    }
    if (els.setPillsWrap) {
      els.setPillsWrap.addEventListener("pointerdown", dismissSetsBubble, { once: true });
    }
    els.downloadSetZipBtn.addEventListener("click", dismissSetsBubble, { once: true });

    els.inspSetPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".set-pill");
      if (!pill) return;
      dismissSetsBubble();
      stopAutoPlay();
      state.activeSetIdx = Number(pill.dataset.setIdx);
      state.activeMoodFilter = "ALL";
      clearLabelFilterState();
      const set = getActiveSet();
      state.activeSpriteIdx = getSetIndices(set)[0] ?? 0;
      els.downloadSetZipLabel.textContent = `${t("downloadSetZip")} (${set.count})`;
      document.querySelectorAll(".set-pill").forEach((p, idx) => p.classList.toggle("active", idx === state.activeSetIdx));
      renderMoodChips(set);
      rebuildVisibleItems(set);
      updateStageSprite(state.activeSpriteIdx, false, true);
      renderVirtualGrid(true);
    });

    els.emotionChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".emotion-chip");
      if (!chip) return;
      stopAutoPlay();
      state.activeMoodFilter = chip.dataset.mood;
      document.querySelectorAll(".emotion-chip").forEach((c) => c.classList.toggle("active", c === chip));
      rebuildVisibleItems(getActiveSet());
      updateStageSprite(state.activeSpriteIdx, false, true);
      renderVirtualGrid(true);
    });

    const applyLabelFilter = () => {
      stopAutoPlay();
      rebuildVisibleItems(getActiveSet());
      if (state.visibleItems.length) updateStageSprite(state.activeSpriteIdx, false, false);
      renderVirtualGrid(true);
    };
    els.labelFilterInput.addEventListener("input", () => {
      state.labelFilter = els.labelFilterInput.value;
      clearTimeout(labelFilterDebounce);
      if (!state.labelFilter) {
        applyLabelFilter();
        return;
      }
      labelFilterDebounce = setTimeout(applyLabelFilter, 55);
    });

    els.selectVisibleBtn.addEventListener("click", () => {
      const ch = getActiveChar();
      const set = getActiveSet();
      const allChecked = state.visibleItems.every((it) =>
        state.basket.has(basketKey(ch.cid, set.cfid, set.folder, it.index))
      );
      for (const it of state.visibleItems) {
        const k = basketKey(ch.cid, set.cfid, set.folder, it.index);
        if (allChecked) state.basket.delete(k);
        else state.basket.set(k, { cid: ch.cid, set, index: it.index });
      }
      syncBasketUI();
    });

    document.querySelectorAll(".bg-swatch").forEach((sw) => {
      sw.addEventListener("click", () => {
        document.querySelectorAll(".bg-swatch").forEach((b) => b.classList.remove("active"));
        sw.classList.add("active");
        state.stageBg = sw.dataset.bg;
        els.stageViewport.className = `stage-viewport bg-${state.stageBg}`;
      });
    });

    els.stageImg.addEventListener("load", () => {
      state.cdnChainDown = false;
      els.stageSpinner.classList.add("hidden");
      if (els.stageImg.dataset.tier) markTierHealth(els.stageImg.dataset.tier, "ok");
    });

    els.stageImg.addEventListener("error", () => {
      const failedTier = els.stageImg.dataset.tier;
      if (state.cdnMode !== "auto") {
        if (failedTier) probeTierHealth(failedTier);
        els.stageSpinner.classList.add("hidden");
        return;
      }
      const ch = getActiveChar();
      const set = getActiveSet();
      const currentRel = ch && set ? getSpriteRel(set.cfid, set.folder, state.activeSpriteIdx) : "";
      const imgRel = els.stageImg.dataset.rel;
      if (!imgRel || imgRel !== currentRel) return;

      probeAndAdvanceTier(failedTier);
      const step = Number(els.stageImg.dataset.fbIdx);
      const nextIdx = Number.isFinite(step) ? step + 1 : -1;
      if (nextIdx > 0 && nextIdx < AUTO_FALLBACK_TIERS.length) {
        const nextTier = AUTO_FALLBACK_TIERS[nextIdx];
        els.stageImg.dataset.fbIdx = String(nextIdx);
        els.stageImg.dataset.tier = nextTier;
        els.stageImg.src = getUrlForTier(nextTier, imgRel);
      } else {
        state.cdnChainDown = true;
        els.stageSpinner.classList.add("hidden");
      }
    });

    const stepSprite = (dir, pop = true) => {
      if (!state.visibleItems.length) return;
      const pos = state.visibleItems.findIndex((x) => x.index === state.activeSpriteIdx);
      const next = (pos + dir + state.visibleItems.length) % state.visibleItems.length;
      updateStageSprite(state.visibleItems[next].index, true, pop);
    };

    els.autoplayBtn.addEventListener("click", () => {
      if (state.autoPlayTimer) {
        stopAutoPlay();
      } else {
        els.autoplayBtn.classList.add("playing");
        els.autoplayBtn.textContent = t("autoPause");
        state.autoPlayTimer = setInterval(() => stepSprite(1, false), 420);
      }
    });

    els.zoomInBtn.addEventListener("click", () => {
      state.zoom = Math.min(3, +(state.zoom + 0.25).toFixed(2));
      applyStageTransform();
    });
    els.zoomOutBtn.addEventListener("click", () => {
      state.zoom = Math.max(0.75, +(state.zoom - 0.25).toFixed(2));
      applyStageTransform();
    });
    els.zoomResetBtn.addEventListener("click", resetStageTransform);

    els.stageViewport.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.15 : -0.15;
        state.zoom = Math.min(3, Math.max(0.75, +(state.zoom + delta).toFixed(2)));
        applyStageTransform();
      },
      { passive: false }
    );

    let dragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let panRaf = 0;
    els.stageViewport.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".stage-arrow")) return;
      dragging = true;
      dragStartX = e.clientX - state.panX;
      dragStartY = e.clientY - state.panY;
      els.stageViewport.setPointerCapture(e.pointerId);
    });
    els.stageViewport.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      state.panX = e.clientX - dragStartX;
      state.panY = e.clientY - dragStartY;
      if (!panRaf) {
        panRaf = requestAnimationFrame(() => {
          panRaf = 0;
          applyStageTransform();
        });
      }
    });
    const endPan = () => {
      dragging = false;
    };
    els.stageViewport.addEventListener("pointerup", endPan);
    els.stageViewport.addEventListener("pointercancel", endPan);

    els.prevSpriteBtn.addEventListener("click", () => {
      stopAutoPlay();
      stepSprite(-1, true);
    });
    els.nextSpriteBtn.addEventListener("click", () => {
      stopAutoPlay();
      stepSprite(1, true);
    });

    let scrollTicking = false;
    els.thumbViewport.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(() => {
            scrollTicking = false;
            renderVirtualGrid(false);
          });
        }
      },
      { passive: true }
    );

    let gridResizeRaf = 0;
    new ResizeObserver(() => {
      if (state.isDraggingStage || gridResizeRaf) return;
      gridResizeRaf = requestAnimationFrame(() => {
        gridResizeRaf = 0;
        if (!state.isDraggingStage) renderVirtualGrid(false);
      });
    }).observe(els.thumbViewport);

    // Click-only thumbnail preview (hover no longer changes preview)
    els.thumbGrid.addEventListener("click", (e) => {
      const chk = e.target.closest(".thumb-check");
      if (chk) {
        e.stopPropagation();
        toggleBasketItem(getActiveChar(), getActiveSet(), Number(chk.dataset.check));
        return;
      }
      const cell = e.target.closest(".thumb-cell");
      if (!cell) return;
      stopAutoPlay();
      updateStageSprite(Number(cell.dataset.idx), false, true);
    });

    els.selectCurrentBtn.addEventListener("click", () =>
      toggleBasketItem(getActiveChar(), getActiveSet(), state.activeSpriteIdx)
    );
    els.downloadSingleBtn.addEventListener("click", downloadCurrentSprite);
    els.copyPngBtn.addEventListener("click", copyCurrentPng);
    els.downloadSetZipBtn.addEventListener("click", downloadActiveSetZip);
    els.basketDirectBtn.addEventListener("click", downloadBasketDirect);
    els.basketZipBtn.addEventListener("click", downloadBasketZip);
    els.basketClearBtn.addEventListener("click", () => {
      state.basket.clear();
      syncBasketUI();
    });

    els.copyStudentCreditBtn.addEventListener("click", async () => {
      const ch = getActiveChar();
      const cr = state.creatorById.get(state.activeCreatorTab);
      await copyTextSafely(buildCreditSnippet(ch, cr));
      const span = els.copyStudentCreditBtn.querySelector("span");
      span.textContent = t("copied");
      setTimeout(() => (span.textContent = t("copyCreditShort")), 1400);
    });

    els.toastCopyCreditBtn.addEventListener("click", async () => {
      if (!state.lastToastCredit) return;
      await copyTextSafely(state.lastToastCredit);
      const span = els.toastCopyCreditBtn.querySelector("span");
      span.textContent = t("copied");
      setTimeout(() => (span.textContent = t("copyCreditToast")), 1400);
    });
    els.toastCloseBtn.addEventListener("click", () => els.creditToast.classList.add("hidden"));

    if (els.closeSaveSheetBtn) {
      els.closeSaveSheetBtn.addEventListener("click", closeSaveSheetModal);
    }
    if (els.saveSheetModal) {
      els.saveSheetModal.addEventListener("click", (e) => {
        if (e.target === els.saveSheetModal) closeSaveSheetModal();
      });
    }
    if (els.saveCopyUrlBtn) {
      els.saveCopyUrlBtn.addEventListener("click", async () => {
        const copied = await copyTextSafely(window.location.href);
        const span = els.saveCopyUrlBtn.querySelector("span");
        if (copied) {
          span.textContent = t("copied");
          setTimeout(() => (span.textContent = t("saveCopyLinkBtn")), 1400);
        } else {
          window.prompt(t("copyManualPrompt"), window.location.href);
        }
      });
    }
    if (els.saveShareBtn) {
      els.saveShareBtn.addEventListener("click", async () => {
        if (activeZipContext) {
          clearSaveActionStatus();
          if (!navigator.share) {
            showSaveActionStatus(t("saveShareFailedTip"));
            return;
          }
          const shareSpan = els.saveShareBtn.querySelector("span");
          els.saveShareBtn.disabled = true;
          if (els.saveTryDownloadBtn) els.saveTryDownloadBtn.disabled = true;
          try {
            if (!activeZipContext.cachedBlob) {
              activeZipContext.cachedBlob = await buildZipBlob(activeZipContext.items, (done, total) => {
                if (shareSpan) shareSpan.textContent = `${t("packingZipBtn")} ${done}/${total}`;
              });
            }
            if (shareSpan) shareSpan.textContent = t("tryZipShareBtn");
            const zipFile = new File([activeZipContext.cachedBlob], activeZipContext.zipFilename, {
              type: "application/zip",
            });
            await navigator.share({ files: [zipFile], title: activeZipContext.zipFilename });
            closeSaveSheetModal();
            celebrateDownload();
            showCreditToast(
              `Shared ${activeZipContext.zipFilename} (${activeZipContext.items.length} files)`,
              activeZipContext.primaryCh,
              activeZipContext.primaryCreator
            );
          } catch (err) {
            if (shareSpan) shareSpan.textContent = t("tryZipShareBtn");
            if (err && err.name === "AbortError") return;
            const reason = err && (err.message || err.name) ? ` (${err.name || "Error"}: ${err.message || "Blocked"})` : "";
            showSaveActionStatus(`${t("saveShareFailedTip")}${reason}`);
          } finally {
            els.saveShareBtn.disabled = false;
            if (els.saveTryDownloadBtn) els.saveTryDownloadBtn.disabled = false;
          }
          return;
        }

        const entries = activeSaveModalEntries;
        if (!entries.length) return;
        clearSaveActionStatus();
        if (!navigator.share) {
          showSaveActionStatus(t("saveShareFailedTip"));
          return;
        }
        els.saveShareBtn.disabled = true;
        try {
          const files = entries.map((item) => new File([item.blob], item.filename, { type: item.mime }));
          const title = entries.length === 1 ? entries[0].filename : `Kivotos_${entries.length}_Sprites`;
          await navigator.share({ files, title });
          closeSaveSheetModal();
          celebrateDownload();
          const first = entries[0];
          const label = entries.length === 1 ? `Saved ${first.filename}` : `Shared ${entries.length} files`;
          showCreditToast(label, first.ch, first.creator);
        } catch (err) {
          if (err && err.name === "AbortError") return;
          const reason = err && (err.message || err.name) ? ` (${err.name || "Error"}: ${err.message || "Blocked"})` : "";
          showSaveActionStatus(`${t("saveShareFailedTip")}${reason}`);
        } finally {
          els.saveShareBtn.disabled = false;
        }
      });
    }
    if (els.saveTryDownloadBtn) {
      els.saveTryDownloadBtn.addEventListener("click", async () => {
        const trySpan = els.saveTryDownloadBtn.querySelector("span");
        if (activeZipContext) {
          clearSaveActionStatus();
          els.saveTryDownloadBtn.disabled = true;
          if (els.saveShareBtn) els.saveShareBtn.disabled = true;
          if (trySpan) trySpan.textContent = t("packingZipBtn");
          try {
            if (!activeZipContext.cachedBlob) {
              activeZipContext.cachedBlob = await buildZipBlob(activeZipContext.items, (done, total) => {
                if (trySpan) trySpan.textContent = `${t("packingZipBtn")} ${done}/${total}`;
              });
            }
            if (trySpan) trySpan.textContent = t("inappTryingBtn");
            triggerDownload(activeZipContext.cachedBlob, activeZipContext.zipFilename);
            startInAppFallbackWatch(els.saveTryDownloadBtn, t("inappBlockedBtn"), t("inappZipFailedTip"));
          } catch (err) {
            if (trySpan) trySpan.textContent = t("inappBlockedBtn");
            els.saveTryDownloadBtn.disabled = false;
            if (els.saveShareBtn) els.saveShareBtn.disabled = false;
            showSaveActionStatus(`${t("inappZipFailedTip")} (${err && err.message ? err.message : "Error"})`);
          }
          return;
        }

        if (!activeSaveModalEntries.length) return;
        clearSaveActionStatus();
        const inApp = isInAppWebView();
        if (inApp) {
          els.saveTryDownloadBtn.disabled = true;
          if (trySpan) trySpan.textContent = t("inappTryingBtn");
          els.saveInappText.textContent = t("inappDownloadStartedTip");

          let triggered = false;
          try {
            for (let i = 0; i < activeSaveModalEntries.length; i++) {
              const item = activeSaveModalEntries[i];
              if (!item || !item.rel) continue;
              const webpName = item.filename.replace(/\.png$/i, ".webp");
              const dlHref = apiUrl(`/api/download?path=${encodeURIComponent(item.rel)}&name=${encodeURIComponent(webpName)}`);
              const a = document.createElement("a");
              a.href = dlHref;
              a.download = webpName;
              a.rel = "noopener noreferrer";
              document.body.appendChild(a);
              a.click();
              a.remove();
              triggered = true;
              if (i < activeSaveModalEntries.length - 1) {
                await new Promise((r) => setTimeout(r, 320));
              }
            }
          } catch (err) {
            if (trySpan) trySpan.textContent = t("inappBlockedBtn");
            els.saveTryDownloadBtn.disabled = false;
            showSaveActionStatus(`${t("inappFallbackFailedTip")} (${err && err.message ? err.message : "Error"})`);
            return;
          }

          if (!triggered) {
            if (trySpan) trySpan.textContent = t("inappBlockedBtn");
            els.saveTryDownloadBtn.disabled = false;
            showSaveActionStatus(t("inappFallbackFailedTip"));
            return;
          }

          startInAppFallbackWatch(els.saveTryDownloadBtn, t("inappBlockedBtn"), t("inappFallbackFailedTip"));
        } else {
          for (let i = 0; i < activeSaveModalEntries.length; i++) {
            const item = activeSaveModalEntries[i];
            if (!item) continue;
            triggerDownload(item.blob, item.filename);
            if (i < activeSaveModalEntries.length - 1) {
              await new Promise((r) => setTimeout(r, 200));
            }
          }
        }
      });
    }
    if (els.spotlightCopyUrlBtn) {
      els.spotlightCopyUrlBtn.addEventListener("click", async () => {
        const copied = await copyTextSafely(window.location.href);
        const span = els.spotlightCopyUrlBtn.querySelector("span");
        if (copied) {
          span.textContent = t("copied");
          setTimeout(() => (span.textContent = t("copyLinkShort")), 1400);
        } else {
          window.prompt(t("copyManualPrompt"), window.location.href);
        }
      });
    }

    els.closeSheetBtn.addEventListener("click", closeMobileSheet);
    els.inspectorBackdrop.addEventListener("click", closeMobileSheet);

    let touchStartY = 0;
    els.sheetHandle.addEventListener(
      "touchstart",
      (e) => {
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    els.sheetHandle.addEventListener("touchend", (e) => {
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (dy > 60) closeMobileSheet();
    });

    const openModal = () => {
      state.modalTab = state.lang.startsWith("zh")
        ? "zh"
        : state.lang === "id"
        ? "id"
        : state.lang === "jp"
        ? "jp"
        : state.lang === "kr"
        ? "kr"
        : "en";
      document.querySelectorAll(".modal-tab").forEach((b) => b.classList.toggle("active", b.dataset.mtab === state.modalTab));
      renderModalContent();
      els.creditsModal.classList.remove("hidden");
    };
    const closeModal = () => els.creditsModal.classList.add("hidden");
    els.openCreditsBtn.addEventListener("click", openModal);
    els.footerCreditsBtn.addEventListener("click", openModal);
    els.closeModalBtn.addEventListener("click", closeModal);
    els.creditsModal.addEventListener("click", (e) => {
      if (e.target === els.creditsModal) closeModal();
    });
    document.querySelectorAll(".modal-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modalTab = btn.dataset.mtab;
        document.querySelectorAll(".modal-tab").forEach((b) => b.classList.toggle("active", b === btn));
        renderModalContent();
      });
    });

    if (els.openChangelogBtn) {
      els.openChangelogBtn.addEventListener("click", openChangelogModal);
    }
    if (els.closeChangelogModalBtn) {
      els.closeChangelogModalBtn.addEventListener("click", closeChangelogModal);
    }
    if (els.changelogModal) {
      els.changelogModal.addEventListener("click", (e) => {
        if (e.target === els.changelogModal) closeChangelogModal();
      });
    }
    if (els.heroDownloadsPill) {
      els.heroDownloadsPill.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleDownloadsPopover();
      });
    }
    if (els.closeDownloadsModalBtn) {
      els.closeDownloadsModalBtn.addEventListener("click", closeDownloadsPopover);
    }
    if (els.netStatusBtn) {
      els.netStatusBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleNetStatusPopover();
      });
    }
    if (els.closeNetStatusBtn) {
      els.closeNetStatusBtn.addEventListener("click", closeNetStatusPopover);
    }
    if (els.telemetryRecheckBtn) {
      els.telemetryRecheckBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        probeTelemetryStatus(true);
      });
    }
    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("online", renderTelemetryLights);
      window.addEventListener("offline", renderTelemetryLights);
    }
    document.addEventListener("click", (e) => {
      if (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) {
        if (
          !els.downloadsPopover.contains(e.target) &&
          (!els.heroDownloadsPill || !els.heroDownloadsPill.contains(e.target))
        ) {
          closeDownloadsPopover();
        }
      }
      if (els.netStatusPopover && !els.netStatusPopover.classList.contains("hidden")) {
        if (
          !els.netStatusPopover.contains(e.target) &&
          (!els.netStatusBtn || !els.netStatusBtn.contains(e.target))
        ) {
          closeNetStatusPopover();
        }
      }
    });
    let popoverPosRaf = 0;
    const schedulePopoverReposition = () => {
      const dlOpen = els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden");
      const netOpen = els.netStatusPopover && !els.netStatusPopover.classList.contains("hidden");
      if ((!dlOpen && !netOpen) || popoverPosRaf) return;
      popoverPosRaf = requestAnimationFrame(() => {
        popoverPosRaf = 0;
        positionDownloadsPopover();
        positionNetStatusPopover();
      });
    };
    window.addEventListener("resize", schedulePopoverReposition, { passive: true });
    window.addEventListener("scroll", schedulePopoverReposition, { passive: true });
    if (els.spriteLikeBtn) {
      els.spriteLikeBtn.addEventListener("click", handleSpriteLikeClick);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (els.cdnModal && !els.cdnModal.classList.contains("hidden")) closeCdnModal();
        else if (els.changelogModal && !els.changelogModal.classList.contains("hidden")) closeChangelogModal();
        else if (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) closeDownloadsPopover();
        else if (els.netStatusPopover && !els.netStatusPopover.classList.contains("hidden")) closeNetStatusPopover();
        else if (!els.creditsModal.classList.contains("hidden")) closeModal();
        else closeMobileSheet();
        return;
      }
      if (
        e.target.tagName === "INPUT" ||
        e.target.tagName === "SELECT" ||
        e.target.tagName === "TEXTAREA" ||
        e.target.isContentEditable
      ) {
        return;
      }
      // Never hijack system/browser modifier shortcuts like Ctrl+C / Cmd+C (text copy) or Ctrl+D.
      if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stopAutoPlay();
        stepSprite(-1, true);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stopAutoPlay();
        stepSprite(1, true);
      } else if (e.key.toLowerCase() === "c") {
        const selectedText = window.getSelection ? window.getSelection().toString().trim() : "";
        if (selectedText) return;
        copyCurrentPng();
      } else if (e.key.toLowerCase() === "d") {
        downloadCurrentSprite();
      }
    });

    attachTiltDelegate(els.creatorStrip, ".creator-card");
    attachTiltDelegate(els.rosterGrid, ".char-card");
  }

  async function init() {
    Object.assign(els, {
      heroDesc: $("hero-desc"),
      heroDownloadsPill: $("hero-downloads-pill"),
      heroDownloadCount: $("hero-download-count"),
      downloadsPopover: $("downloads-popover"),
      closeDownloadsModalBtn: $("close-downloads-modal-btn"),
      downloadsExactNum: $("downloads-exact-num"),
        netStatusBtn: $("net-status-btn"),
      netStatusPopover: $("net-status-popover"),
      closeNetStatusBtn: $("close-net-status-btn"),
      telemetryPingBadge: $("telemetry-ping-badge"),
      telemetryRecheckBtn: $("telemetry-recheck-btn"),
      telemBadgeFnc: $("telem-badge-fnc"),
      telemBadgeDb: $("telem-badge-db"),
      telemBadgeCdn: $("telem-badge-cdn"),
      telemBadgeNet: $("telem-badge-net"),
      openChangelogBtn: $("open-changelog-btn"),
      changelogModal: $("changelog-modal"),
      closeChangelogModalBtn: $("close-changelog-modal-btn"),
      changelogList: $("changelog-list"),
      geoBadge: $("geo-badge"),
      langCluster: $("lang-cluster"),
      langHintBubble: $("lang-hint-bubble"),
      langSelect: $("lang-select"),
      cdnTriggerBtn: $("cdn-trigger-btn"),
      cdnTriggerLed: $("cdn-trigger-led"),
      cdnTriggerLabel: $("cdn-trigger-label"),
      cdnModal: $("cdn-modal"),
      closeCdnModalBtn: $("close-cdn-modal-btn"),
      cdnModePill: $("cdn-mode-pill"),
      cdnTierList: $("cdn-tier-list"),
      cdnDetailPanel: $("cdn-detail-panel"),
      openCreditsBtn: $("open-credits-btn"),
      footerCreditsBtn: $("footer-credits-btn"),
      upstreamAvatar: $("upstream-avatar"),
      creatorStrip: $("creator-strip"),
      clearCreatorFilter: $("clear-creator-filter"),
      toggleSpotlightBtn: $("toggle-spotlight-btn"),
      spotlightCopyUrlBtn: $("spotlight-copy-url-btn"),
      searchInput: $("search-input"),
      searchClearBtn: $("search-clear-btn"),
      activeCreatorChip: $("active-creator-chip"),
      sortSeg: $("sort-seg"),
      rosterCountBadge: $("roster-count-badge"),
      schoolPills: $("school-pills"),
      rosterGrid: $("roster-grid"),
      rosterEmpty: $("roster-empty"),
      resetAllFilters: $("reset-all-filters"),
      inspectorBackdrop: $("inspector-backdrop"),
      inspectorPane: $("inspector-pane"),
      sheetHandle: $("sheet-handle"),
      closeSheetBtn: $("close-sheet-btn"),
      inspAvatar: $("insp-avatar"),
      inspName: $("insp-name"),
      inspCid: $("insp-cid"),
      inspSubnames: $("insp-subnames"),
      inspSchoolIcon: $("insp-school-icon"),
      inspSchoolClub: $("insp-school-club"),
      inspTotalCount: $("insp-total-count"),
      copyStudentCreditBtn: $("copy-student-credit-btn"),
      artistScrollCue: $("artist-scroll-cue"),
      creatorControlBox: $("creator-control-box"),
      creatorHintBubble: $("creator-hint-bubble"),
      creatorTabsWrap: $("creator-tabs-wrap"),
      inspCreatorTabs: $("insp-creator-tabs"),
      setGroupLabel: $("set-group-label"),
      setsControlBox: $("sets-control-box"),
      setsHintBubble: $("sets-hint-bubble"),
      setPillsWrap: $("set-pills-wrap"),
      inspSetPills: $("insp-set-pills"),
      downloadSetZipBtn: $("download-set-zip-btn"),
      downloadSetZipLabel: $("download-set-zip-label"),
      stageFoldShell: $("stage-fold-shell"),
      stageCard: $("stage-card"),
      thumbSplitterBar: $("thumb-splitter-bar"),
      splitterHintBubble: $("splitter-hint-bubble"),
      toggleStageFoldBtn: $("toggle-stage-fold-btn"),
      splitterDragLabel: $("splitter-drag-label"),
      splitterMiniBadge: $("splitter-mini-badge"),
      autoplayBtn: $("autoplay-btn"),
      zoomInBtn: $("zoom-in-btn"),
      zoomOutBtn: $("zoom-out-btn"),
      zoomResetBtn: $("zoom-reset-btn"),
      zoomReadout: $("zoom-readout"),
      stageViewport: $("stage-viewport"),
      stageImg: $("stage-img"),
      stageSpinner: $("stage-spinner"),
      prevSpriteBtn: $("prev-sprite-btn"),
      nextSpriteBtn: $("next-sprite-btn"),
      activeSpriteIdx: $("active-sprite-idx"),
      activeSpriteLabel: $("active-sprite-label"),
      spriteLikeBtn: $("sprite-like-btn"),
      spriteLikeCount: $("sprite-like-count"),
      selectCurrentBtn: $("select-current-btn"),
      copyPngBtn: $("copy-png-btn"),
      downloadSingleBtn: $("download-single-btn"),
      downloadSingleLabel: $("download-single-label"),
      emotionChips: $("emotion-chips"),
      labelFilterInput: $("label-filter-input"),
      selectVisibleBtn: $("select-visible-btn"),
      thumbViewport: $("thumb-viewport"),
      thumbSpacer: $("thumb-spacer"),
      thumbGrid: $("thumb-grid"),
      basketDock: $("basket-dock"),
      basketCount: $("basket-count"),
      basketClearBtn: $("basket-clear-btn"),
      basketDirectBtn: $("basket-direct-btn"),
      basketDirectLabel: $("basket-direct-label"),
      basketZipBtn: $("basket-zip-btn"),
      basketZipLabel: $("basket-zip-label"),
      creditToast: $("credit-toast"),
      mobileInappTip: $("mobile-inapp-tip"),
      toastTitle: $("toast-title"),
      toastSub: $("toast-sub"),
      toastCopyCreditBtn: $("toast-copy-credit-btn"),
      toastCloseBtn: $("toast-close-btn"),
      saveSheetModal: $("save-sheet-modal"),
      closeSaveSheetBtn: $("close-save-sheet-btn"),
      saveSheetEyebrow: $("save-sheet-eyebrow"),
      saveSheetTitle: $("save-sheet-title"),
      saveInappBanner: $("save-inapp-banner"),
      saveInappText: $("save-inapp-text"),
      saveCopyUrlBtn: $("save-copy-url-btn"),
      saveSheetStage: $("save-sheet-stage"),
      saveSheetGallery: $("save-sheet-gallery"),
      saveSheetImg: $("save-sheet-img"),
      saveLongpressTip: $("save-longpress-tip"),
      saveActionStatus: $("save-action-status"),
      saveShareBtn: $("save-share-btn"),
      saveTryDownloadBtn: $("save-try-download-btn"),
      creditsModal: $("credits-modal"),
      closeModalBtn: $("close-modal-btn"),
      modalBody: $("modal-body"),
    });

    initPageScrollGuard();

    const [, catalogData] = await Promise.all([
      detectVisitorLanguage(),
      fetch("data/catalog.json").then((r) => r.json()),
    ]);

    state.catalog = catalogData;
    for (const cr of state.catalog.creators) state.creatorById.set(cr.id, cr);
    for (const sc of state.catalog.schools) state.schoolById.set(sc.id, sc);
    for (const ch of state.catalog.characters) {
      ch._creatorSet = new Set(ch.creatorIds);
      const counts = Object.create(null);
      for (const s of ch.sets) {
        counts[s.cfid] = (counts[s.cfid] || 0) + s.count;
      }
      ch._creatorCounts = counts;
      ch._searchText = [
        ch.names.en,
        ch.names.jp,
        ch.names.kr,
        ch.names.zh_cn,
        ch.names.zh_tw,
        ch.names.pinyin,
        ch.clubNames.en,
        ch.clubNames.jp,
        ch.clubNames.zh_cn,
        ch.schoolId,
      ]
        .filter(Boolean)
        .join("\0")
        .toLowerCase();
      state.charByCid.set(ch.cid, ch);
    }

    if (state.catalog.meta.upstream && state.catalog.meta.upstream.avatar) {
      els.upstreamAvatar.src = state.catalog.meta.upstream.avatar;
    }

    bindEvents();
    syncMobileInAppTip();
    initStageSplitter();
    initHScrollAffordances();
    applyI18n();
    renderCreators();
    renderSchools();
    renderRoster(false);
    if (state.catalog.characters.length) {
      const defaultCid = state.charByCid.has(175) ? 175 : state.catalog.characters[0].cid;
      selectCharacter(defaultCid, false, { creatorTab: "CFID_1", setIdx: 0, spriteIdx: 35 });
    }
    refreshAllScrollAffordances();
    triggerLangAttention();
    requestAnimationFrame(() => {
      initParticles();
      initCreatorMarquee();
      refreshDownloadsAndTelemetry(false);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
