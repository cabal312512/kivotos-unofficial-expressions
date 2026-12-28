/* Lazy-loaded archive changelog history and modal renderer. */

export const CHANGELOG_ENTRIES = [
  {
    date: "2026-12-28",
    title: {
      zh_cn: "时与爱丽丝新增 688 张差分",
      zh_tw: "季與愛麗絲新增 688 張差分",
      en: "688 New Toki & Aris Sprites",
      jp: "トキ・アリス新規差分 688 枚追加",
      kr: "토키·아리스 신규 차분 688장 추가",
      id: "688 Ekspresi Baru Toki & Aris",
    },
    items: {
      zh_cn: [
        { text: "新增朽神「时」347 张与「爱丽丝」341 张全新二创差分，全库总数更新至 69,986。", red: true },
      ],
      zh_tw: [
        { text: "新增朽神「季」347 張與「愛麗絲」341 張全新二創差分，全庫總數更新至 69,986。", red: true },
      ],
      en: [
        { text: "Added 347 new Toki and 341 new Aris fan-crafted sprites (+688), bringing the archive total to 69,986.", red: true },
      ],
      jp: [
        { text: "トキ 347 枚・アリス 341 枚の新規ファン制作差分（計 688 枚）を追加し、総数 69,986 枚に更新。", red: true },
      ],
      kr: [
        { text: "토키 347장·아리스 341장의 신규 2차 창작 차분(총 688장)을 추가하여 전체 69,986장으로 갱신.", red: true },
      ],
      id: [
        { text: "Menambahkan 347 gambar baru Toki dan 341 gambar baru Aris (+688), menjadikan total arsip 69,986.", red: true },
      ],
    },
  },
  {
    date: "2026-12-26",
    title: {
      zh_cn: "外观微调",
      zh_tw: "外觀微調",
      en: "Visual Tweaks",
      jp: "外観の微調整",
      kr: "외관 소폭 조정",
      id: "Penyesuaian Tampilan",
    },
    items: {
      zh_cn: [
        "改动了一点外观。",
      ],
      zh_tw: [
        "改動了一點外觀。",
      ],
      en: [
        "Made a few visual adjustments.",
      ],
      jp: [
        "外観を少し調整しました。",
      ],
      kr: [
        "외관을 조금 수정했습니다.",
      ],
      id: [
        "Melakukan sedikit penyesuaian tampilan.",
      ],
    },
  },
  {
    date: "2026-12-25",
    title: {
      zh_cn: "新增关闭动画按钮",
      zh_tw: "新增關閉動畫按鈕",
      en: "Added Animation Toggle",
      jp: "演出オフボタンを追加",
      kr: "애니메이션 끄기 버튼 추가",
      id: "Tombol Nonaktifkan Animasi",
    },
    items: {
      zh_cn: [
        "新增了可关闭当日圣诞飘雪动画的按钮，虽然有些晚了。",
      ],
      zh_tw: [
        "新增了可關閉當日聖誕飄雪動畫的按鈕，雖然有些晚了。",
      ],
      en: [
        "Added a button to turn off today's Christmas snow animation, though a little late.",
      ],
      jp: [
        "当日のクリスマス雪エフェクトをオフにできるボタンを追加しました。少し遅い気もしますが。",
      ],
      kr: [
        "오늘 하루 크리스마스 눈 애니메이션을 끌 수 있는 버튼을 추가했습니다. 조금 늦긴 했지만요.",
      ],
      id: [
        "Menambahkan tombol untuk mematikan animasi salju Natal hari ini, meski agak terlambat.",
      ],
    },
  },
  {
    date: "2026-12-23",
    title: {
      zh_cn: "修复安卓 Chrome 60Hz 圣诞动画卡顿",
      zh_tw: "修復安卓 Chrome 60Hz 聖誕動畫卡頓",
      en: "Fixed Android Chrome 60Hz Christmas Animation Stutter",
      jp: "Android版Chromeの60Hz時クリスマス演出カクつき修正",
      kr: "Android Chrome 60Hz 크리스마스 애니메이션 끊김 수정",
      id: "Perbaikan Patah-patah Animasi Natal 60Hz di Chrome Android",
    },
    items: {
      zh_cn: [
        "复测刷新率监控与 Chrome 实验项后确认昨天的判断有误：真正诱因并非亮度或 LTPO 降频，而是手机开启智能切换后在高亮度下回落到 60Hz，触发了安卓 Chrome 硬件加速 2D Canvas 管线在 60Hz 下的阻塞（连带拖慢页面滚动条）；现已针对独立安卓 Chrome 将圣诞主画布与离屏素材配套切换为软渲染并优化插值与限帧，锁 60Hz 与满亮度下均已恢复流畅，且不影响电脑、iOS 及内置浏览器。",
      ],
      zh_tw: [
        "複測更新率監控與 Chrome 實驗項後確認昨天的判斷有誤：真正誘因並非亮度或 LTPO 降頻，而是手機開啟智慧切換後在高亮度下回落到 60Hz，觸發了安卓 Chrome 硬體加速 2D Canvas 管線在 60Hz 下的阻塞（連帶拖慢頁面捲動列）；現已針對獨立安卓 Chrome 將聖誕主畫布與離屏素材配套切換為軟渲染並最佳化插值與限幀，鎖 60Hz 與滿亮度下均已恢復流暢，且不影響電腦、iOS 及內建瀏覽器。",
      ],
      en: [
        "Follow-up testing with a refresh-rate overlay and Chrome flags disproved yesterday's LTPO hypothesis: the real trigger was neither brightness nor 1Hz downclocking, but dynamic refresh-rate switching dropping to 60Hz at high brightness and hitting a 60Hz stall in Android Chrome's Accelerated 2D canvas pipeline (which also stalled page marquee scrolling). Standalone Android Chrome now uses paired software 2D contexts for the Christmas canvas and offscreen sprites with lighter smoothing and frame pacing, resolving stutter at both locked 60Hz and max brightness with zero impact on desktop, iOS, or in-app WebViews.",
      ],
      jp: [
        "リフレッシュレート表示と Chrome フラグの再検証により昨日の LTPO 仮説は誤りと判明しました。真の原因は明るさや 1Hz 降圧ではなく、スマート切替が高輝度時に 60Hz へ落ちた際に Android 版 Chrome のハードウェアアクセラレーション 2D Canvas パイプラインが詰まり、画面のスクロール演出まで道連れにしていた点でした。現在は独立 Android 版 Chrome のみクリスマス用メインキャンバスと素材キャンバスをソフトレンダリングへ統一し補間とフレーム制限を調整したことで、60Hz 固定・最大輝度でも滑らかに動作し、PC・iOS・内蔵ブラウザには影響しません。",
      ],
      kr: [
        "주사율 표시와 Chrome 플래그 재검증 결과 어제의 LTPO 가설은 오진으로 확인되었습니다. 실제 원인은 밝기나 1Hz 강하가 아니라 스마트 주사율 전환이 고밝기에서 60Hz로 내려갈 때 Android Chrome의 하드웨어 가속 2D Canvas 파이프라인이 막히며 상단 스크롤 영역까지 함께 지연된 것이었습니다. 이제 독립 Android Chrome에 한해 크리스마스 메인 캔버스와 오프스크린 소재를 모두 소프트웨어 2D 렌더링으로 전환하고 보간 및 프레임 제한을 조정해 60Hz 고정과 최대 밝기 모두에서 부드럽게 해결했으며, PC·iOS·인앱 브라우저에는 영향이 없습니다.",
      ],
      id: [
        "Pengujian ulang dengan monitor refresh rate dan Chrome flags membuktikan hipotesis LTPO kemarin keliru: penyebab sebenarnya bukan kecerahan atau penurunan ke 1Hz, melainkan peralihan refresh rate pintar yang turun ke 60Hz saat layar terang lalu memicu kemacetan pada pipeline Accelerated 2D canvas Chrome Android (yang ikut menahan animasi scroll halaman). Kini khusus Chrome Android mandiri, kanvas utama Natal dan sprite offscreen dipasangkan ke software 2D rendering dengan smoothing dan pembatasan frame yang lebih ringan sehingga mulus di 60Hz terkunci maupun kecerahan maksimal tanpa memengaruhi desktop, iOS, atau WebView bawaan.",
      ],
    },
  },
  {
    date: "2026-12-22",
    title: {
      zh_cn: "优化失败",
      zh_tw: "最佳化失敗",
      en: "Optimization Failed",
      jp: "最適化に失敗しました",
      kr: "최적화 실패",
      id: "Optimalisasi Gagal",
    },
    items: {
      zh_cn: [
        "关于LTPO面板低亮度阈值规避OLED频闪及PWM灰阶漂移仅在高亮度下解锁1Hz与10Hz深度降频档位一事最初实测推特内置WebView与桌面端始终满帧运行且整周代码零变更手机亦从未开启省电模式但clockDt上限500ms与dt上限50ms之十倍截断差导致下落位移远滞后于淡出时序于是误判为resolvedFrameSkip固定整数分频与SurfaceFlinger层LayerHistory投票及FrameIntervalDecider产生耦合引发120Hz至60Hz至30Hz至10Hz至1Hz正反馈雪崩遂改用minFrameMs时间戳限帧并将clockDt压至120ms未料轻触纯空白区域无需触发WebAudio即可借TouchBoost瞬间丝滑1至2秒旋即冻结并向下瞬移同时顶部纯DOM驱动之scrollLeft画师荣誉墙与全屏alpha透明Canvas呈严格锁步卡顿且一小时前连续重启两次Chrome仍稳定复现一小时后却莫名自愈更离谱者缩短clockDt反令卡顿滞留时长倍增遂火速回调至50ms与500ms并将移动端minFrameMs归零实行一比一原生requestAnimationFrame又剥离positionfixed全屏透明Canvas之containstrict属性然满亮度复测依旧卡顿调暗屏幕则瞬间恢复丝滑直至圣诞结束卸载全屏Canvas那一刻顶部DOM荣誉墙在满亮度下竟立刻满帧复苏经完整控制变量排查终确认系Android高亮度LTPO调度与Chrome将全屏透明Canvas提升为SurfaceControl硬件叠加层在底层Choreographer与VSync信号层面发生冲突前端无法接管GPU与硬件刷新率调度寄存器故本次优化宣告失败",
        "反正大家在12月用安卓手机访问这个网站时如果觉得卡了，把屏幕亮度调低一点就行。",
      ],
      zh_tw: [
        "關於LTPO面板低亮度門檻規避OLED頻閃及PWM灰階漂移僅在高亮度下解鎖1Hz與10Hz深度降頻檔位一事最初實測推特內建WebView與桌面端始終滿幀執行且整週程式碼零變更手機亦從未開啟省電模式但clockDt上限500ms與dt上限50ms之十倍截斷差導致下落位移遠滯後於淡出時序於是誤判為resolvedFrameSkip固定整數分頻與SurfaceFlinger層LayerHistory投票及FrameIntervalDecider產生耦合引發120Hz至60Hz至30Hz至10Hz至1Hz正回饋雪崩遂改用minFrameMs時間戳限幀並將clockDt壓至120ms未料輕觸純空白區域無需觸發WebAudio即可借TouchBoost瞬間絲滑1至2秒旋即凍結並向下瞬移同時頂部純DOM驅動之scrollLeft繪師榮譽牆與全螢幕alpha透明Canvas呈嚴格鎖步卡頓且一小時前連續重啟兩次Chrome仍穩定復現一小時後卻莫名自癒更離譜者縮短clockDt反令卡頓滯留時長倍增遂火速回調至50ms與500ms並將行動端minFrameMs歸零實行一比一原生requestAnimationFrame又剝離positionfixed全螢幕透明Canvas之containstrict屬性然滿亮度複測依舊卡頓調暗螢幕則瞬間恢復絲滑直至聖誕結束卸載全螢幕Canvas那一刻頂部DOM榮譽牆在滿亮度下竟立刻滿幀復甦經完整控制變因排查終確認係Android高亮度LTPO排程與Chrome將全螢幕透明Canvas提升為SurfaceControl硬體疊加層在底層Choreographer與VSync訊號層面發生衝突前端無法接管GPU與硬體更新率排程暫存器故本次最佳化宣告失敗",
        "反正大家在12月用安卓手機造訪這個網站時如果覺得卡了，把螢幕亮度調低一點就行。",
      ],
      en: [
        "RegardingLTPOpanelsavoidingOLEDflickerandPWMgammadriftbelowbrightnessthresholdsbyunlocking1Hzand10HzdeepdownclockingexclusivelyathighbrightnessinitialobservationsconfirmedTwitterinappWebViewanddesktopremainedpermanentlysmoothwithzerocodechangesforoneweekandnoBatterySavereverenabledyetthetenfoldcapdivergencebetweenclockDt500msanddt50mstrappedfallingdisplacementfarbehindfadeouttimingleadingtoamisdiagnosisthatresolvedFrameSkipfixedintegerdivisioncoupledwithSurfaceFlingerLayerHistoryvotingandFrameIntervalDeciderintoa120Hzto60Hzto30Hzto10Hzto1HzpositivefeedbackavalanchesofixedskippingwasreplacedbyminFrameMstimestamppacingwithclockDtshrunkto120mshowevertappingpureblankspacewithoutinvokingWebAudioinstantlytriggeredTouchBoostfor1to2secondsofsilkymotionbeforefreezingandteleportingdownwardwhilethetoppureDOMscrollLeftmarqueefrozeinstrictlockstepwiththefullscreenalphatransparentCanvasandtwoChromerestartsonehourpriorevenreproduceditreliablybeforeitvanishedonehourlaterworsestillshorteningclockDtironicallyprolongedthechoppystallforcinganimmediaterollbackto50msand500msalongsidezeroingmobileminFrameMsforstrict1to1nativerequestAnimationFrameandstrippingcontainstrictfromthepositionfixedfullscreenCanvasyetmaxbrightnessretestingstillfrozeinstantaneouslywhiledimmingrestoredfullsmoothnessuntiltheveryinstantChristmasendedandunmountedthefullscreenCanvaswhereuponthetopDOMmarqueeimmediatelyrecoveredevenatfullbrightnessprovingviacontrolledisolationthatAndroidhighbrightnessLTPOschedulingconflictswithChromeSurfaceControlhardwareoverlaypromotionattheChoreographerandVSyncsignallayerleavingfrontendcodeunabletooverrideGPUorhardwarerefreshrateregistershenceoptimizationfailed",
        "Anyway, if the site feels laggy on your Android phone in December, just lower your screen brightness.",
      ],
      jp: [
        "LTPOパネルが低輝度閾値未満でOLEDフリッカーおよびPWMガンマ変動を回避するため高輝度時のみ1Hzと10Hz深部降圧を解放する件について当初X内蔵WebViewとデスクトップ環境は一週間コード無変更かつ省電力モード未使用のまま終始満フレームを維持したもののclockDt上限500msとdt上限50msの十倍乖離により落下変位が消滅時刻に著しく追随不能となったことからresolvedFrameSkip固定整数分周とSurfaceFlinger層LayerHistory投票およびFrameIntervalDeciderの結合による120Hzから60Hz30Hz10Hz1Hzへの正帰還雪崩と誤断しminFrameMs時間間隔制御へ換装しつつclockDtを120msへ圧縮したところWebAudio非発火の純空白領域タップのみでTouchBoost経由の1から2秒限定平滑化直後に凍結および下方ワープを再発し画面上部の純DOM駆動scrollLeftマーキーも全画面alpha透過Canvasと厳密同期停止したうえ一時間前はChrome二回再起動でも確定再現したのに一時間後自然消滅し挙句clockDt短縮が滞留遅延時間を倍増させたため50msと500msへ即時復帰させモバイルのminFrameMsをゼロとして完全一対一ネイティブrequestAnimationFrame化しpositionfixed全画面透過Canvasからcontainstrict属性も剥離したが最大輝度再検証では依然確定フリーズし減光で即平滑復帰さらにクリスマス終了で全画面Canvasを破棄した瞬間最大輝度下でも上部DOMマーキーが即座に高リフレッシュ回復した対照検証によりAndroid高輝度LTPOスケジューリングとChromeによる全画面透過CanvasのSurfaceControlハードウェアオーバーレイ昇格が基底ChoreographerとVSync信号層で競合している事実が確定しフロントエンド側からGPUおよびハードウェアリフレッシュレート制御レジスタへ介入不能につき今回の最適化は失敗に終わった",
        "とにかく、12月にAndroidスマホでこのサイトを開いてカクついたら、画面の明るさを下げれば直ります。",
      ],
      kr: [
        "LTPO패널이저밝기임계치미만에서OLED플리커및PWM감마변동회피를위해고밝기에서만1Hz와10Hz심층저주사율을해제하는건과관련하여초기실측상트위터내장WebView와데스크톱은일주일간코드무변경및절전모드미사용상태로항상부드러웠으나clockDt상한500ms와dt상한50ms의열배절단격차로낙하변위가소멸시각에현저히뒤처짐에따라resolvedFrameSkip고정정수분주가SurfaceFlinger계층LayerHistory투표및FrameIntervalDecider와결합해120Hz에서60Hz30Hz10Hz1Hz로양성피드백연쇄하락을유발한것으로오판하여minFrameMs타임스탬프제한으로교체하고clockDt를120ms로축소하였으나WebAudio미동작순수빈공간터치만으로TouchBoost를통해1에서2초만즉시매끄러워졌다재동결및하강순간이동을반복하며상단순수DOM구동scrollLeft작가목록도전체화면alpha투명Canvas와엄격동기화정지하고한시간전Chrome두번재시작에도확정재현되다한시간뒤자연소멸한데다clockDt단축이오히려끊김지속시간만늘려즉시50ms와500ms로복구하고모바일minFrameMs를0으로설정해완전일대일네이티브requestAnimationFrame화하고positionfixed전체화면투명Canvas의containstrict속성까지제거했음에도최대밝기재검증시여전히끊기고밝기를낮추면즉시부드러워지며크리스마스종료로전체화면Canvas가제거되는순간최대밝기에서도상단DOM목록이즉시복구된통제실험으로Android고밝기LTPO스케줄링과Chrome의전체화면투명Canvas에대한SurfaceControl하드웨어오버레이승격이하위Choreographer및VSync신호층에서충돌함이확정되어프론트엔드에서GPU및하드웨어주사율레지스터제어불가로이번최적화는실패로종결됨",
        "아무튼 12월에 안드로이드 폰으로 이 사이트에 들어왔는데 버벅거리면 화면 밝기를 낮추시면 됩니다.",
      ],
      id: [
        "TerkaitpanelLTPOyangmenghindarikedipanOLEDdanpergeseranPWMdibawahambangkecerahandenganhanyamembukapenurunanmendalam1Hzdan10HzpadakecerahantinggiobservasiawalmembuktikanWebViewbawaanTwitterdandesktoptetapmulussepenuhnyameskitanpaperubahankodeselamaseminggudantanpaBatterySaverpernahaktifnamunselisihsepuluhkaliantarabatasclockDt500msdandt50msmembuatperpindahanjatuhstikerjauhtertinggaldarijadwalpudarsehinggasalahdidiagnosissebagaikoplingpembagianintegerresolvedFrameSkipdenganvotingLayerHistorypadaSurfaceFlingerdanFrameIntervalDecideryangmemicuspiralumpanbalikpositif120Hzke60Hz30Hz10Hzke1HzlaludigantipembatasanwaktuminFrameMssertaMemangkasclockDtke120msnyatanyamenyentuhruangkosongmurnitanpamemicuWebAudiolangsungmengaktifkanTouchBoostselama1hingga2detikmulussesaatsebelummembekudanmelompatkebawahserempakdenganmarqueescrollLeftDOMmurnidibagianatasyangterkuncimacetbersamaCanvastransparanalphalayarpenuhbahkansejamsebelumnyaduakalirestartChrometetapmereproduksimasalahlaluhilangsendirisejamkemudianlebihparahlagipemangkasanclockDtjustrumemperpanjangdurasimacetsehinggasegeradikembalikanke50msdan500mssertaMembuatminFrameMsselulernoluntukrequestAnimationFramenativesatubandingsatudanmenghapusatributcontainstrictpadaCanvaspositionfixedtetapujikecerahanmaksimalmasihmembekuseketikasedangkanmeredupkanlayarlangsungmuluskembalihinggatepatsaatNatalselesaidanCanvaslayarpenuhdilepasmarqueeDOMdibagianatasseketikapulihmeskikecerahanpenuhyangmelaluieksperimenkontrolmemastikanbahwapenjadwalanLTPOkecerahantinggiAndroidbentrokdenganpromosioverlayperangkatkerasSurfaceControlChromeuntukCanvastransparanlayarpenuhpadalapisansinyalChoreographerdanVSyncsementarafrontendtidakmampumengendalikanregisterGPUmaupunrefreshrateperangkatkerassehinggaoptimalisasidinyatakangagal",
        "Pokoknya kalau situs ini terasa patah-patah saat dibuka di HP Android selama bulan Desember, cukup turunkan kecerahan layarnya saja.",
      ],
    },
  },
  {
    date: "2026-12-16",
    title: {
      zh_cn: "小更新",
      zh_tw: "小更新",
      en: "Minor Update",
      jp: "軽微な更新",
      kr: "소소한 업데이트",
      id: "Pembaruan Kecil",
    },
    items: {
      zh_cn: ["小更新"],
      zh_tw: ["小更新"],
      en: ["Minor update."],
      jp: ["軽微な更新。"],
      kr: ["소소한 업데이트."],
      id: ["Pembaruan kecil."],
    },
  },
  {
    date: "2026-12-15",
    title: {
      zh_cn: "小更新",
      zh_tw: "小更新",
      en: "Minor Update",
      jp: "軽微な更新",
      kr: "소소한 업데이트",
      id: "Pembaruan Kecil",
    },
    items: {
      zh_cn: ["换了新图标，顺手改了点细节。"],
      zh_tw: ["換了新圖示，順手改了點細節。"],
      en: ["Updated the site icon and tweaked a few details."],
      jp: ["サイトアイコンを変更し、細部を少し調整しました。"],
      kr: ["사이트 아이콘을 변경하고 세부 사항을 조금 다듬었습니다."],
      id: ["Memperbarui ikon situs dan merapikan beberapa detail."],
    },
  },
  {
    date: "2026-12-14",
    title: {
      zh_cn: "优化外观",
      zh_tw: "最佳化外觀",
      en: "Visual Polish",
      jp: "外観の最適化",
      kr: "외관 최적화",
      id: "Optimalisasi Tampilan",
    },
    items: {
      zh_cn: ["优化外观"],
      zh_tw: ["最佳化外觀"],
      en: ["Refined the visual appearance."],
      jp: ["外観を最適化しました。"],
      kr: ["외관을 최적화했습니다."],
      id: ["Menyempurnakan tampilan antarmuka."],
    },
  },
  {
    date: "2026-12-13",
    title: {
      zh_cn: "移除 1 张误混入图片",
      zh_tw: "移除 1 張誤混入圖片",
      en: "Removed 1 Unrelated Sprite",
      jp: "誤って混入した画像 1 枚を削除",
      kr: "잘못 포함된 무관한 이미지 1장 삭제",
      id: "Menghapus 1 Gambar Tidak Terkait",
    },
    items: {
      zh_cn: [
        { text: "删了一张混进去的无关图片。", red: true },
        "优化外观。",
      ],
      zh_tw: [
        { text: "刪了一張混進去的無關圖片。", red: true },
        "最佳化外觀。",
      ],
      en: [
        { text: "Removed 1 unrelated image that was accidentally mixed in.", red: true },
        "Refined the visual appearance.",
      ],
      jp: [
        { text: "誤って混入していた無関係な画像を 1 枚削除しました。", red: true },
        "外観を最適化しました。",
      ],
      kr: [
        { text: "잘못 섞여 들어간 무관한 이미지 1장을 삭제했습니다.", red: true },
        "외관을 최적화했습니다.",
      ],
      id: [
        { text: "Menghapus 1 gambar tidak terkait yang sempat tercampur.", red: true },
        "Menyempurnakan tampilan antarmuka.",
      ],
    },
  },
  {
    date: "2026-12-12",
    title: {
      zh_cn: "更新了一下",
      zh_tw: "更新了一下",
      en: "Quick Update",
      jp: "ちょっとした更新",
      kr: "소소한 업데이트",
      id: "Pembaruan Kecil",
    },
    items: {
      zh_cn: ["更新了一下。"],
      zh_tw: ["更新了一下。"],
      en: ["Made a quick update."],
      jp: ["少し更新しました。"],
      kr: ["소소하게 업데이트했습니다."],
      id: ["Pembaruan kecil."],
    },
  },
  {
    date: "2026-12-09",
    title: {
      zh_cn: "美代与日鞠新增 893 张差分 · 全站性能深度重构",
      zh_tw: "美代與陽葵新增 893 張差分 · 全站效能深度重構",
      en: "893 New Miyo & Himari Sprites · Major Performance Overhaul",
      jp: "ミヨ・ヒマリ新規差分 893 枚追加・全サイト性能大幅最適化",
      kr: "미요·히마리 신규 차분 893장 추가 · 전체 성능 대폭 최적화",
      id: "893 Ekspresi Baru Miyo & Himari · Optimasi Performa Menyeluruh",
    },
    items: {
      zh_cn: [
        { text: "新增朽神「美代」182 张与「日鞠」711 张全新二创差分，全库总数更新至 69,299。", red: true },
        "全站加载提速与模块化重构：前端升级原生 ES Module 架构，更新日志、版权说明、路线详情、礼花音效、背景粒子及 ZIP 打包库全部改为按需懒加载；非首屏表情标签拆分为按需拉取（主索引体积直降 44%），并重压首屏小图与升级长缓存策略——首屏总传输最高直降 52.8%，首屏 JS 解析量减少 45.1%。",
        "自动语言切换升级：改为直接同步读取浏览器/系统语言（6 语自动匹配，未匹配默认英语），进站零网络阻塞且不再受 VPN/代理影响；顺手精修顶栏语言胶囊的尺寸与文字居中。",
        "移动端流畅度与大套图导出优化：批量 ZIP 升级为流式打包与复用画布池，大幅降低数百张大套图导出时的卡顿与内存峰值；修复手机/平板弹窗模糊泄漏、补齐渲染隔离、虚拟网格离屏中止废请求、礼花播完释放显存，并在弹窗打开时自动暂停后台画布渲染。",
        "圣诞互动专项提速与省电：新增日期门控加载器（非圣诞期免拉取圣诞脚本），道具贴图改为前 1.5 秒空窗期分片烘焙、仅在点中掉落物时才唤醒音频，切后台自动挂起音频引擎减少耗电。",
        "边缘接口与安全加固：修复边缘缓存与限流键配置、启用异步缓存写入，全面升级响应头缓存策略与严格 CSP 安全防护，提升点赞、下载计数与下载代理的稳定性。",
      ],
      zh_tw: [
        { text: "新增朽神「美代」182 張與「陽葵」711 張全新二創差分，全庫總數更新至 69,299。", red: true },
        "全站載入提速與模組化重構：前端升級原生 ES Module 架構，更新日誌、版權說明、路線詳情、禮花音效、背景粒子與 ZIP 打包庫全改為按需懶載入；非首屏表情標籤拆分按需拉取（主索引體積直降 44%），並重壓首屏小圖與升級長快取策略——首屏總傳輸最高直降 52.8%，首屏 JS 解析量減少 45.1%。",
        "自動語言切換升級：改為直接同步讀取瀏覽器／系統語言（6 語自動匹配，未匹配預設英語），進站零網路阻塞且不再受 VPN／代理影響；同步精修頂欄語言膠囊的尺寸與文字置中。",
        "行動端流暢度與大套圖匯出最佳化：批次 ZIP 升級為串流打包與複用畫布池，大幅降低數百張大套圖匯出時的卡頓與記憶體峰值；修復手機／平板彈窗模糊洩漏、補齊渲染隔離、虛擬網格離屏中止無效請求、禮花播完釋放顯存，並在彈窗開啟時自動暫停背景畫布渲染。",
        "聖誕互動專項提速與省電：新增日期門控載入器（非聖誕期免拉取聖誕腳本），道具貼圖改為前 1.5 秒空窗期分片烘焙、僅在點中掉落物時才喚醒音訊，切至背景自動掛起音訊引擎降低耗電。",
        "邊緣介面與安全加固：修復邊緣快取與限流鍵配置、啟用非同步快取寫入，全面升級回應標頭快取策略與嚴格 CSP 安全防護，提升按讚、下載計數與下載代理的穩定性。",
      ],
      en: [
        { text: "Added 182 new Miyo and 711 new Himari fan-crafted sprites (+893), bringing the archive total to 69,299.", red: true },
        "Major loading & modular architecture overhaul: split the frontend into native ES Modules so Changelog, Credits, CDN details, celebration effects, particles, and the ZIP engine all lazy-load on demand; split non-landing mood labels into an on-demand file (-44% main catalog size), re-compressed above-the-fold icons, and upgraded static caching — cutting initial wire transfer by up to 52.8% and initial JS parse by 45.1%.",
        "Zero-latency auto-language: switched from network IP lookup to synchronous browser/system language detection (6 languages with English fallback), eliminating startup blocking and VPN misdetection; refined the top-bar language pill sizing and alignment.",
        "Smoother mobile rendering & large-pack exports: upgraded batch ZIP exports to streaming ZipPassThrough with a reusable canvas pool to cut memory spikes and UI freezes on 700+ sprite sets; fixed mobile modal backdrop-blur leaks, restored paint containment, cancelled evicted thumbnail fetches, freed confetti GPU buffers on completion, and paused background canvas loops while modals are open.",
        "Seasonal Christmas FX optimizations: added a date-gated loader (0 seasonal scripts fetched outside December), deferred item sprite baking into the initial 1.5s snow window, initialized audio strictly on item click, and suspended the audio engine when backgrounded.",
        "Edge API & security hardening: fixed edge cache and rate-limit keys with non-blocking background cache writes, tightened request/response validation, and enabled strict CSP and HSTS headers for stronger reliability.",
      ],
      jp: [
        { text: "ミヨ 182 枚・ヒマリ 711 枚の新規ファン制作差分（計 893 枚）を追加し、総数 69,299 枚に更新。", red: true },
        "読み込み高速化＆ネイティブ ES Module 化：更新履歴・クレジット・回線詳細・紙吹雪演出・背景パーティクル・ZIP ライブラリをオンデマンド遅延読み込みに分離し、初期表示以外の表情タグも分割取得（メインカタログ -44%）・画像再最適化・長期キャッシュを導入。初回通信量を最大 52.8%、初期 JS 解析量を 45.1% 削減しました。",
        "言語自動判定を高速化：IP 通信による判定を廃止し、ブラウザ／OS 言語の同期読み取り（6 言語対応・未対応時は英語）に変更して起動遅延と VPN 誤判定を解消。ヘッダー言語バッジの配置も調整しました。",
        "モバイル描画＆大量 ZIP 書き出しの最適化：ZIP 生成をストリーミング化＋再利用キャンバスプール化し、数百枚規模の一括書き出し時のメモリ負荷とフリーズを軽減。モバイルのブラー漏れ修正、仮想グリッドの画面外リクエスト中止、紙吹雪終了時の GPU メモリ解放、モーダル表示中の背景描画一時停止を実施しました。",
        "クリスマス演出の省電力・高速化：12 月以外はスクリプトを取得しない日付ゲートを導入し、アイテム画像の事前描画を冒頭 1.5 秒へ分散。音声もアイテムクリック時のみ起動し、バックグラウンド移行時に自動一時停止します。",
        "エッジ API とセキュリティ強化：エッジキャッシュとレート制限キーの不具合を修正し、非同期キャッシュ書き込み・厳格な CSP／キャッシュヘッダーを整備して安定性を向上しました。",
      ],
      kr: [
        { text: "미요 182장·히마리 711장의 신규 2차 창작 차분(총 893장)을 추가하여 전체 69,299장으로 갱신.", red: true },
        "로딩 속도 대폭 개선 및 네이티브 ES Module 분리: 업데이트 기록·크레딧·CDN 상세·축하 효과·배경 파티클·ZIP 라이브러리를 필요 시 지연 로딩하도록 분리하고, 첫 화면 외 표정 라벨도 별도 지연 로드(메인 카탈로그 -44%) 및 이미지 재압축·장기 캐시를 적용해 초기 전송량을 최대 52.8%, 초기 JS 파싱량을 45.1% 줄였습니다.",
        "무지연 자동 언어 감지: 네트워크 IP 조회 대신 브라우저/시스템 언어를 동기식으로 읽어(6개 언어 지원, 기본 영어) 초기 차단과 VPN 오감지를 없앴으며, 상단 언어 배지 크기와 정렬을 다듬었습니다.",
        "모바일 부드러움 및 대용량 ZIP 내보내기 최적화: 스트리밍 ZIP 패키징과 재사용 캔버스 풀을 도입해 수백 장 일괄 내보내기 시 메모리 급증과 프리징을 크게 줄였습니다. 모바일 모달 블러 누수 수정, 가상 그리드 이탈 요청 취소, 폭죽 종료 시 GPU 메모리 해제, 모달 표시 중 배경 캔버스 일시 정지를 적용했습니다.",
        "크리스마스 효과 최적화 및 절전: 12월 외에는 시즌 스크립트를 불러오지 않는 날짜 게이트를 추가하고, 아이템 텍스처 베이킹을 초기 1.5초 구간으로 분산했으며, 오디오는 아이템 클릭 시에만 활성화하고 백그라운드 전환 시 자동 일시 정지합니다.",
        "엣지 API 및 보안 강화: 엣지 캐시·속도 제한 키 오류를 수정하고 비동기 캐시 쓰기와 엄격한 CSP·캐시 헤더를 적용해 좋아요·다운로드 카운터·프록시 안정성을 높였습니다.",
      ],
      id: [
        { text: "Menambahkan 182 gambar baru Miyo dan 711 gambar baru Himari (+893), menjadikan total arsip 69,299.", red: true },
        "Perombakan kecepatan muat & arsitektur ES Module: memisahkan Log Perubahan, Kredit, detail CDN, efek perayaan, partikel latar, dan pustaka ZIP agar dimuat sesuai kebutuhan; memisahkan label emosi non-utama (-44% ukuran katalog utama), mengompres ulang ikon awal, serta meningkatkan kebijakan cache sehingga transfer awal turun hingga 52,8% dan parsing JS awal berkurang 45,1%.",
        "Deteksi bahasa instan tanpa jaringan: beralih dari cek IP ke pembacaan sinkron bahasa browser/sistem (6 bahasa dengan fallback Inggris) agar tidak memblokir pemuatan awal maupun salah deteksi saat memakai VPN; merapikan ukuran dan posisi tombol bahasa di bilah atas.",
        "Kelancaran mobile & ekspor paket besar: memperbarui pembuatan ZIP ke mode streaming dengan pool kanvas guna ulang untuk menekan lonjakan memori pada paket ratusan gambar; memperbaiki kebocoran blur modal di mobile, membatalkan muatan grid di luar layar, membebaskan memori GPU konfeti setelah selesai, dan menjeda animasi latar saat modal terbuka.",
        "Optimasi efek musiman Natal: menambahkan pemuat berbasis tanggal (nol skrip Natal di luar Desember), menunda persiapan tekstur item ke jendela 1,5 detik pertama, mengaktifkan audio hanya saat item diklik, dan menjeda mesin audio otomatis saat tab tidak aktif.",
        "Penguatan API edge & keamanan: memperbaiki kunci cache edge dan pembatasan laju dengan penulisan cache asinkron, serta memperketat header CSP dan keamanan untuk kestabilan penghitung unduhan, suka, dan proxy.",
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
        "移除提示卡片与绿色关注卡左侧竖线，统一调整边角饰纹与细框样式。",
      ],
      zh_tw: [
        "桌面端改為「使用聲明—朽神 X 追蹤卡—AI 創作提示」置中三欄對稱排版，手機端將兩條藍色聲明合二為一。",
        "移除提示卡片與綠色追蹤卡左側直線，統一調整邊角飾紋與細框樣式。",
      ],
      en: [
        "Rearranged desktop notices into a centered 3-panel row (Credit left, X card center, AI note right) and merged both notices into one card on mobile.",
        "Replaced the left vertical accent bars with matching sharp corner borders, inset hairlines, and subtle watermark accents.",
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
    const latestTag = entry.date === latestIso ? '<span class="changelog-latest-tag">LATEST</span>' : "";
    return `
      <article class="changelog-entry${latestCls}">
        <div class="changelog-date" aria-hidden="true">
          <span class="cd-md">${escapeHtmlText(monthDay)}</span>
          <span class="cd-y">${escapeHtmlText(parts[0] || "")}</span>
        </div>
        <div class="changelog-body">
          <div class="changelog-entry-head">
            <strong class="changelog-entry-title">${escapeHtmlText(title)}</strong>
            ${latestTag}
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
