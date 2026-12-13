/* Lazy-loaded Credits & 3-Layer Disclaimer modal content renderer. */

export function renderCreditsModalHtml({ modalTab, catalog, getCreatorLinks, platformLabelHtml }) {
  const mtab = modalTab;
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
          ${catalog.creators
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
                  <img class="modal-creator-avatar" src="${c.avatar || "assets/creators/moetalk.jpg"}" alt="" width="32" height="32" loading="lazy" decoding="async" draggable="false" />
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
      <p>All 69,298 fan-made custom expression sprites belong to the 11 Chinese community creators listed below. This archive provides multi-language indexing and lossless WebP-to-PNG conversion solely to help global creators discover and credit their work.</p>
      <ul>
        <li><strong>Allowed:</strong> Non-commercial fan videos, YouTube/TikTok skits, MomoTalk stories, and community memes.</li>
        <li><strong>Prohibited:</strong> Commercial resale, paid asset packs, or training generative AI models without explicit permission from the original creators.</li>
        <li><strong>Creator Notice &amp; Removal:</strong> This archive is built purely out of appreciation to help share community creators' work. If hosting your sprites causes any inconvenience, concern, or copyright issue, we sincerely apologize — please contact me via X (Twitter) below and I will update credits or remove your work immediately.</li>
      </ul>
      <a class="maintainer-contact-card" href="https://x.com/cabal312512_" target="_blank" rel="noopener noreferrer">
        <img class="maintainer-avatar" src="assets/ui/maintainer.jpg" alt="@cabal312512_" width="36" height="36" loading="lazy" decoding="async" draggable="false" />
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
      <p>本站展示的 69,298 张非官方拓展差分均归下方 11 位社区原作者所有。本站仅提供公益性的多语言索引、海外浏览镜像与格式转换，旨在把国内大佬们的优秀差分分享给全球创作者。</p>
      <ul>
        <li><strong>允许用途：</strong>非盈利同人视频、小剧场、MomoTalk 剧情二创等。</li>
        <li><strong>禁止用途：</strong>严禁用于任何商业售卖、付费素材包转卖或用于 AI 模型训练。</li>
        <li><strong>作者联系与移除：</strong>本站纯粹出于对各位作者作品的喜爱而自发整理分享，绝无冒犯或商业意图。若本站的收录给您带来任何困扰、不适或侵权方面的顾虑，在此致以最诚挚的歉意；恳请随时通过下方推特（X）联系我，看到后必将在第一时间无条件配合修改署名或彻底撤下相关内容。</li>
      </ul>
      <a class="maintainer-contact-card" href="https://x.com/cabal312512_" target="_blank" rel="noopener noreferrer">
        <img class="maintainer-avatar" src="assets/ui/maintainer.jpg" alt="@cabal312512_" width="36" height="36" loading="lazy" decoding="async" draggable="false" />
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
      <p>収録されている 69,298 点の非公式カスタム表情差分は、下記の 11 名のコミュニティ制作者に帰属します。本サイトは多言語検索およびブラウザ上での PNG 変換を提供する非営利アーカイブです。</p>
      <ul>
        <li><strong>許可事項：</strong>非営利の二次創作動画・ストーリー作成・ミーム制作等。</li>
        <li><strong>禁止事項：</strong>商用再販、有料素材集としての配布、AI 学習データセットへの無断利用を固く禁じます。</li>
        <li><strong>掲載修正・削除のご連絡：</strong>本サイトは制作者様への敬意と非営利ファン活動の一環として運営しており、権利侵害の意図は一切ございません。万が一、掲載によりご迷惑や不利益、著作権上の懸念をおかけしておりましたら心より深くお詫び申し上げます。大変お手数ですが下記の X (Twitter) よりご連絡いただければ、確認次第ただちに表記修正または掲載削除いたします。</li>
      </ul>
      <a class="maintainer-contact-card" href="https://x.com/cabal312512_" target="_blank" rel="noopener noreferrer">
        <img class="maintainer-avatar" src="assets/ui/maintainer.jpg" alt="@cabal312512_" width="36" height="36" loading="lazy" decoding="async" draggable="false" />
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
      <p>본 아카이브에 수록된 69,298점의 비공식 확장 표정 차분은 아래 11명의 커뮤니티 제작자분들께 권리가 있습니다. 본 사이트는 다국어 검색과 브라우저 내 무손실 PNG 변환을 지원하는 비영리 팬 아카이브입니다.</p>
      <ul>
        <li><strong>허용 범위:</strong> 비영리 팬 영상, 스킷, 모모톡 스토리 창작 등 비상업적 팬 활동.</li>
        <li><strong>금지 사항:</strong> 상업적 판매, 유료 리소스 팩 재배포 및 생성형 AI 학습 데이터로의 무단 사용을 엄격히 금지합니다.</li>
        <li><strong>원작자 문의 및 삭제 안내:</strong> 본 사이트는 오직 제작자분들의 작품을 향한 애정과 존경에서 자발적으로 정리한 공간이며, 결코 권리를 침해하거나 상업적으로 이용할 의도가 없습니다. 만약 수록으로 인해 조금이라도 불편함이나 피해, 저작권 관련 우려를 끼쳤다면 진심으로 사과드립니다. 아래 X(트위터)로 편하게 연락해 주시면 확인 즉시 무조건 출처 수정 또는 즉시 삭제 조치하겠습니다.</li>
      </ul>
      <a class="maintainer-contact-card" href="https://x.com/cabal312512_" target="_blank" rel="noopener noreferrer">
        <img class="maintainer-avatar" src="assets/ui/maintainer.jpg" alt="@cabal312512_" width="36" height="36" loading="lazy" decoding="async" draggable="false" />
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
      <p>Seluruh 69,298 gambar ekspresi kustom buatan penggemar ini merupakan hak cipta 11 kreator komunitas Tiongkok yang tercantum di bawah. Arsip non-profit ini menyediakan pencarian multibahasa dan konversi WebP ke PNG lossless semata-mata untuk membantu kreator global menemukan dan mencantumkan kredit karya mereka dengan benar.</p>
      <ul>
        <li><strong>Diperbolehkan:</strong> Video fan non-komersial, konten YouTube/TikTok, cerita MomoTalk, dan meme komunitas.</li>
        <li><strong>Dilarang:</strong> Penjualan ulang komersial, distribusi paket aset berbayar, atau pelatihan model AI generatif tanpa izin tertulis dari kreator aslinya.</li>
        <li><strong>Permintaan Koreksi &amp; Penghapusan:</strong> Arsip ini dibuat murni atas rasa hormat terhadap karya para kreator tanpa niat melanggar hak apa pun. Apabila penayangan karya Anda menimbulkan ketidaknyamanan atau kekhawatiran hak cipta, kami memohon maaf sebesar-besarnya — silakan hubungi saya melalui X (Twitter) di bawah dan kami akan segera memperbarui kredit atau menghapusnya tanpa syarat.</li>
      </ul>
      <a class="maintainer-contact-card" href="https://x.com/cabal312512_" target="_blank" rel="noopener noreferrer">
        <img class="maintainer-avatar" src="assets/ui/maintainer.jpg" alt="@cabal312512_" width="36" height="36" loading="lazy" decoding="async" draggable="false" />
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

  return `
    ${sections[mtab] || sections.en}
    <div class="modal-section">
      <h3>${catalog.creators.length} Community Creators (${catalog.meta.totalSprites.toLocaleString()} Sprites)</h3>
      ${creatorsTable}
    </div>`;
}
