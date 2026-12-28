/* Internationalization dictionaries, language detection, and text formatting helpers. */

export const I18N = {
  en: {
    brandTag: "EXPRESSION ARCHIVE",
    creditsBtn: "Copyright & Disclaimer",
    heroTitle: "Blue Archive Unofficial Expression Archive",
    heroDesc:
      "Indexing 69,986 fan-crafted character expressions across 145 students by 11 Chinese community artists. Every sprite is drawn from scratch or fan-edited from existing illustrations—containing essentially no raw official assets identical in appearance and no unreleased game data. Convert WebP to lossless PNG in-browser, step diffs smoothly, and credit creators effortlessly.",
    heroNcTag: "NO COMMERCIAL",
    heroNonCommercial: "Non-profit fan archive · Free for fan works only, no resale",
    changelogBtn: "Changelog",
    heroDownloadsLabel: "Downloads",
    heroFeedbackText: "Got suggestions or spotted a bug? Feel free to reach out on X anytime!",
    changelogTitle: "Changelog",
    changelogTotalDownloads: "Total Downloads",
    downloadsModalTitle: "Cumulative Exports",
    downloadsUnitLabel: "exports",
    downloadsModalDesc:
      "Tracks single PNG/WebP downloads alongside sprites bundled inside batch saves and ZIP packs across all visitors.",
    telemetryTitle: "System Telemetry",
    telemetryFncTitle: "API Functions",
    telemetryDbTitle: "Cloud D1",
    telemetryCdnTitle: "Sprite CDN",
    telemetryEdgeTitle: "Edge Latency",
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
      "When using these images for more formal public submissions (such as MoeTalk / MomoTalk skits, fan videos, or illustrated posts), please credit the corresponding artist in the description, credits, or pinned comment.",
    spotlightHint: "Click a creator card to filter their students · Visit homepages to support them",
    scrollCue: "Swipe / ‹ ›",
    creatorBubble: "Switch expression creator",
    setsLabel: "Expression Sets",
    setsBubble: "Switch outfits & expression sets",
    clearCreatorFilter: "Show All Creators ✕",
    collapseBtn: "Collapse",
    expandBtn: "Expand",
    searchPlaceholder: "Search...",
    sortShortSprites: "Most Sprites",
    sortShortName: "Name A–Z",
    countBadgeFilteredTitle: "Showing {shown} of {total} students (click to peek total)",
    countBadgeTotalTitle: "{total} students total",
    allSchools: "All Schools",
    noStudentsFound: "No students match the current search or filters.",
    resetFilters: "Reset Filters",
    copyCreditShort: "Copy Credit",
    copied: "Copied!",
    artistLabel: "Artist:",
    downloadSetZip: "Set ZIP",
    zipPausedLabel: "Paused",
    zipCancelTitle: "Cancel ZIP export",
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
    vipShareLine: "~{pct}% of Archive Sprites",
    charsUnit: "chars",
    spritesUnit: "sprites",
    akaLabel: "aka",
    groupDefault: "Default",
    groupOld: "Legacy",
    groupSetPrefix: "Set ",
    clipboardFail: "Clipboard blocked by browser; use Download PNG.",
    creatorFilterPrefix: "Creator: ",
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
    cdnCauseLabel: "Routing Mechanism",
    cdnRiskLabel: "Limitations & Risks",
    cdnModalTitle: "Sprite Image Route",
    cdnStateActive: "Active",
    cdnStateDown: "Unavailable",
    cdnLockedBanner: "This direct ??? route is retired and no longer carries traffic.",
    cdnDownBanner: "Health check failed. This node is unavailable and traffic has automatically fallen back.",
    cdnOkBanner: "Connected via manual fallback route.",
    cdnRetryBtn: "Re-probe",
    cdnRestorePrimaryBtn: "Restore Primary",
    cdnRouteManualTip: "Tip: If loading or downloads fail, tap any healthy node to switch routes manually.",
    dlConfirmTitle: "Usage Notice",
    dlConfirmUsageTag: "Attribution & Usage",
    dlConfirmUsageBody:
      "For formal public posts (such as MoeTalk / MomoTalk skits, fan videos, or illustrated posts), please credit the original artist in the description, credits, or pinned comment. Non-profit fan use only — commercial resale, AI training, and unlawful use are strictly prohibited.",
    dlConfirmIpTag: "Official IP Disclaimer",
    dlConfirmIpBody:
      "All official intellectual property of Blue Archive belongs exclusively to NEXON Games & Yostar. Sprites here are unofficial community fan works — not official assets and unaffiliated with the rights holders; please follow official fan-creation guidelines.",
    dlConfirmOnceNote: "Shown once per visit",
    dlConfirmFullTerms: "Full Terms & Creators",
    dlConfirmCancel: "Cancel",
    dlConfirmProceed: "Agree & Download",
  },
  jp: {
    brandTag: "表情差分アーカイブ",
    creditsBtn: "著作権・免責事項",
    heroTitle: "ブルーアーカイブ 非公式拡張表情アーカイブ",
    heroDesc:
      "中華圏の有志クリエイター11名による145生徒・全69,986点の非公式表情差分を収録。すべて制作者による完全新規描き下ろしや元イラストを基にした二次創作改変であり、見た目が完全に一致するゲーム公式の原版素材は基本的に含まず、未実装データも一切収録していません。ブラウザ上でPNG変換・ワンクリック権利表記コピーが可能です。",
    heroNcTag: "商用厳禁",
    heroNonCommercial: "非営利ファンアーカイブ · 無料の二次創作専用・転売不可",
    changelogBtn: "更新履歴",
    heroDownloadsLabel: "累計DL",
    heroFeedbackText: "ご要望やバグを見つけた際は、いつでもX(Twitter)でお気軽にお声がけください！",
    changelogTitle: "更新履歴",
    changelogTotalDownloads: "累計ダウンロード数",
    downloadsModalTitle: "累計エクスポート数",
    downloadsUnitLabel: "回",
    downloadsModalDesc:
      "全ユーザーの単体PNG/WebP保存および一括保存・ZIP書き出しに含まれた差分の累計総数です。",
    telemetryTitle: "システム状態",
    telemetryFncTitle: "動的 API",
    telemetryDbTitle: "クラウド D1",
    telemetryCdnTitle: "スプライト CDN",
    telemetryEdgeTitle: "エッジ遅延",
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
      "これらの画像をより本格的な公開投稿に利用する際（MoeTalk / MomoTalk 劇場・二次創作動画・記事など）は、概要欄・クレジット・固定コメント等で該当制作者名を明記してください。",
    spotlightHint: "カードをクリックで生徒を絞り込み · リンクから制作者ページへ移動",
    scrollCue: "左右スクロール ‹ ›",
    creatorBubble: "ここで制作者を切替",
    setsLabel: "表情セット",
    setsBubble: "ここで衣装・種類を切替",
    clearCreatorFilter: "全制作者を表示 ✕",
    collapseBtn: "折りたたむ",
    expandBtn: "展開する",
    searchPlaceholder: "検索...",
    sortShortSprites: "枚数順",
    sortShortName: "名前順 A–Z",
    countBadgeFilteredTitle: "絞り込み {shown} / 全 {total} 名（クリックで切替）",
    countBadgeTotalTitle: "全 {total} 名の生徒",
    allSchools: "すべての学園",
    noStudentsFound: "条件に一致する生徒が見つかりません。",
    resetFilters: "フィルターをリセット",
    copyCreditShort: "クレジットコピー",
    copied: "コピー完了!",
    artistLabel: "制作者:",
    downloadSetZip: "セットZIP",
    zipPausedLabel: "一時停止",
    zipCancelTitle: "ZIP作成をキャンセル",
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
    vipShareLine: "収録差分の約 {pct}%",
    charsUnit: "名",
    spritesUnit: "枚",
    akaLabel: "旧名",
    groupDefault: "メイン",
    groupOld: "旧版",
    groupSetPrefix: "セット ",
    clipboardFail: "クリップボード権限がありません。PNG保存をご利用ください。",
    creatorFilterPrefix: "制作者: ",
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
    cdnCauseLabel: "ルーティング仕様",
    cdnRiskLabel: "制限・留意事項",
    cdnModalTitle: "画像配信ルート",
    cdnStateActive: "使用中",
    cdnStateDown: "応答不可",
    cdnLockedBanner: "この ??? 直結経路は廃止済みで、現在はトラフィックを処理しません。",
    cdnDownBanner: "疎通確認に失敗したため選択できません。有効な経路へ自動切替済みです。",
    cdnOkBanner: "手動で選択された代替ルートで通信中です。",
    cdnRetryBtn: "再計測",
    cdnRestorePrimaryBtn: "第1経路へ戻す",
    cdnRouteManualTip: "ヒント：画像の読み込みや保存が不安定な場合は、利用可能なノードから手動で回線を切替えられます。",
    dlConfirmTitle: "ご利用上の注意",
    dlConfirmUsageTag: "クレジット表記と利用範囲",
    dlConfirmUsageBody:
      "MoeTalk / MomoTalk 劇場・二次創作動画・記事などの公開投稿に用いる際は、概要欄やクレジット、固定コメント等に原作者を明記してください。非営利の二次創作限定とし、商用転売・AI学習・違法利用を固く禁じます。",
    dlConfirmIpTag: "公式 IP 免責事項",
    dlConfirmIpBody:
      "『ブルーアーカイブ』の公式知的財産権は NEXON Games および Yostar に独占帰属します。収録差分はコミュニティ制作者による非公式二次創作であり、公式素材・公式提携ではありません。公式二次創作ガイドラインを遵守してください。",
    dlConfirmOnceNote: "1 回の訪問につき初回のみ表示",
    dlConfirmFullTerms: "詳細な規約・制作者一覧",
    dlConfirmCancel: "キャンセル",
    dlConfirmProceed: "同意してダウンロード",
  },
  kr: {
    brandTag: "표정 아카이브",
    creditsBtn: "저작권 및 면책조항",
    heroTitle: "블루 아카이브 비공식 확장 표정 아카이브",
    heroDesc:
      "11명의 크리에이터가 제작한 145명 학생의 69,986개 비공식 표정 차분을 정리했습니다. 모든 자료는 작가가 직접 새로 그리거나 기존 일러스트를 바탕으로 2차 개변한 작품이며, 외형이 완전히 일치하는 공식 원본 리소스는 기본적으로 포함하지 않으며 미구현 데이터는 일절 수록하지 않습니다. 브라우저에서 무손실 PNG 변환 및 출처 복사를 원클릭으로 지원합니다.",
    heroNcTag: "상업 금지",
    heroNonCommercial: "비영리 팬 아카이브 · 무료 2차 창작 전용, 재판매 금지",
    changelogBtn: "업데이트 로그",
    heroDownloadsLabel: "누적 다운",
    heroFeedbackText: "건의사항이나 버그를 발견하시면 언제든 X(트위터)로 편하게 알려주세요!",
    changelogTitle: "업데이트 로그",
    changelogTotalDownloads: "누적 다운로드",
    downloadsModalTitle: "누적 다운로드 수",
    downloadsUnitLabel: "회",
    downloadsModalDesc:
      "모든 방문자의 단일 PNG/WebP 저장 및 일괄·ZIP 내보내기에 포함된 차분 총횟수를 합산합니다.",
    telemetryTitle: "시스템 상태",
    telemetryFncTitle: "동적 API",
    telemetryDbTitle: "클라우드 D1",
    telemetryCdnTitle: "스프라이트 CDN",
    telemetryEdgeTitle: "엣지 지연",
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
      "이 이미지를 보다 본격적인 공개 투고에 사용할 때(MoeTalk / MomoTalk 극장, 팬 영상, 게시글 등)는 설명란, 엔딩 크레딧 또는 고정 댓글에 해당 원작자를 표기해 주세요.",
    spotlightHint: "카드를 클릭하면 해당 제작자의 학생을 필터링합니다",
    scrollCue: "좌우 스크롤 ‹ ›",
    creatorBubble: "여기서 제작자 전환",
    setsLabel: "표정 세트",
    setsBubble: "여기서 의상·종류 전환",
    clearCreatorFilter: "전체 제작자 보기 ✕",
    collapseBtn: "접기",
    expandBtn: "펼치기",
    searchPlaceholder: "검색...",
    sortShortSprites: "이미지순",
    sortShortName: "이름순 A–Z",
    countBadgeFilteredTitle: "필터 결과 {shown} / 전체 {total}명 (클릭하여 전환)",
    countBadgeTotalTitle: "전체 {total}명 학생",
    allSchools: "전체 학원",
    noStudentsFound: "검색 조건에 맞는 학생이 없습니다.",
    resetFilters: "필터 초기화",
    copyCreditShort: "출처 복사",
    copied: "복사됨!",
    artistLabel: "제작자:",
    downloadSetZip: "세트 ZIP",
    zipPausedLabel: "일시정지",
    zipCancelTitle: "ZIP 생성 취소",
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
    vipShareLine: "전체 차분의 약 {pct}%",
    charsUnit: "명",
    spritesUnit: "장",
    akaLabel: "이전",
    groupDefault: "기본",
    groupOld: "구버전",
    groupSetPrefix: "세트 ",
    clipboardFail: "클립보드 복사가 차단되었습니다. PNG 저장을 이용해 주세요.",
    creatorFilterPrefix: "제작자: ",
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
    cdnCauseLabel: "라우팅 방식",
    cdnRiskLabel: "제한 및 유의사항",
    cdnModalTitle: "이미지 전송 경로",
    cdnStateActive: "사용 중",
    cdnStateDown: "연결 불가",
    cdnLockedBanner: "이 ??? 직접 경로는 종료되어 더 이상 트래픽을 처리하지 않습니다.",
    cdnDownBanner: "상태 확인에 실패하여 선택할 수 없으며, 다음 가용 경로로 자동 전환되었습니다.",
    cdnOkBanner: "수동 지정한 보조 경로로 연결되어 있습니다.",
    cdnRetryBtn: "재측정",
    cdnRestorePrimaryBtn: "기본 경로 복귀",
    cdnRouteManualTip: "안내: 이미지 로드나 다운로드가 불안정할 경우 사용 가능한 노드를 눌러 수동으로 경로를 전환할 수 있습니다.",
    dlConfirmTitle: "이용 안내",
    dlConfirmUsageTag: "출처 표기 및 이용 범위",
    dlConfirmUsageBody:
      "MoeTalk / MomoTalk 극장·팬 영상·게시글 등 공개 게시물에 사용 시 설명란·크레딧·고정 댓글 등에 원작자를 표기해 주세요. 비영리 2차 창작 전용이며 상업적 판매·AI 학습·불법 이용을 엄격히 금지합니다.",
    dlConfirmIpTag: "공식 IP 면책 조항",
    dlConfirmIpBody:
      "『블루 아카이브』의 모든 공식 지식재산권은 NEXON Games 및 Yostar에 독점 귀속됩니다. 수록 차분은 커뮤니티 제작자의 비공식 2차 창작물로 공식 리소스나 제휴가 아니며, 공식 2차 창작 가이드라인을 준수해 주세요.",
    dlConfirmOnceNote: "방문당 최초 1회만 표시",
    dlConfirmFullTerms: "전체 약관 및 제작자 목록",
    dlConfirmCancel: "취소",
    dlConfirmProceed: "동의하고 다운로드",
  },
  zh_cn: {
    brandTag: "拓展差分档案馆",
    creditsBtn: "版权与免责声明",
    heroTitle: "蔚蓝档案 非官方拓展表情差分海外归档站",
    heroDesc:
      "收录来自 11 位中文社区画师/作者的 145 位学生、共 69,986 张非官方拓展差分立绘。全库均为社区作者独立绘制或基于原立绘二创改绘，基本上不含外观完全一致的官方原版素材，亦不收录任何未实装的官方数据。支持多语搜索、点击预览对比、浏览器端无损转 PNG 及一键复制英文署名。",
    heroNcTag: "禁止商用",
    heroNonCommercial: "非营利同人归档 · 仅供免费二创使用，严禁转售牟利",
    changelogBtn: "更新日志",
    heroDownloadsLabel: "累计下载",
    heroFeedbackText: "如果有建议或发现 Bug，欢迎随时来推特向我反馈哦～",
    changelogTitle: "更新日志",
    changelogTotalDownloads: "累计下载次数",
    downloadsModalTitle: "累计下载次数",
    downloadsUnitLabel: "次",
    downloadsModalDesc:
      "统计全站所有单张 PNG/WebP 导出以及批量下载、ZIP 打包中包含的立绘总张数。",
    telemetryTitle: "系统链路",
    telemetryFncTitle: "动态 API",
    telemetryDbTitle: "云端 D1",
    telemetryCdnTitle: "图床链路",
    telemetryEdgeTitle: "边缘延迟",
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
      "若将这些图片用于较正式的公开投稿（如 MoeTalk / MomoTalk 剧场、二创视频或图文等），请在简介、片尾致谢或评论区置顶中注明对应的原作者来源。",
    spotlightHint: "点击卡片即可筛选该作者绘制的角色",
    scrollCue: "可左右滑动 ‹ ›",
    creatorBubble: "点此切换作者",
    setsLabel: "分组",
    setsBubble: "点此切换服装/差分类型",
    clearCreatorFilter: "显示全部作者 ✕",
    collapseBtn: "收起",
    expandBtn: "展开",
    searchPlaceholder: "搜索...",
    sortShortSprites: "差分最多",
    sortShortName: "名称 A–Z",
    countBadgeFilteredTitle: "当前筛出 {shown} / 共 {total} 位学生（点击切换查看）",
    countBadgeTotalTitle: "共 {total} 位学生",
    allSchools: "全部学园",
    noStudentsFound: "没有找到符合条件的角色。",
    resetFilters: "重置筛选",
    copyCreditShort: "复制署名",
    copied: "已复制!",
    artistLabel: "作者:",
    downloadSetZip: "整组 ZIP",
    zipPausedLabel: "已暂停",
    zipCancelTitle: "取消打包下载",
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
    vipShareLine: "全站约 {pct}% 图片",
    charsUnit: "角色",
    spritesUnit: "张",
    akaLabel: "曾用",
    groupDefault: "默认",
    groupOld: "旧版",
    groupSetPrefix: "组 ",
    clipboardFail: "浏览器限制了剪贴板写入图片，请使用下载 PNG。",
    creatorFilterPrefix: "作者筛选: ",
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
    cdnCauseLabel: "路由机制",
    cdnRiskLabel: "局限与风险",
    cdnModalTitle: "图床线路切换",
    cdnStateActive: "使用中",
    cdnStateDown: "不可用",
    cdnLockedBanner: "该 ??? 直连线路已停用，不再承接流量。",
    cdnDownBanner: "该节点探测异常，当前不可选择，已自动切换至下一可用节点。",
    cdnOkBanner: "当前正通过手动指定的备用链路加载。",
    cdnRetryBtn: "重新探测",
    cdnRestorePrimaryBtn: "切回主链路",
    cdnRouteManualTip: "提示：若图片加载或导出下载异常，可点击任意可用节点手动切换备用线路。",
    dlConfirmTitle: "使用须知",
    dlConfirmUsageTag: "署名与使用规范",
    dlConfirmUsageBody:
      "若用于较正式的公开投稿（如 MoeTalk / MomoTalk 剧场、二创视频或图文等），请在简介、片尾或置顶评论注明原作者来源。仅供非盈利同人使用，严禁商用转售、AI 训练或任何非法用途。",
    dlConfirmIpTag: "官方版权免责声明",
    dlConfirmIpBody:
      "《碧蓝档案（Blue Archive）》所有官方知识产权均独家归属 NEXON Games 与 Yostar。本站差分均为社区画师非官方二创，非游戏官方素材且与官方无授权或隶属关系，使用时请遵守官方二创指导方针。",
    dlConfirmOnceNote: "本次访问仅提示一次",
    dlConfirmFullTerms: "查看完整声明与作者",
    dlConfirmCancel: "取消",
    dlConfirmProceed: "已知晓，继续下载",
  },
  zh_tw: {
    brandTag: "擴展差分檔案館",
    creditsBtn: "版權與免責聲明",
    heroTitle: "蔚藍檔案 非官方擴展表情差分歸檔站",
    heroDesc:
      "收錄 11 位社群作者繪製的 145 位學生、共 69,986 張非官方擴展差分。全庫均為社群作者獨立繪製或基於原立繪二創改繪，基本上不含外觀完全一致的官方原版素材，亦不收錄任何未實裝的官方資料。支援多語檢索、點擊切換預覽、瀏覽器無損轉 PNG 與一鍵複製英文署名。",
    heroNcTag: "禁止商用",
    heroNonCommercial: "非營利同人歸檔 · 僅供免費二創使用，嚴禁轉售牟利",
    changelogBtn: "更新日誌",
    heroDownloadsLabel: "累計下載",
    heroFeedbackText: "如果有建議或發現 Bug，歡迎隨時來推特向我反饋哦～",
    changelogTitle: "更新日誌",
    changelogTotalDownloads: "累計下載次數",
    downloadsModalTitle: "累計下載次數",
    downloadsUnitLabel: "次",
    downloadsModalDesc:
      "統計全站所有單張 PNG/WebP 匯出以及批次下載、ZIP 打包中包含的立繪總張數。",
    telemetryTitle: "系統鏈路",
    telemetryFncTitle: "動態 API",
    telemetryDbTitle: "雲端 D1",
    telemetryCdnTitle: "圖床鏈路",
    telemetryEdgeTitle: "邊緣延遲",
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
      "若將這些圖片用於較正式的公開投稿（如 MoeTalk / MomoTalk 劇場、二創影片或圖文等），請在簡介、片尾致謝或留言區置頂中註明對應的原作者來源。",
    spotlightHint: "點擊卡片篩選該作者繪製的角色 · 點擊主頁連結支持作者",
    scrollCue: "可左右滑動 ‹ ›",
    creatorBubble: "點此切換作者",
    setsLabel: "分組",
    setsBubble: "點此切換服裝/差分類型",
    clearCreatorFilter: "顯示全部作者 ✕",
    collapseBtn: "收起",
    expandBtn: "展開",
    searchPlaceholder: "搜尋...",
    sortShortSprites: "差分最多",
    sortShortName: "名稱 A–Z",
    countBadgeFilteredTitle: "目前篩出 {shown} / 共 {total} 位學生（點擊切換查看）",
    countBadgeTotalTitle: "共 {total} 位學生",
    allSchools: "全部學園",
    noStudentsFound: "沒有找到符合條件的角色。",
    resetFilters: "重設篩選",
    copyCreditShort: "複製署名",
    copied: "已複製!",
    artistLabel: "作者:",
    downloadSetZip: "整組 ZIP",
    zipPausedLabel: "已暫停",
    zipCancelTitle: "取消打包下載",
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
    vipShareLine: "全站約 {pct}% 圖片",
    charsUnit: "角色",
    spritesUnit: "張",
    akaLabel: "曾用",
    groupDefault: "預設",
    groupOld: "舊版",
    groupSetPrefix: "組 ",
    clipboardFail: "瀏覽器限制寫入剪貼簿圖片，請使用下載 PNG。",
    creatorFilterPrefix: "作者篩選: ",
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
    cdnCauseLabel: "路由機制",
    cdnRiskLabel: "局限與風險",
    cdnModalTitle: "圖床線路切換",
    cdnStateActive: "使用中",
    cdnStateDown: "不可用",
    cdnLockedBanner: "該 ??? 直連線路已停用，不再承接流量。",
    cdnDownBanner: "此節點探測異常，目前無法選取，已自動切換至下一可用節點。",
    cdnOkBanner: "目前正透過手動指定的備用鏈路載入。",
    cdnRetryBtn: "重新探測",
    cdnRestorePrimaryBtn: "切回主鏈路",
    cdnRouteManualTip: "提示：若圖片載入或匯出下載異常，可點擊任意可用節點手動切換備用鏈路。",
    dlConfirmTitle: "使用須知",
    dlConfirmUsageTag: "署名與使用規範",
    dlConfirmUsageBody:
      "若用於較正式的公開投稿（如 MoeTalk / MomoTalk 劇場、二創影片或圖文等），請在簡介、片尾或置頂留言註明原作者來源。僅供非營利同人使用，嚴禁商用轉售、AI 訓練或任何非法用途。",
    dlConfirmIpTag: "官方版權免責聲明",
    dlConfirmIpBody:
      "《蔚藍檔案（Blue Archive）》所有官方智慧財產權均獨家歸屬 NEXON Games 與 Yostar。本站差分均為社群畫師非官方二創，非遊戲官方素材且與官方無授權或隸屬關係，使用時請遵守官方二創指導方針。",
    dlConfirmOnceNote: "本次造訪僅提示一次",
    dlConfirmFullTerms: "查看完整聲明與作者",
    dlConfirmCancel: "取消",
    dlConfirmProceed: "已知悉，繼續下載",
  },
  id: {
    brandTag: "ARSIP EKSPRESI",
    creditsBtn: "Hak Cipta & Penafian",
    heroTitle: "Arsip Ekspresi Tidak Resmi Blue Archive",
    heroDesc:
      "Menghimpun 69,986 ekspresi karakter buatan penggemar untuk 145 murid karya 11 ilustrator komunitas Tiongkok. Seluruh gambar digambar dari nol secara mandiri atau diedit sebagai karya fan dari ilustrasi yang ada—pada dasarnya tidak memuat aset resmi yang tampilannya identik sepenuhnya dan tidak menyertakan data game yang belum dirilis. Mendukung pencarian multibahasa, konversi WebP ke PNG lossless langsung di browser, serta salin kredit kreator sekali klik.",
    heroNcTag: "NON-KOMERSIAL",
    heroNonCommercial: "Arsip penggemar non-profit · Gratis untuk karya fan, dilarang dijual kembali",
    changelogBtn: "Log Pembaruan",
    heroDownloadsLabel: "Total Unduhan",
    heroFeedbackText: "Punya saran atau menemukan bug? Hubungi saya di X kapan saja!",
    changelogTitle: "Log Pembaruan",
    changelogTotalDownloads: "Total Unduhan",
    downloadsModalTitle: "Total Ekspor Kumulatif",
    downloadsUnitLabel: "ekspor",
    downloadsModalDesc:
      "Mencatat total unduhan PNG/WebP satuan serta gambar di dalam unduhan massal dan paket ZIP dari seluruh pengunjung.",
    telemetryTitle: "Telemetri Sistem",
    telemetryFncTitle: "Fungsi API",
    telemetryDbTitle: "Cloud D1",
    telemetryCdnTitle: "CDN Gambar",
    telemetryEdgeTitle: "Latensi Edge",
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
      "Saat menggunakan gambar ini untuk unggahan publik yang lebih formal (seperti drama MoeTalk / MomoTalk, video fan, atau artikel bergambar), mohon cantumkan kredit kreator aslinya di deskripsi, kredit akhir, atau komentar tersemat.",
    spotlightHint: "Klik kartu kreator untuk menyaring murid karyanya · Kunjungi halaman mereka untuk mendukung",
    scrollCue: "Geser / ‹ ›",
    creatorBubble: "Ganti kreator ekspresi",
    setsLabel: "Set Ekspresi",
    setsBubble: "Ganti kostum & set ekspresi",
    clearCreatorFilter: "Tampilkan Semua Kreator ✕",
    collapseBtn: "Ciutkan",
    expandBtn: "Perluas",
    searchPlaceholder: "Cari...",
    sortShortSprites: "Terbanyak",
    sortShortName: "Nama A–Z",
    countBadgeFilteredTitle: "Menampilkan {shown} dari {total} murid (klik untuk beralih)",
    countBadgeTotalTitle: "Total {total} murid",
    allSchools: "Semua Sekolah",
    noStudentsFound: "Tidak ada murid yang cocok dengan pencarian atau filter saat ini.",
    resetFilters: "Reset Filter",
    copyCreditShort: "Salin Kredit",
    copied: "Tersalin!",
    artistLabel: "Kreator:",
    downloadSetZip: "ZIP Set",
    zipPausedLabel: "Dijeda",
    zipCancelTitle: "Batalkan ZIP",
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
    vipShareLine: "~{pct}% dari Total Arsip",
    charsUnit: "karakter",
    spritesUnit: "gambar",
    akaLabel: "alias",
    groupDefault: "Bawaan",
    groupOld: "Lama",
    groupSetPrefix: "Set ",
    clipboardFail: "Clipboard diblokir browser; silakan gunakan tombol Unduh.",
    creatorFilterPrefix: "Kreator: ",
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
    cdnCauseLabel: "Mekanisme Rute",
    cdnRiskLabel: "Batasan & Risiko",
    cdnModalTitle: "Rute Gambar",
    cdnStateActive: "Aktif",
    cdnStateDown: "Tidak Tersedia",
    cdnLockedBanner: "Jalur langsung ??? ini telah dipensiunkan dan tidak lagi melayani trafik.",
    cdnDownBanner: "Pemeriksaan kesehatan gagal. Node ini tidak tersedia dan trafik otomatis dialihkan ke jalur cadangan.",
    cdnOkBanner: "Terhubung melalui jalur cadangan yang dipilih manual.",
    cdnRetryBtn: "Uji Ulang",
    cdnRestorePrimaryBtn: "Kembali ke Utama",
    cdnRouteManualTip: "Tips: Jika gambar gagal dimuat atau diunduh, ketuk node lain yang sehat untuk berpindah jalur secara manual.",
    dlConfirmTitle: "Ketentuan Penggunaan",
    dlConfirmUsageTag: "Kredit & Batas Penggunaan",
    dlConfirmUsageBody:
      "Untuk unggahan publik formal (seperti drama MoeTalk / MomoTalk, video fan, atau artikel bergambar), cantumkan kredit kreator aslinya di deskripsi, kredit akhir, atau komentar tersemat. Khusus fan-work non-profit — dilarang untuk jual beli komersial, pelatihan AI, atau tujuan ilegal.",
    dlConfirmIpTag: "Penafian Hak Cipta Resmi",
    dlConfirmIpBody:
      "Seluruh hak kekayaan intelektual resmi Blue Archive sepenuhnya milik NEXON Games & Yostar. Gambar di sini adalah karya penggemar tidak resmi dari komunitas — bukan aset resmi maupun berafiliasi dengan pihak resmi; harap patuhi pedoman fan-work resmi.",
    dlConfirmOnceNote: "Ditampilkan sekali per kunjungan",
    dlConfirmFullTerms: "Lihat Ketentuan Lengkap",
    dlConfirmCancel: "Batal",
    dlConfirmProceed: "Setuju & Unduh",
  },
};

export const MOOD_RULES = [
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

export const COUNTRY_TO_LANG = {
  CN: "zh_cn",
  TW: "zh_tw",
  HK: "zh_tw",
  MO: "zh_tw",
  JP: "jp",
  KR: "kr",
  ID: "id",
};

export const PLAT_LABELS = {
  bilibili: "Bilibili",
  tieba: "Tieba",
  x: "X",
  wiki: "Kivo.wiki",
};

export const X_BRAND_SVG =
  '<svg class="x-brand-glyph" viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.966 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"/></svg>';

export const PLAT_ICON_SVGS = {
  bilibili:
    '<svg class="plat-icon-svg plat-icon-bili" viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.658.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c0-.373.129-.689.386-.947.258-.257.574-.386.947-.386zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373z"/></svg>',
  tieba:
    '<svg class="plat-icon-svg plat-icon-tieba" viewBox="3 2 18.5 18.5" width="14" height="14" fill="currentColor" aria-hidden="true"><ellipse cx="6.2" cy="8.2" rx="2.1" ry="2.7" transform="rotate(-18 6.2 8.2)"/><ellipse cx="10.2" cy="5.6" rx="2" ry="2.6" transform="rotate(-5 10.2 5.6)"/><ellipse cx="14.7" cy="5.7" rx="2" ry="2.6" transform="rotate(8 14.7 5.7)"/><ellipse cx="18.3" cy="8.6" rx="2.1" ry="2.6" transform="rotate(20 18.3 8.6)"/><path d="M12.2 10.2c-2.6 0-5.4 2.2-5.4 5.1 0 2.3 1.8 3.9 3.7 3.9 1 0 1.4-.4 1.7-.4.3 0 .7.4 1.7.4 1.9 0 3.7-1.6 3.7-3.9 0-2.9-2.8-5.1-5.4-5.1z"/></svg>',
  x: X_BRAND_SVG,
};

export const LATEST_CHANGELOG_META = {
  iso: "2026-12-28",
  label: "12.28",
  hasNewSprites: true,
};

export function mapCountryToLang(countryCode) {
  const code = String(countryCode || "").toUpperCase();
  return COUNTRY_TO_LANG[code] || null;
}

/* LANG_DETECT_PURE_START */
export function mapBrowserLangTag(tag) {
  const norm = String(tag || "").trim().toLowerCase().replace(/_/g, "-");
  if (!norm) return null;
  if (norm.startsWith("zh")) {
    if (/(^|-)(hant|tw|hk|mo)($|-)/.test(norm)) return "zh_tw";
    return "zh_cn";
  }
  if (norm.startsWith("ja") || norm === "jp") return "jp";
  if (norm.startsWith("ko") || norm === "kr") return "kr";
  if (norm === "id" || norm.startsWith("id-") || norm === "in" || norm.startsWith("in-")) return "id";
  if (norm.startsWith("en")) return "en";
  return null;
}

export function detectBrowserLanguage(langList, fallbackTag) {
  const candidates = Array.isArray(langList) && langList.length ? langList : [fallbackTag];
  for (const tag of candidates) {
    const mapped = mapBrowserLangTag(tag);
    if (mapped) return mapped;
  }
  return "en";
}
/* LANG_DETECT_PURE_END */

export function escapeHtmlText(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function formatHeroTitle(rawText) {
  const escaped = escapeHtmlText(rawText);
  return escaped.replace(
    /(非官方|非公式|Unofficial|비공식|Tidak Resmi)/g,
    '<span class="hero-unofficial">$1</span>'
  );
}

export function formatHeroDescWithNums(rawText) {
  const escaped = escapeHtmlText(rawText);
  return escaped.replace(
    /(^|[^\w,])(69,986|145|11|6|5)(?=[^\w]|$)/g,
    '$1<span class="hero-num">$2</span>'
  );
}

export function formatNonCommercialHtml(rawText) {
  const match = String(rawText || "").match(
    /^(.*?\s*)(严禁转售牟利|嚴禁轉售牟利|no resale|転売不可|재판매 금지|dilarang dijual kembali)$/
  );
  if (!match) {
    return `<span class="hero-nc-text">${escapeHtmlText(rawText)}</span>`;
  }
  return `<span class="hero-nc-text">${escapeHtmlText(match[1])}<span class="hero-nc-tail">${escapeHtmlText(match[2])}</span></span>`;
}

/* CREATOR_NEWS_PURE_START */
// Share of archive sprites made by a given creator, rounded to a whole percent.
// Used by the "artist is on X" banner copy ({pct} placeholder); 90 is a safe
// fallback for first paint / missing catalog data.
export function computeCreatorSharePct(creators, totalSprites, creatorId, fallback) {
  const list = Array.isArray(creators) ? creators : [];
  const total = Number(totalSprites) || 0;
  const creator = list.find((c) => c && c.id === creatorId);
  const count = creator ? Number(creator.spriteCount) || 0 : 0;
  if (!count || !total) return fallback;
  return Math.round((count / total) * 100);
}
/* CREATOR_NEWS_PURE_END */

export function formatXBrandHtml(rawText) {
  return escapeHtmlText(rawText).replace(/\bX\b/g, X_BRAND_SVG);
}

export function platformLabelHtml(plat) {
  if (plat === "x") return X_BRAND_SVG;
  return escapeHtmlText(PLAT_LABELS[plat] || plat);
}

export function platformBadgeHtml(plat) {
  const label = PLAT_LABELS[plat] || plat;
  const iconHtml = PLAT_ICON_SVGS[plat] || escapeHtmlText(label);
  return `<span class="platform-badge plat-${plat}" aria-label="${escapeHtmlText(label)}" title="${escapeHtmlText(label)}">${iconHtml}</span>`;
}

export function formatCompactDownloadCount(n, lang) {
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
