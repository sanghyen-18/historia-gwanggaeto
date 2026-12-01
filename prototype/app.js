/* Historia 스토리보드용 프로토타입 — 화면 33개. 주소: index.html#화면코드  (예: #L-04)
   ?cap=1 을 붙이면 애니메이션을 마지막 상태로 고정(캡처용) */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = 'assets/img/';
const CAP = /[?&]cap=1/.test(location.search);
if (CAP) document.documentElement.classList.add('cap');
const wait = (ms) => new Promise((r) => setTimeout(r, CAP ? 0 : ms));

/* ---------- 공통 조각 ---------- */
const NAV = [['learn', '학습공간', 'W-01'], ['act', '활동마당', 'M-01'], ['dex', '역사도감', 'D-01'], ['notice', '알림마당', 'N-01'], ['res', '자료마당', 'K-01']];
const NAVKEY = { learn: 'learn', map: 'act', board: 'act', dex: 'dex', feed: 'notice', notice: 'notice', res: 'res' };
const ICO_SCH = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
const ICO_MENU = `<svg viewBox="0 0 24 24" fill="#fff">${[5, 12, 19].map((y) => [5, 12, 19].map((x) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')).join('')}</svg>`;
const header = (on, tr = false) => `
<header class="hd${tr ? ' tr' : ''}">
  <a class="logo" href="#H-01"><img src="${IMG}logo.png" alt="Historia"></a>
  <nav>${NAV.map(([k, t, h]) => `<a href="#${h}" class="${k === (NAVKEY[on] || on) ? 'on' : ''}">${t}</a>`).join('')}</nav>
  <div class="right">
    <div class="prog">전체 진행률 <span class="bar"><i style="width:83%"></i></span><b>83%</b></div>
    <div class="me"><img src="${IMG}av_face.jpg" alt="">하늘</div>
    <a class="mode" href="../index.html">학생용 · 모드 전환</a>
  </div>
  <a class="sq s" href="#N-01" aria-label="검색">${ICO_SCH}</a><a class="sq m" href="#H-02" aria-label="전체 메뉴">${ICO_MENU}</a>
</header>`;
/* 공통: 오른쪽 빠른 메뉴 · 푸터 · 하위 페이지 틀 */
const qbar = () => `<div class="qbar"><div class="t">빠른<br>메뉴</div><a href="#H-02">오늘의 학습</a><a href="#M-01">땅따먹기</a><a href="#D-01">역사도감</a><a href="#P-01">게시판</a><a class="o" href="#C-01">AI 챗봇</a><a class="qtop" href="javascript:scrollTo({top:0,behavior:'smooth'})">TOP ↑</a></div>`;
const footer = () => `<footer class="sitefoot"><img src="${IMG}logo.png" alt="Historia"><span><b>Historia</b> · 중학교 역사② 삼국 시대 원격 학습 플랫폼</span><span>원격교육론 팀 프로젝트 프로토타입</span><span class="r">개인정보처리방침 · 이용 안내</span></footer>`;
const subPage = ({ on, img, kick, en, title, lnb, cur, body }) => `${header(on)}
  <div class="subv"><img src="${IMG}${img}" alt=""><div class="t"><small>${kick}</small><h1><b>Historia</b> ${en}</h1></div></div>
  <div class="subw">
    <aside class="lnb"><div class="h">${kick}</div>${lnb.map(([t, h]) => `<a href="#${h}" class="${t === cur ? 'on' : ''}">${t}</a>`).join('')}</aside>
    <div class="cont"><div class="ttl"><h2>${cur}</h2><div class="bc">홈 <i>›</i> ${kick} <i>›</i> <b>${cur}</b></div></div>${body}</div>
  </div>${footer()}${qbar()}`;
const theader = (on) => `
<header class="hd teacher">
  <a class="logo" href="#T-01"><img src="${IMG}logo.png" alt="Historia" style="display:inline;height:26px"><span class="tbadge">교사용</span></a>
  <nav>${[['dash', '학습 통계', 'T-01'], ['stu', '학생별 현황', 'T-02'], ['fb', '자기성찰 피드백', 'T-03'], ['b', '게시판 관리', 'P-01']].map(([k, t, h]) => `<a href="#${h}" class="${k === on ? 'on' : ''}">${t}</a>`).join('')}</nav>
  <div class="right"><span>3학년 2반 · 24명</span><a class="mode" href="../index.html">교사용 · 모드 전환</a><div class="me"><img src="${IMG}teacher-face.jpg" alt="" style="border-color:var(--ink)">김 선생님</div></div>
</header>`;
const fab = () => `<button class="fab" onclick="location.hash='C-01'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>AI 챗봇</button>`;
const ph = (name, cls = '') => `<div class="ph-person ${cls}"><span class="lb">${name} 일러스트 자리</span><svg viewBox="0 0 120 120"><path fill="#9c8656" d="M60 18l7 10 9-8 2 12H42l2-12 9 8z"/><circle cx="60" cy="48" r="16" fill="#9c8656"/><path fill="#9c8656" d="M22 120c2-28 18-44 38-44s36 16 38 44z"/></svg></div>`;
const guideAv = `${IMG}guide-face.jpg`;
/* ---------- 아바타 (0차시에 만든 캐릭터) ---------- */

let HQ = new URLSearchParams(location.search);
const qp = (k) => HQ.get(k);

/* ---------- 지도 ---------- */
const GATES = ['황산벌', '사비', '기벌포'];
function mapSVG({ gates = GATES, own = 'all', fillAnim = [], labels = true, vb = '430 330 1080 780', allOwn = false } = {}) {
  const M = window.MAP;
  const rs = M.regions.map((r) => {
    const isGate = gates.includes(r.name) && !allOwn;
    const cls = ['rg', isGate ? 'gate keep-blink' : 'own', fillAnim.includes(r.name) ? 'fill' : ''].join(' ');
    return `<path class="${cls}" data-n="${r.name}" d="${r.d}"/>`;
  }).join('');
  const show = ['평양', '국내성', '한성', '경주', '매소성', '관산성', '고령', '김해', '요동성', '하슬라', '영산강', '완산', '국원성'];
  const lb = labels ? M.regions.filter((r) => show.includes(r.name) && !GATES.includes(r.name)).map((r) => `<circle cx="${r.cx}" cy="${r.cy}" r="3.5" fill="#6b5200" opacity=".55"/><text class="mlbl" x="${r.cx + 7}" y="${r.cy + 4}">${r.name}</text>`).join('') : '';
  const gs = allOwn ? '' : M.regions.filter((r) => gates.includes(r.name)).map((r) => {
    const off = { '사비': [-62, -14], '황산벌': [16, 6], '기벌포': [-70, 24] }[r.name];
    return `<g class="gstar" data-gate="${r.name}" onclick="location.hash='${{ '황산벌': 'M-02', '사비': 'M-03', '기벌포': 'M-04' }[r.name]}'">
      <circle class="halo" cx="${r.cx}" cy="${r.cy}" r="9"/><circle cx="${r.cx}" cy="${r.cy}" r="9" fill="#fff" stroke="#d79b00" stroke-width="2.5"/>
      <text x="${r.cx}" y="${r.cy + 4.5}" text-anchor="middle" font-size="12" fill="#d79b00" font-weight="900">★</text>
      <text class="mlbl" x="${r.cx + off[0]}" y="${r.cy + off[1]}" style="font-size:14px;fill:#8a6500">${r.name}</text></g>`;
  }).join('');
  const sea = Object.entries(M.labels).filter(([k]) => k === '황해' || k === '동해').map(([k, [x, y]]) => `<text class="sea" x="${x}" y="${y}" text-anchor="middle">${k}</text>`).join('');
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice"><rect x="0" y="0" width="${M.w}" height="${M.h}" fill="#e6edf3"/><path class="ctx" d="${M.context}"/>${sea}${rs}${lb}${gs}</svg>`;
}
const ph3 = (i, st = '') => `<i style="background-image:url(${IMG}${i === 0 ? 'av_face' : 'cut' + (i % 3 + 1)}.jpg);${st}"></i>`;
const mapPanel = (extra = {}) => {
  const n = extra.n ?? 21, cuts = extra.cuts ?? 5;
  const cutImgs = ['cut1', 'cut2', 'cut3', 'cut1', 'cut2', 'cut3'];
  return `<aside class="panel">
    <div class="pcard sel a-up"><div class="lb">선택한 나라</div><div class="big" style="display:flex;align-items:center;gap:10px"><span class="dot" style="width:14px;height:14px;color:var(--silla)"></span>신라</div><div class="lb" style="margin-top:4px">1차시에 경주에서 출발했어요</div></div>
    <div class="pcard a-up d1"><div class="lb">정복한 지역</div><div class="big">${n} <small>/ 24</small></div><div class="pbar"><i style="width:${n / 24 * 100}%"></i></div><div class="lb" style="margin-top:8px;display:flex;gap:12px"><span>● 정복</span><span>○ 미정복</span><span style="color:#8a6500">★ 통일 관문</span></div></div>
    <div class="pcard a-up d2"><div class="grid2"><div><div class="lb">정답률(첫 시도)</div><div class="big" style="font-size:24px">85%</div></div><div><div class="lb">학급 순위 🔒</div><div class="big" style="font-size:24px">3위 <small style="font-size:14px">/ 24명</small></div></div></div><div class="lb" style="margin-top:6px">순위는 나만 볼 수 있어요 · 상위 5명만 공개</div></div>
    <div class="pcard a-up d3"><div style="display:flex;justify-content:space-between" class="lb"><span>모은 인생네컷</span><b style="color:var(--ink)">${cuts} / 6</b></div>
      <div class="cuts">${cutImgs.map((c, i) => i < cuts ? `<div style="background-image:url(${IMG}${c}.jpg)"></div>` : `<div class="empty">통일 관문을<br>정복하면<br>열려요</div>`).join('')}</div></div>
  </aside>`;
};

/* ---------- 화면들 ---------- */
const S = {};

/* 01 홈 히어로 */
const FEATS = [
  ['01 · 대화형 스토리', '역사 인물과 직접 대화해요', '김춘추, 계백, 연개소문을 만나 선택지를 고르면 이야기가 갈라져요. 틀린 선택을 하면 시간 안내인이 역사가 바뀌려 한다고 알려 줘요.', ['나라 하나를 골라 끝까지', '선택형 대화', '즉시 피드백'], 'l04'],
  ['02 · 땅따먹기 복습 지도', '퀴즈를 맞히면 내 나라가 넓어져요', '1차시에 고른 나라로 지도를 칠해요. 통일 관문을 정복하면 포즈를 골라 역사 인물과 인생네컷을 찍어요.', ['퀴즈 24지역', '통일 관문 3곳', '인생네컷 포즈 선택'], 'm03'],
  ['03 · 팀 대항 보드게임', '실시간 수업에서 팀과 함께 굴려요', '팀 말이 주사위만큼 판 위를 달려요. 실시간 쌍방향 수업이 시작되면 열리고, 땅마다 퀴즈를 맞혀 차지해요.', ['팀 대항', '팀 마이크·채팅', '수업 시작 시 열림'], 'b02'],
  ['04 · 게시판', '인생네컷과 스토리 장면을 꾸며 올려요'.replace(' 올려요', '요'), '모은 인생네컷과 스토리 캡처를 불러와 이모지 스티커로 꾸미고, 해시태그를 달아 친구들과 나눠요.', ['인생네컷 연동', '스토리 캡처', '이모지 스티커'], 'p02']
];

/* ---------- 알림마당 · 자료마당 · 차시별 학습 (홈페이지 디자인 하위 페이지) ---------- */
const NOTICES = [
  ['공지', '6차시 팀 대항 보드게임 실시간 수업 안내', '담당 교사', '2026-11-30', 128, '수업이 시작되면 보드게임이 열려요. 팀 대기실에서 준비 완료를 눌러 주세요.', '수업 공지'],
  ['공지', '0차시 오리엔테이션 및 아바타 만들기 안내', '담당 교사', '2026-10-19', 203, '처음 로그인하면 아바타를 먼저 만들어요. 아바타는 보드게임 말로도 쓰여요.', '수업 공지'],
  [10, '땅따먹기 관문 정복 시 인생네컷 지급', '담당 교사', '2026-11-27', 96, '관문을 정복할 때마다 포즈를 골라 인생네컷을 받을 수 있어요.', '활동 안내'],
  [9, '역사도감에 유물·유적 항목이 추가되었어요', '운영자', '2026-11-25', 87, '광개토대왕릉비, 칠지도, 북한산 순수비를 도감에서 볼 수 있어요.', '도감 소식'],
  [8, '주 1차시 학습 권장 및 지각 제출 기록 안내', '담당 교사', '2026-11-24', 74, '', '수업 공지'],
  [7, '땅따먹기 순위 공개 범위 안내 (상위 5명만 공개)', '담당 교사', '2026-11-20', 65, '', '활동 안내'],
  [6, '게시판 이용 수칙 안내', '운영자', '2026-11-18', 58, '', '게시판'],
  [5, 'AI 챗봇 질문 예시 및 이용 방법', '운영자', '2026-11-17', 51, '', '이용 안내'],
];
S['H-01'] = {
  nav: '', html: () => `${header('', true)}
  <section class="hero" id="hero"><div class="stick">
    <img class="poster" src="${IMG}hero-poster.jpg" alt="">
    <video id="hv" muted playsinline preload="auto"></video>
    <div class="shade"></div>
    <div class="chap"><span data-c="0">고구려의 기상</span><span data-c="1">세 나라와 가야</span><span data-c="2">선택의 순간</span><span data-c="3">시간 여행 시작</span></div>
    <div class="hcap" data-i="0"><small>중학교 3학년 역사② · 삼국 시대 시간 여행</small>1,600년 전, 이 땅에는<br>세 나라가 있었다.</div>
    <div class="hcap" data-i="1">고구려, 백제, 신라.<br>그리고 가야.</div>
    <div class="hcap" data-i="2">그들의 선택이<br>지금의 우리를 만들었다.</div>
    <div class="hcap" data-i="3">시간 여행자여,<br>역사를 지켜 줘.</div>
    <div class="cta"><a class="btn o" href="#H-02">시간 여행 시작하기 →</a><a class="btn w" href="#A-01">0차시 · 아바타 만들기</a></div>
    <div class="hint">SCROLL<i></i></div>
    <div class="bar" id="hbar"></div>
  </div></section>
  <section class="hsec today-sec">
    <div class="tl">
      <div class="row"><h2 class="hst">Today <b>Historia</b></h2><div class="htabs"><span class="on">이야기</span><span>활동</span><span>도감</span></div></div>
      <div class="feat2">
        <a class="big" href="#L-01"><img src="${IMG}hwangsan.jpg" alt=""><span class="chip">백제편 · 대화형 스토리</span><h3>황산벌의 결사대, 계백과 김유신의 마지막 결전</h3><p>660년 황산벌로 들어가 인물들의 선택을 직접 골라 보세요. 실제 역사와 다른 선택을 하면 시간 안내인이 다시 길을 알려 줘요.</p></a>
        <div class="sm">
          <a class="c" href="#L-02"><img src="${IMG}palace.jpg" alt=""><h4>김춘추의 외교, 나당 동맹의 시작</h4><span>학습공간 · 이야기</span></a>
          <a class="c" href="#D-01"><img src="${IMG}stele.jpg" alt="" style="object-fit:contain;background:#f6f1e6"><h4>역사도감 · 광개토대왕릉비</h4><span>역사도감 · 유물·유적</span></a>
        </div>
      </div>
    </div>
    <aside class="hpanel">
      <h2 class="hst"><b>Historia</b> 인물</h2>
      <div class="who"><img src="${IMG}kimchunchu.jpg" alt="김춘추"><div><small>신라 · 태종 무열왕</small><h4>김춘추</h4><q>"그대라면 이 나라를 지키기 위해 누구와 손을 잡겠는가?"</q></div></div>
      <p class="more">대화형 스토리에서 김춘추에게 직접 답해 보세요.<br>고른 답에 따라 다음 장면이 달라져요.</p>
      <a class="btn line-w" href="#L-01">이야기 고르기 →</a>
    </aside>
  </section>
  <section class="hsec val-sec">
    <img class="hside l" src="${IMG}crown.jpg" alt=""><img class="hside r" src="${IMG}chiljido.jpg" alt="">
    <div class="bigw"><span>삼</span><span>국</span><span>통</span><span>일</span></div>
    <p class="vsub">고구려 · 백제 · 신라, 세 나라의 선택을 따라가며 통일의 과정을 스스로 정리하는 역사 수업</p>
    <div class="stats">
      <div><b>6<small>차시</small></b><p>삼국 시대 학습</p><span>0차시 오리엔테이션 별도</span></div>
      <div><b>3<small>국</small></b><p>고구려 · 백제 · 신라</p><span>나라 하나를 골라 끝까지</span></div>
      <div><b>660<small>년</small></b><p>백제 멸망</p><span>황산벌 전투 이야기</span></div>
      <div><b>676<small>년</small></b><p>삼국 통일 완성</p><span>나당 전쟁 마무리</span></div>
    </div>
  </section>
  <section class="hsec air-sec">
    <div class="row"><h2 class="hst"><b>Historia</b> On Air</h2><div class="links"><span>기능 영상</span><span>·</span><span>마우스를 올리면 재생돼요</span></div></div>
    <div class="cards">${FEATS.map(([no, t, d, tags, clip]) => `<div class="k"><b>${no.split(' · ')[1]}</b><div class="th"><video data-src="assets/clips/${clip}.mp4" poster="assets/clips/${clip}.jpg" muted loop playsinline></video><span class="pl">▶</span></div><p>${t}</p><small>${d}</small></div>`).join('')}</div>
  </section>
  <section class="split">
    <div class="a"><img src="${IMG}cut2.jpg" alt=""><h4>관문마다 받은 인생네컷으로<br>나만의 역사 앨범을 만들어 보세요.</h4><a class="btn2" href="#P-01">게시판 바로가기</a></div>
    <div class="b"><h4>궁금한 역사, AI 챗봇에게 물어보세요.</h4><div class="in"><span>예) 나당 동맹은 왜 맺어졌나요?</span><a href="#C-01">질문하기</a></div></div>
  </section>
  <section class="hsec nt-sec">
    <div class="row"><h2 class="hst"><b>Historia</b> Notice</h2><div class="ntabs"><span class="on">전체</span><span>수업</span><span>활동</span><span>도감</span></div></div>
    <div class="ngrid">${NOTICES.slice(0, 4).map(([n, t, w, d, , desc, cat]) => `<a href="#N-01"><b>${t}</b><p>${desc}</p><span>${cat} · ${d}</span></a>`).join('')}</div>
    <h2 class="hst sm2"><b>Historia</b> Service</h2>
    <div class="svc">
      <div class="open"><img src="${IMG}palace.jpg" alt=""><h4>학습공간</h4><ul><li><a href="#H-02">오늘의 학습 안내</a></li><li><a href="#L-01">이야기 고르기</a></li><li><a href="#W-01">차시별 학습</a></li><li><a href="#L-02">대화형 스토리</a></li><li><a href="#R-01">자기성찰 작성</a></li><li><a href="#A-01">내 아바타 꾸미기</a></li></ul></div>
      ${[['M-01', 'gwanggaeto', '땅따먹기'], ['B-00', 'hwangsan', '보드게임'], ['D-01', 'stele', '역사도감'], ['P-01', 'cut2', '게시판'], ['C-01', 'guide', 'AI챗봇']].map(([h, im, t]) => `<a class="v" href="#${h}"><img src="${IMG}${im}.jpg" alt=""><span>${t}</span></a>`).join('')}
    </div>
  </section>
  ${footer()}${qbar()}
</section>`,
  init() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add('in'); const vd = e.target.querySelector('video'); if (vd && !CAP) { if (!vd.src) vd.src = vd.dataset.src; vd.play().catch(() => {}); } }), { threshold: .25 });
    $$('.cards .k').forEach((k) => { const vd = k.querySelector('video'); k.onmouseenter = () => { if (CAP) return; if (!vd.src) vd.src = vd.dataset.src; vd.play().catch(() => {}); k.classList.add('play'); }; k.onmouseleave = () => { vd.pause(); k.classList.remove('play'); }; });
    $$('.hsec').forEach((r) => io.observe(r));
    const v = $('#hv'), hero = $('#hero');
    // 영상 전체를 Blob으로 받아 두면 서버가 Range 요청을 지원하지 않아도 스크롤 탐색이 부드러워요
    fetch('assets/hero-720.mp4').then((r) => r.ok ? r : fetch('../assets/hero-720.mp4')).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then((b) => { v.src = URL.createObjectURL(b); }).catch(() => { v.src = 'assets/hero-720.mp4'; });
    let target = 0, cur = 0, dur = 0;
    v.addEventListener('loadedmetadata', () => { dur = v.duration; });
    const ranges = [[0, .22], [.25, .5], [.53, .78], [.82, 1.01]];
    const set = (p) => {
      $$('.hero .hcap').forEach((c, i) => c.classList.toggle('on', p >= ranges[i][0] && p < ranges[i][1]));
      $$('.hero .chap span').forEach((c, i) => c.classList.toggle('on', p >= ranges[i][0] && p < ranges[i][1]));
      $('.hero .cta').classList.toggle('on', p > .82);
      $('#hbar').style.width = (p * 100) + '%';
    };
    const prog = () => { const r = hero.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); };
    const forced = qp('p');
    if (forced != null) { const p = +forced; set(p); const go = () => { v.currentTime = p * (v.duration || 1) * .999; }; v.readyState >= 1 ? go() : v.addEventListener('loadedmetadata', go); return; }
    const loop = () => {
      if (!document.body.contains(v)) return;
      target = prog(); cur += (target - cur) * .12;
      if (dur) { const t = cur * dur * .999; if (Math.abs(v.currentTime - t) > .02) v.currentTime = t; }
      set(cur); requestAnimationFrame(loop);
    };
    loop();
  }
};

/* 00 아바타 만들기 (0차시) */
const AVOUT = ['교복', '니트 조끼', '후드티', '데님 재킷', '한복', '트레이닝복'];
const AVPRE = { g: { 0: 'avm_g_uni', 1: 'avm_g_knit' }, b: { 4: 'avm_b_hanbok' } };
const AVHAIR = { g: ['긴 웨이브', '단발', '포니테일', '숏컷', '긴 생머리', '똥머리'], b: ['곱슬 짧은 머리'] };
const HCOL = ['#2f2f33', '#3f2c24', '#6b4a33', '#8a5a35', '#b08a6a', '#d6b996'];
const TABS = [['face', '얼굴', '<circle cx="12" cy="12" r="8.5"/><path d="M9 14.5c1.6 1.4 4.4 1.4 6 0"/>'], ['hair', '헤어', '<path d="M5 19c-1-6 1-13 7-13s8 7 7 13M8 10c2 1 6 1 8-2"/>'], ['outfit', '의상', '<path d="M8 4l-4 3 2 4 2-1v10h8V10l2 1 2-4-4-3c-1 2-2.5 3-4 3S9 6 8 4z"/>'], ['acc', '소품', '<circle cx="7" cy="13" r="3.5"/><circle cx="17" cy="13" r="3.5"/><path d="M10.5 13h3"/>'], ['emo', '표정', '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1.8 2 5.2 2 7 0M9 9.5h.01M15 9.5h.01"/>']];
S['A-01'] = {
  html: () => `${header('')}<div class="page avpage">
    <div class="a-up"><span class="pill dark">0차시 · 오리엔테이션</span></div>
    <h1 class="h1 a-up d1" style="margin-top:10px">시간 여행에 함께할 내 아바타를 만들어요</h1>
    <p class="sub a-up d1">나만의 아바타를 꾸미고, 이름을 정해요.</p>
    <div class="avmk">
      <div class="avpv a-up d2"><span class="pvtag">미리보기</span><img id="avbig" src="${IMG}avm_g_knit.jpg" alt="아바타 미리보기"><div class="rot"><button aria-label="왼쪽으로 돌리기">↺</button><button aria-label="오른쪽으로 돌리기">↻</button></div><div class="pvnm" id="avnk">하늘</div></div>
      <div class="avpanel a-up d3">
        <div class="base"><b>기본 아바타</b><button class="on" data-c="g">여자<i>✓</i></button><button data-c="b">남자<i>✓</i></button></div>
        <div class="avtabs">${TABS.map(([k, t, ic]) => `<button data-t="${k}" class="${k === 'outfit' ? 'on' : ''}"><svg viewBox="0 0 24 24">${ic}</svg>${t}</button>`).join('')}</div>
        <div class="avbody" id="avbody"></div>
        <div class="nmrow"><b>이름</b><div class="nmin"><input id="nk" value="하늘" maxlength="8" placeholder="실명이나 닉네임"><span id="nkc">2/8</span></div></div>
        <p class="nmnote">실명이나 닉네임 모두 쓸 수 있어요 · 게시판·보드게임·교사 화면에 이 이름으로 표시돼요</p>
        <div class="avbtns"><button class="btn line" id="avreset">초기화</button><a class="btn green" href="#H-02">아바타 저장</a></div>
      </div>
    </div></div>${fab()}`,
  init() {
    const st = { c: 'g', tab: 'outfit', out: 1, hair: 0, hc: 3, skin: 1, acc: 0, emo: 0 };
    const pv = () => { const k = (AVPRE[st.c] || {})[st.out]; if (k) { const im = $('#avbig'); if (!im.src.endsWith(k + '.jpg')) { im.classList.remove('pop'); void im.offsetWidth; im.src = IMG + k + '.jpg'; im.classList.add('pop'); } } };
    const tile = (img, t, on, attr) => `<button class="tile ${on ? 'on' : ''}" ${attr}>${img ? `<img src="${IMG}${img}.jpg" alt="">` : ''}<span>${t}</span><i>✓</i></button>`;
    const body = () => {
      const c = st.c, b = $('#avbody');
      if (st.tab === 'outfit') b.innerHTML = `<h4>의상 선택</h4><div class="tgrid3">${AVOUT.map((t, i) => tile(`avo_${c}${i}`, t, st.out === i, `data-o="${i}"`)).join('')}</div>`;
      else if (st.tab === 'hair') b.innerHTML = `<h4>헤어스타일</h4><div class="tgrid3 hair">${AVHAIR[c].map((t, i) => tile(`avh_${c}${i}`, t, st.hair === i, `data-h="${i}"`)).join('')}</div><div class="colrow"><b>머리 색상</b>${HCOL.map((x, i) => `<button class="sw2 ${st.hc === i ? 'on' : ''}" data-hc="${i}" style="background:${x}"></button>`).join('')}</div>`;
      else if (st.tab === 'face') b.innerHTML = `<h4>피부 톤</h4><div class="colrow">${['#f8e1cf', '#f1d1b5', '#e5bb97', '#d09f78', '#a97856'].map((x, i) => `<button class="sw2 ${st.skin === i ? 'on' : ''}" data-sk="${i}" style="background:${x}"></button>`).join('')}</div><h4 style="margin-top:18px">눈 모양</h4><div class="chips2">${['동그란 눈', '반달 눈', '또렷한 눈', '처진 눈'].map((t, i) => `<button class="${i === 0 ? 'on' : ''}">${t}</button>`).join('')}</div>`;
      else if (st.tab === 'acc') b.innerHTML = `<h4>소품 선택</h4><div class="chips2 big">${[['🚫', '없음'], ['👓', '안경'], ['🎀', '머리핀'], ['🧢', '모자'], ['🎒', '책가방'], ['⏳', '모래시계']].map(([e, t], i) => `<button class="${st.acc === i ? 'on' : ''}" data-a="${i}"><em>${e}</em>${t}</button>`).join('')}</div>`;
      else b.innerHTML = `<h4>표정 선택</h4><div class="chips2 big">${[['🙂', '미소'], ['😄', '활짝'], ['😉', '윙크'], ['😮', '놀람']].map(([e, t], i) => `<button class="${st.emo === i ? 'on' : ''}" data-e="${i}"><em>${e}</em>${t}</button>`).join('')}</div>`;
      $$('[data-o]', b).forEach((x) => x.onclick = () => { st.out = +x.dataset.o; body(); pv(); });
      $$('[data-h]', b).forEach((x) => x.onclick = () => { st.hair = +x.dataset.h; body(); });
      $$('[data-hc]', b).forEach((x) => x.onclick = () => { st.hc = +x.dataset.hc; body(); });
      $$('[data-sk]', b).forEach((x) => x.onclick = () => { st.skin = +x.dataset.sk; body(); });
      $$('[data-a]', b).forEach((x) => x.onclick = () => { st.acc = +x.dataset.a; body(); });
      $$('[data-e]', b).forEach((x) => x.onclick = () => { st.emo = +x.dataset.e; body(); });
      $$('.chips2:not(.big) button', b).forEach((x) => x.onclick = () => $$('.chips2 button', b).forEach((y) => y.classList.toggle('on', y === x)));
    };
    $$('.avtabs button').forEach((x) => x.onclick = () => { st.tab = x.dataset.t; $$('.avtabs button').forEach((y) => y.classList.toggle('on', y === x)); body(); });
    $$('.base button').forEach((x) => x.onclick = () => { st.c = x.dataset.c; st.out = st.c === 'g' ? 1 : 4; st.hair = 0; $$('.base button').forEach((y) => y.classList.toggle('on', y === x)); body(); pv(); });
    $('#nk').oninput = (e) => { $('#avnk').textContent = e.target.value || '이름'; $('#nkc').textContent = `${e.target.value.length}/8`; };
    $('#avreset').onclick = () => { $$('.base button')[0].click(); $$('.avtabs button')[2].click(); };
    body(); if (qp('t')) $(`.avtabs [data-t="${qp('t')}"]`).click(); if (qp('c') === 'b') $$('.base button')[1].click();
    window.__demoAvatar = async () => { const tb = (k) => $(`.avtabs [data-t="${k}"]`).click(); $$('[data-o]')[0].click(); await wait(1100); $$('[data-o]')[1].click(); await wait(900); tb('hair'); await wait(800); $$('[data-h]')[2].click(); await wait(500); $$('[data-hc]')[1].click(); await wait(700); tb('outfit'); await wait(500); $$('.base button')[1].click(); await wait(1300); $$('.base button')[0].click(); await wait(700); };
  }
};

/* 02 오늘의 학습 */
const WEEKS = [['0차시', '아바타 만들기', '10/19', '완료', ''], ['1차시', '삼국과 가야의 형성', '10/26', '완료', ''], ['2차시', '중앙 집권 체제의 정비', '11/2', '완료', ''], ['3차시', '백제·고구려의 세력 확대', '11/9', '지각 제출', 'late'], ['4차시', '새로운 강자 신라', '11/16', '완료', ''], ['5차시', '수·당과 고구려', '11/23', '완료', ''], ['6차시', '삼국 통일의 과정', '11/30', '오늘 · 실시간', 'now']];
S['H-02'] = {
  html: () => `${header('')}
  <div class="page">
    <div class="a-up"><span class="pill dark">6차시 · 실시간 쌍방향 수업 · 11월 30일(월)</span></div>
    <h1 class="h1 a-up d1" style="margin-top:12px">하늘 님, 오늘은 마지막 여행이에요</h1>
    <p class="sub a-up d2">지금까지 1~5차시를 모두 마쳤어요. 오늘은 삼국 통일의 과정을 정리하고 삼국 시대 전체를 복습해요.</p>
    <div class="today">
      <div class="lesson a-up d2">
        <img class="bg" src="${IMG}hwangsan.jpg" alt="">
        <span class="pill" style="background:rgba(255,255,255,.14);color:#fff">오늘의 차시</span>
        <h2 style="font-size:28px;font-weight:900;margin-top:12px;letter-spacing:-.03em">삼국 통일의 과정 – 마지막 복습</h2>
        <p style="opacity:.75;margin-top:6px;font-size:14px">648년 나당 동맹부터 676년 삼국 통일까지 · 60분</p>
        <div class="steps">
          <div class="step"><span class="n">1</span><b>대화형 스토리</b><small>학습공간 · 10분</small></div>
          <div class="step lock"><span class="n">2</span><b>땅따먹기</b><small>스토리 후 열림 · 5분</small></div>
          <div class="step lock"><span class="n">3</span><b>보드게임</b><small>수업 시작 시 열림 · 40분</small></div>
          <div class="step lock"><span class="n">4</span><b>자기성찰</b><small>마무리 · 5분</small></div>
        </div>
        <a class="btn" href="#L-01" style="margin-top:24px;background:#fff;color:var(--ink)">오늘의 이야기 시작하기 →</a>
      </div>
      <div class="notice card a-up d3">
        <b style="font-size:16px">수업 전에 확인해요</b>
        <div class="row"><span class="ic">🎲</span><div><b>보드게임은 실시간 수업이 시작되면 열려요</b><br><span class="muted">그 전에는 잠겨 있고, 모든 팀이 함께 시작해요.</span></div></div>
        <div class="row"><span class="ic">🔒</span><div><b>땅따먹기 순위는 상위 5명만 공개돼요</b><br><span class="muted">내 순위는 나와 선생님만 볼 수 있어요.</span></div></div>
        <div class="row"><span class="ic">💬</span><div><b>궁금하면 언제든 AI 챗봇에게</b><br><span class="muted">답이 부족하면 선생님께 바로 물어볼 수 있어요.</span></div></div>
      </div>
    </div>
    <div class="weeks a-up d4">
      <div class="wh"><b style="font-size:16px">나의 차시 일정</b><span class="muted" style="font-size:12px">주 1차시 권장 · 기간이 지나도 학습할 수 있어요 (지각 제출로 기록)</span></div>
      <div class="wk">${WEEKS.map(([n, t, d, st, c]) => `<div class="${c}"><small>${n} · ${d}</small><b>${t}</b><span class="s">${st}</span></div>`).join('')}</div>
    </div>
    </div>
  </div>${fab()}`
};

/* 03 이야기 고르기 */
S['L-01'] = {
  html: () => `${header('learn')}
  <div class="page">
    <div class="a-up"><span class="pill dark">6차시 · 삼국 통일의 순간들 (마지막 여행)</span></div>
    <h1 class="h1 a-up d1" style="margin-top:12px">어떤 이야기를 시작할까요?</h1>
    <p class="sub a-up d2">시간 여행자가 되어 삼국 통일의 순간을 지켜 주세요.</p>
    <p class="sub a-up d2" style="margin-top:10px;color:var(--ink2);font-weight:600">ⓘ 오늘 수업에서는 한 편만 골라 끝까지 진행해요. 다른 나라 이야기는 수업이 끝난 뒤 언제든 열어 볼 수 있어요.</p>
    <div class="stories">
      ${[['goguryeo', '고구려', '흔들리는 고구려', '연개소문과 남생을 만나요', 'yeongaesomun'], ['baekje', '백제', '황산벌의 결사대', '계백과 의자왕을 만나요', 'gyebaek'], ['silla', '신라', '삼국 통일의 길', '김춘추·김유신·문무왕을 만나요', 'kimchunchu']].map(([k, n, t, d, im], i) => `
      <div class="story a-up d${i + 2} ${k === 'silla' ? 'sel' : ''}">
        <div class="ph" style="background-image:url(${IMG}${im}.jpg)"></div>
        <div class="bd"><span class="pill ${k}"><span class="dot"></span>${n}편</span><h3>${t}</h3><p class="muted" style="font-size:13px">${d}</p>
        <div class="meta"><span>시작 전</span><span>0%</span></div><div class="pb"><i style="width:0"></i></div>
        <a class="btn ${k === 'silla' ? '' : 'ghost'}" href="#L-02">이야기 시작하기${k === 'silla' ? ' →' : ''}</a></div>
      </div>`).join('')}
    </div>
    <div class="lockbar a-up d5">🔒 대화형 스토리를 마치면 오늘의 땅따먹기가 열려요</div>
    <h3 class="a-up d6" style="margin-top:24px;font-size:16px">지난 이야기</h3>
    <div class="past a-up d6">${['삼국과 가야의 형성', '중앙 집권 체제의 정비', '백제와 고구려의 세력 확대', '새로운 강자 신라', '수·당의 침략을 막아 낸 고구려'].map((t, i) => `<div class="it"><small>${i + 1}차시</small><div style="font-weight:700;margin-top:2px">${t}</div><div class="r"><span>학습 완료 100%</span><b style="color:var(--ink)">다시 보기</b></div></div>`).join('')}</div>
  </div>${fab()}`
};

/* 04 미션 */
const gear = `<svg viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-width="1.2"><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="8"/>${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<rect x="47" y="10" width="6" height="12" transform="rotate(${a * 180 / Math.PI} 50 50)"/>`; }).join('')}<path d="M50 50 L50 28 M50 50 L66 58"/></svg>`;
S['L-02'] = {
  html: () => `${header('learn')}
  <div class="page" style="padding-top:12px">
    <div class="mission">
      <div class="gear">${gear}</div><div class="gear g2">${gear}</div><div class="rift"></div>
      <div class="inner">
        <div class="gd"><img src="${IMG}guide.png" alt="시간 안내인 다람쥐"></div>
        <div class="say"><span style="font-size:14px;font-weight:700;opacity:.7;display:block;margin-bottom:6px">시간 안내인</span>마지막 <em>시간의 틈</em>이 열렸어!<br>삼국이 하나가 되기까지의 역사가<br>바뀌지 않도록 지켜 줘.</div>
        <div class="mcard"><div class="lb">MISSION</div><b>실제 역사와 같은 선택을 하세요. 틀린 선택을 하면 역사가 흔들려요.</b>
          <ul><li>🔀 중요한 순간마다 두 개의 선택지가 나와요</li><li>📖 만난 인물과 사건은 도감에 자동으로 모여요</li><li>🗺️ 이야기를 마치면 오늘의 땅따먹기가 열려요</li></ul></div>
        <a class="btn" href="#L-03">648년으로 출발 →</a>
      </div>
    </div>
  </div>`
};

/* 05~08 대화 장면 */
const stageTop = (n) => `<div class="top"><span class="pill silla">신라편</span><span class="pill">인물 ${n} / 3 <span class="pdots">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span></span><span class="pill">648년 · 당 장안</span></div>`;
const guideBub = (t) => `<div class="guidebub"><div class="bub">${t}</div><div class="av"><img src="${guideAv}" alt=""></div><span class="tag">시간 안내인</span></div>`;
const stage = (inner, n = 1, extra = '') => `<div class="stage ${extra}" id="stg"><div class="bgimg" style="background-image:url(${IMG}palace.jpg)"></div><div class="chr"><img src="${IMG}kimchunchu.jpg" alt="김춘추"></div>${stageTop(n)}${inner}</div>`;
const dlg = (name, text, id = 'dl') => `<div class="dlg"><span class="nm">${name}</span><p id="${id}" data-t="${text}">${CAP ? text : ''}</p><span class="nx">클릭해서 계속 ▼</span></div>`;
async function typeIt(el, speed = 32) {
  if (!el || CAP) return;
  const t = el.dataset.t; el.textContent = '';
  let skip = false; el.closest('.dlg').addEventListener('click', () => { skip = true; }, { once: true });
  for (let i = 0; i < t.length; i++) { if (skip) { el.innerHTML = t; return; } el.innerHTML = t.slice(0, i + 1); await new Promise((r) => setTimeout(r, speed)); }
}
S['L-03'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <h1 class="h1 a-up" style="font-size:24px">신라의 김춘추가 그대에게 묻는다</h1>
    ${stage(`${guideBub('김춘추가 지금 어디에 와 있는지 살펴봐!')}${dlg('김춘추', '나는 신라의 김춘추라 하오. 백제가 우리 성을 잇달아 빼앗고 있소.<br>고구려에도 도움을 청해 보았지만 뜻을 이루지 못했다오.')}`)}
  </div>${fab()}`,
  init() { typeIt($('#dl')); $('.dlg').addEventListener('dblclick', () => location.hash = 'L-04'); }
};
const choicesHTML = (state) => `<div class="choices" id="chs">
  <button class="choice ${state === 'ok' ? 'ok' : state === 'bad' ? 'dim' : ''}" data-a="1"><span class="k">1</span>당으로 건너가 동맹을 맺는다</button>
  <button class="choice ${state === 'bad' ? 'bad' : state === 'ok' ? 'dim' : ''}" data-a="2"><span class="k">2</span>다른 나라의 도움 없이 혼자 싸운다</button></div>`;
S['L-04'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <h1 class="h1 a-up" style="font-size:24px">신라의 김춘추가 그대에게 묻는다</h1>
    ${stage(`${choicesHTML()}${guideBub('실제 역사와 같은 선택을 골라야 해!')}${dlg('김춘추', '신라 혼자 힘으로는 백제와 고구려를 함께 상대하기 어렵다.<br>그대라면 어찌하겠는가?')}`)}
  </div>${fab()}`,
  init() {
    typeIt($('#dl'));
    $$('.choice').forEach((b) => b.addEventListener('click', async () => {
      const ok = b.dataset.a === '1';
      b.classList.add(ok ? 'ok' : 'bad'); $$('.choice').forEach((x) => x !== b && x.classList.add('dim'));
      await wait(ok ? 700 : 650); location.hash = ok ? 'L-06' : 'L-05';
    }));
  }
};
S['L-05'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <h1 class="h1" style="font-size:24px">신라의 김춘추가 그대에게 묻는다</h1>
    ${stage(`${choicesHTML('bad')}${dlg('김춘추', '신라 혼자 힘으로는 백제와 고구려를 함께 상대하기 어렵다.<br>그대라면 어찌하겠는가?', 'dlx')}<div class="redge"></div>
    <div class="warn"><div class="t"><span>⚠</span>역사가 바뀌려 하고 있어!</div>
      <p>김춘추가 혼자 싸우기로 하면 삼국 통일로 이어지는 역사가 달라져요.</p>
      <div class="ex"><b>실제 역사</b><br>김춘추는 648년 당에 건너가 당 태종과 동맹을 맺었어요(나당 동맹). 신라 혼자서는 백제와 고구려를 함께 막기 어려웠기 때문이에요.</div>
      <div class="ft"><a class="lnk" href="#D-01">📖 도감에서 '나당 동맹' 보기</a><a class="btn" href="#L-04">다시 고르기</a></div></div>`, 1, 'shake')}
  </div>`
};
S['L-06'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <h1 class="h1" style="font-size:24px">신라의 김춘추가 그대에게 묻는다</h1>
    ${stage(`<div class="okflash"></div>${choicesHTML('ok')}${guideBub('정답! 실제 역사와 같은 선택이야.')}${dlg('김춘추', '옳소! 당의 황제를 만나 함께 백제와 고구려를 치기로 약속하겠소.')}`, 2)}
  </div>
  <div class="toast"><span class="ic">📖</span><div>도감에 새로 등록됐어요 · <b>김춘추</b>(인물) · <b>나당 동맹</b>(사건)</div></div>${fab()}`,
  init() { typeIt($('#dl')); sparkle($('#stg'), $('.choice.ok')); }
};
function sparkle(box, from) {
  if (CAP || !box || !from) return;
  const br = box.getBoundingClientRect(), fr = from.getBoundingClientRect();
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('i'); s.className = 'sparkle';
    const x = fr.left - br.left + fr.width / 2, y = fr.top - br.top + fr.height / 2;
    s.style.left = x + 'px'; s.style.top = y + 'px'; box.appendChild(s);
    const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 120;
    s.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(.2)`, opacity: 0 }], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
  }
}

/* 09 공통 마지막 장면 */
S['L-07'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <h1 class="h1 a-up" style="font-size:24px">삼국 통일의 마지막 순간</h1>
    <div class="recap">
      <div class="side">
        <div class="gnote a-up"><img src="${guideAv}" alt="">네가 고르지 않은 이야기도<br>잠깐 보고 가자!</div>
        <div class="rcard d2"><div class="im" style="background-image:url(${IMG}gyebaek.jpg)"></div><div><span class="pill baekje">백제편 · 660년</span><h4>황산벌의 결사대</h4><p>계백의 결사대 5,000명이 끝까지 싸웠지만 패했고, 사비성이 함락되어 의자왕이 항복했어요.</p></div></div>
        <div class="rcard d4"><div class="im" style="background-image:url(${IMG}yeongaesomun.jpg)"></div><div><span class="pill goguryeo">고구려편 · 668년</span><h4>흔들리는 고구려</h4><p>연개소문이 죽은 뒤 남생과 동생 남건·남산이 다투었고, 남생은 당에 항복했어요. 668년 평양성이 함락되었어요.</p></div></div>
      </div>
      <div class="stage" style="margin-top:0;height:100%">
        <div class="bgimg" style="background-image:url(${IMG}palace.jpg);filter:saturate(.8) brightness(.85)"></div>
        <div class="chr" style="height:94%"><img src="${IMG}munmu.jpg" alt="문무왕"></div>
        <div class="top"><span class="pill silla">신라편</span><span class="pill">인물 3 / 3 <span class="pdots"><i class="on"></i><i class="on"></i><i class="on"></i></span></span><span class="pill">675~676년 · 나당 전쟁</span></div>
        <div class="choices" style="width:80%"><button class="choice"><span class="k">1</span>당과 맞서 싸운다</button><button class="choice"><span class="k">2</span>당의 지배를 받아들인다</button></div>
        <div class="dlg" style="width:80%"><span class="nm">문무왕</span><p id="dl" data-t="당이 백제와 고구려의 옛 땅을 차지하더니, 이제 우리 신라까지 다스리려 하는구나.<br>어찌하면 좋겠는가?">${CAP ? '당이 백제와 고구려의 옛 땅을 차지하더니, 이제 우리 신라까지 다스리려 하는구나.<br>어찌하면 좋겠는가?' : ''}</p><span class="nx">클릭해서 계속 ▼</span></div>
      </div>
    </div>
  </div>${fab()}`,
  init() { typeIt($('#dl')); $$('.choice')[0].addEventListener('click', (e) => { e.currentTarget.classList.add('ok'); setTimeout(() => location.hash = 'L-08', 700); }); }
};
/* 10 통일 완료 */
S['L-08'] = {
  html: () => `${header('learn')}<div class="page" style="padding-top:16px">
    <div class="unify">
      <div class="mapbox" style="height:640px;min-height:0" id="umap">${mapSVG({ allOwn: true, labels: false, vb: '560 250 820 900' })}</div>
      <div>
        <span class="pill silla a-up">676년 · 나당 전쟁 종료</span>
        <h1 class="h1 a-up d1" style="margin-top:12px;font-size:34px">676년, 신라가<br>삼국 통일을 이루었어요</h1>
        <p class="sub a-up d2" style="font-size:15px">675년 매소성에서 당의 육군을, 676년 기벌포에서 당의 수군을 물리쳤어요.</p>
        <div class="gsay a-up d3" style="position:static;margin-top:18px;box-shadow:none;background:var(--soft)"><img src="${guideAv}" alt="">역사를 지켜 줘서 고마워! 오늘 만난 다섯 인물을 다시 볼까?</div>
        <div class="people">
          ${[['김춘추', '나당 동맹 (648)', `${IMG}kimchunchu.jpg`], ['김유신', '황산벌 전투 (660)', `${IMG}kimyusin.jpg`], ['계백', '황산벌 전투 (660)', `${IMG}gyebaek.jpg`], ['남생', '고구려의 내분', `${IMG}namsaeng.jpg`], ['문무왕', '매소성·기벌포 (675·676)', `${IMG}munmu.jpg`]].map(([n, e, im], i) => `<div class="person d${i + 3}">${im ? `<div class="im" style="background-image:url(${im})"></div>` : `<div class="im">${ph(n).replace('ph-person', 'ph-person" style="height:100%')}</div>`}<div class="tx"><b>${n}</b>${e}</div></div>`).join('')}
        </div>
        <div class="unlock a-up d8"><span class="ic">🔓</span><div>오늘의 땅따먹기가 열렸어요!<br><span class="muted" style="font-weight:500;font-size:13px">통일 관문 3곳을 정복해 지도를 완성해 보세요.</span></div><a class="btn" href="#M-01" style="margin-left:auto">땅따먹기 하러 가기 →</a></div>
      </div>
    </div>
  </div>${fab()}`,
  init() {
    if (CAP) return;
    // 세 나라 색 → 하나로
    const col = { g: '#e8a0a0', b: '#9ec5e8', s: '#f2b705', k: '#a8d5a2' };
    const paths = $$('#umap .rg');
    paths.forEach((p) => { const r = window.MAP.regions.find((x) => x.name === p.dataset.n); p.style.transition = 'none'; p.style.fill = col[r.home]; });
    setTimeout(() => paths.forEach((p, i) => { const r = window.MAP.regions.find((x) => x.name === p.dataset.n); p.style.transition = `fill .8s ease ${r.home === 's' ? 0 : 0.3 + (i % 8) * 0.12}s`; p.style.fill = '#f2b705'; }), 900);
  }
};

/* 11 땅따먹기 지도 */
S['M-01'] = {
  html: () => `${header('map')}<div class="page" style="padding-top:16px">
    <h1 class="h1 a-up" style="font-size:26px">내 나라로 삼국을 통일하라!</h1>
    <div class="mapwrap">
      <div class="mapbox a-fade">${mapSVG()}
        <div class="mapnote">★ 마지막 관문 3곳을 정복하면 내 나라로 삼국 통일! · 관문을 눌러 문제를 풀어요</div>
        <div class="legend"><span><i style="background:var(--silla)"></i>내 영토(신라)</span><span><i style="background:#fbfbf9;border:1px solid #b9c0c8"></i>미정복</span><span><i style="background:#fff3cc;border:1.5px dashed #d79b00"></i>통일 관문</span></div>
        <div class="zoomhint"><button>＋</button><button>－</button></div>
      </div>
      ${mapPanel()}
    </div>
  </div>${fab()}`
};
const mapBack = (o = {}) => `${header('map')}<div class="page" style="padding-top:16px"><h1 class="h1" style="font-size:26px">내 나라로 삼국을 통일하라!</h1><div class="mapwrap"><div class="mapbox">${mapSVG(o)}</div>${mapPanel(o)}</div></div><div class="scrim"></div>`;

/* 12 관문① 클릭형 */
S['M-02'] = {
  html: () => `${mapBack()}<div class="modal">
    <button class="x" onclick="location.hash='M-01'">✕</button>
    <span class="pill silla">★ 통일 관문 1/3 · 황산벌(충남 논산) · 클릭형</span>
    <h3>황산벌에서 계백의 결사대가 패한 뒤,<br>같은 해(660년)에 일어난 일은?</h3>
    <p class="q">알맞은 답을 하나 골라 주세요.</p>
    <div class="opts">${['평양성 함락', '사비성 함락과 백제 멸망', '나당 동맹 체결', '매소성 전투'].map((t, i) => `<button class="opt ${i === 1 ? 'on' : ''}" data-i="${i}"><span class="k">${i + 1}</span>${t}</button>`).join('')}</div>
    <div class="mfoot"><span class="muted">관문 문제는 일반 지역보다 조금 더 어려워요 · 첫 시도로 정답률을 계산해요</span><button class="btn" id="sb">정답 확인</button></div>
  </div>`,
  init() {
    $$('.opt').forEach((o) => o.addEventListener('click', () => { $$('.opt').forEach((x) => x.classList.remove('on')); o.classList.add('on'); }));
    $('#sb').addEventListener('click', () => { const on = $('.opt.on'); if (on.dataset.i === '1') { on.classList.add('ok'); setTimeout(() => location.hash = 'M-03', 700); } else { on.style.animation = 'shake .5s'; } });
  }
};

/* 13 관문② 순서 배열 */
const EVENTS = [['나당 동맹 체결', '김춘추 · 당 태종'], ['황산벌 전투와 사비성 함락', '계백 · 김유신 · 의자왕'], ['연개소문 사후 고구려 내분', '남생 · 남건 · 남산'], ['평양성 함락', '나당 연합군'], ['매소성·기벌포 전투', '문무왕 · 나당 전쟁']];
const ecard = (i) => `<div class="ecard" draggable="true" data-e="${i}"><i>사건</i>${EVENTS[i][0]}<i>${EVENTS[i][1]}</i></div>`;
function orderModal(state) {
  // state: 'empty' | 'mid' | 'wrong'
  const placed = state === 'wrong' ? [0, 1, 3, 2, 4] : state === 'mid' ? [0, 1, null, null, null] : [null, null, null, null, null];
  const pool = [4, 0, 3, 1, 2].filter((i) => !placed.includes(i));
  const cls = (k) => state !== 'wrong' ? '' : (placed[k] === k ? 'ok' : 'bad');
  return `<div class="modal wide ${state === 'wrong' ? '' : ''}">
    <button class="x" onclick="location.hash='M-01'">✕</button>
    <span class="pill silla">★ 통일 관문 2/3 · 사비(충남 부여) · 끌어다 놓기</span>
    <h3>다섯 사건 카드를 일어난 순서대로 놓아 보세요.</h3>
    <p class="q">카드를 끌어다 놓거나, 카드를 누른 뒤 빈칸을 눌러도 돼요.</p>
    <div class="slots">${placed.map((p, k) => `<div class="slot ${cls(k)}" data-s="${k}"><span class="no">${k + 1}</span>${p == null ? '' : ecard(p)}</div>`).join('')}</div>
    ${state === 'wrong' ? `<div class="feed bad"><b>아쉬워요! 3번째와 4번째 사건의 순서를 다시 생각해 보세요.</b><br>연개소문이 죽은 뒤 아들들이 다투면서 고구려가 약해졌고, 그 틈에 668년 평양성이 함락되었어요. 내분이 먼저, 평양성 함락이 나중이에요.</div>
      <div class="mfoot"><div style="display:flex;gap:8px"><a class="lnk" href="#D-01">📖 평양성 함락</a><a class="lnk" href="#D-01">📖 연개소문</a></div><a class="btn" href="#M-03">다시 풀기</a></div>
      <p class="muted" style="font-size:12px;margin-top:10px">틀린 문제는 자기성찰 때 다시 볼 수 있게 저장돼요. 정답률은 첫 시도로만 계산돼요.</p>`
    : `<div class="pool" id="pool">${pool.map(ecard).join('')}</div>
      <div class="mfoot"><span class="muted">5칸이 모두 차면 정답 확인을 누를 수 있어요</span><button class="btn" id="sb" ${state === 'full' ? '' : 'disabled'}>정답 확인</button></div>`}
  </div>`;
}
S['M-03'] = {
  html: () => `${mapBack({ gates: ['사비', '기벌포'], n: 22 })}${orderModal(qp('s') || 'mid')}`,
  init() {
    let picked = null;
    const check = () => { const full = $$('.slot').every((s) => s.querySelector('.ecard')); const b = $('#sb'); if (b) b.disabled = !full; };
    const place = (card, slot) => {
      const old = slot.querySelector('.ecard'); if (old) $('#pool').appendChild(old);
      slot.appendChild(card); card.classList.remove('picked'); picked = null; check();
    };
    const bind = () => {
      $$('.ecard').forEach((c) => {
        c.ondragstart = (e) => { e.dataTransfer.setData('t', c.dataset.e); c.classList.add('drag'); };
        c.ondragend = () => c.classList.remove('drag');
        c.onclick = () => { $$('.ecard').forEach((x) => x.classList.remove('picked')); picked = c; c.classList.add('picked'); };
      });
    };
    bind();
    $$('.slot').forEach((s) => {
      s.ondragover = (e) => { e.preventDefault(); s.classList.add('hot'); };
      s.ondragleave = () => s.classList.remove('hot');
      s.ondrop = (e) => { e.preventDefault(); s.classList.remove('hot'); place($(`.ecard[data-e="${e.dataTransfer.getData('t')}"]`), s); };
      s.onclick = () => { if (picked) place(picked, s); };
    });
    const sb = $('#sb');
    if (sb) sb.onclick = () => {
      const order = $$('.slot').map((s) => +s.querySelector('.ecard').dataset.e);
      const ok = order.every((v, i) => v === i);
      $$('.slot').forEach((s, i) => s.classList.add(order[i] === i ? 'ok' : 'bad'));
      setTimeout(() => { location.hash = ok ? 'M-04' : 'M-05'; }, 900);
    };
    window.__demoOrder = async (seq) => { // 녹화용: 카드를 차례로 이동
      for (const [e, s] of seq) { const c = $(`.ecard[data-e="${e}"]`); const sl = $$('.slot')[s]; await flyTo(c, sl); place(c, sl); await wait(350); }
    };
  }
};
async function flyTo(card, slot) {
  if (CAP) return;
  const a = card.getBoundingClientRect(), b = slot.getBoundingClientRect();
  const ghost = card.cloneNode(true); Object.assign(ghost.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', zIndex: 99, margin: 0, pointerEvents: 'none', boxShadow: '0 20px 40px rgba(0,0,0,.25)' });
  document.body.appendChild(ghost); card.style.visibility = 'hidden';
  await ghost.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${(b.left - a.left) * .5}px,${(b.top - a.top) * .5 - 40}px) rotate(-4deg) scale(1.06)` }, { transform: `translate(${b.left - a.left + 6}px,${b.top - a.top + 6}px) rotate(0) scale(1)` }], { duration: 650, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' }).finished;
  ghost.remove(); card.style.visibility = '';
}

/* 14 관문③ 줄긋기 */
const CAUSE = [['나당 동맹 체결', '648년'], ['연개소문 사후 형제들의 다툼', '665년 무렵 이후'], ['매소성·기벌포 전투 승리', '675·676년']];
const EFFECT = [['남생의 항복과 평양성 함락', '668년'], ['나당 전쟁 종료와 삼국 통일', '676년'], ['나당 연합군의 백제 공격', '660년']];
S['M-04'] = {
  html: () => `${mapBack({ gates: ['기벌포'], n: 23 })}<div class="modal wide" style="width:820px">
    <button class="x" onclick="location.hash='M-01'">✕</button>
    <span class="pill silla">★ 통일 관문 3/3 · 기벌포(금강 하구) · 줄긋기</span>
    <h3>원인과 결과를 알맞게 이어 보세요.</h3>
    <p class="q">왼쪽 원인을 누른 뒤 오른쪽 결과를 누르면 선이 이어져요.</p>
    <div class="lines" id="ln"><svg id="lsvg"></svg>
      <div class="col l">${CAUSE.map(([t, y], i) => `<div class="node" data-l="${i}"><small>원인 ${'ABC'[i]}</small>${t}<span class="pin"></span></div>`).join('')}</div><div></div>
      <div class="col r">${EFFECT.map(([t, y], i) => `<div class="node" data-r="${i}"><small>결과 ${'가나다'[i]}</small>${t}<span class="pin"></span></div>`).join('')}</div>
    </div>
    <div class="mfoot"><span class="muted">선을 다시 누르면 지울 수 있어요</span><button class="btn" id="sb">정답 확인</button></div>
  </div>`,
  init() {
    const ans = { 0: 2, 1: 0, 2: 1 }, links = {};
    let cur = null;
    const draw = () => {
      const box = $('#ln').getBoundingClientRect(); const svg = $('#lsvg');
      svg.innerHTML = Object.entries(links).map(([l, r]) => {
        const a = $(`.node[data-l="${l}"] .pin`).getBoundingClientRect(), b = $(`.node[data-r="${r}"] .pin`).getBoundingClientRect();
        const x1 = a.left - box.left + 7, y1 = a.top - box.top + 7, x2 = b.left - box.left + 7, y2 = b.top - box.top + 7;
        return `<path d="M${x1},${y1} C${x1 + 70},${y1} ${x2 - 70},${y2} ${x2},${y2}"/>`;
      }).join('');
      $$('.node').forEach((n) => n.classList.toggle('done', n.dataset.l in links || Object.values(links).map(String).includes(n.dataset.r)));
    };
    $$('.node[data-l]').forEach((n) => n.onclick = () => { $$('.node').forEach((x) => x.classList.remove('on')); cur = n.dataset.l; n.classList.add('on'); });
    $$('.node[data-r]').forEach((n) => n.onclick = () => { if (cur == null) return; Object.keys(links).forEach((k) => { if (links[k] == n.dataset.r) delete links[k]; }); links[cur] = +n.dataset.r; cur = null; $$('.node').forEach((x) => x.classList.remove('on')); draw(); });
    const pre = qp('s');
    if (pre === 'done' || CAP) { Object.assign(links, ans); requestAnimationFrame(() => requestAnimationFrame(draw)); }
    $('#sb').onclick = () => { const ok = Object.keys(ans).every((k) => links[k] === ans[k]); if (ok) location.hash = 'M-06'; else $('#ln').style.animation = 'shake .5s'; };
    window.__demoLines = async () => { for (const [l, r] of [[0, 2], [1, 0], [2, 1]]) { $(`.node[data-l="${l}"]`).click(); await wait(500); $(`.node[data-r="${r}"]`).click(); await wait(800); } };
  }
};
/* 15 오답 */
S['M-05'] = { html: () => `${mapBack({ gates: ['사비', '기벌포'], n: 22 })}${orderModal('wrong')}` };
/* 16 정답 · 인생네컷 */
S['M-06'] = {
  html: () => {
    const shot = qp('s') === 'shot';
    const poses = [['v', '✌️', '브이'], ['cheer', '🙌', '만세'], ['heart', '🫶', '하트'], ['salute', '🫡', '경례']];
    return `${header('map')}<div class="page" style="padding-top:16px"><h1 class="h1" style="font-size:26px">내 나라로 삼국을 통일하라!</h1><div class="mapwrap"><div class="mapbox">${mapSVG({ gates: [], fillAnim: ['기벌포'] })}</div>${mapPanel({ n: 24, cuts: 5 })}</div></div><div class="scrim" style="animation-delay:1s"></div>
  <div class="modal pose" style="width:880px;animation-delay:1.1s">
    <span class="pill silla">★ 통일 관문 3/3 정복 · 인생네컷 6 / 6</span>
    <h3 style="font-size:24px">통일 관문 '기벌포' 정복! 문무왕과 인생네컷을 찍어요</h3>
    <div class="posewrap">
      <div><div class="q" style="margin:0 0 10px">1. 포즈를 골라 주세요</div>
        <div class="poses">${poses.map(([k, e, t], n) => `<button class="pz ${n === 0 ? 'on' : ''}" data-p="${k}"><span class="pe">${e}</span>${t}</button>`).join('')}</div>
        <div class="q" style="margin:16px 0 8px">2. 함께 찍을 인물</div>
        <div class="figrow"><span class="fg on" style="background-image:url(${IMG}munmu.jpg)"></span><span class="fg lock" style="background-image:url(${IMG}kimyusin.jpg)"></span><span class="fg lock" style="background-image:url(${IMG}kimchunchu.jpg)"></span><span class="muted" style="font-size:12px">기벌포에서는 문무왕과 찍어요</span></div>
        <button class="btn" id="shoot" style="width:100%;margin-top:20px">📸 찰칵! 인생네컷 찍기</button>
        <p class="muted" style="font-size:12px;margin-top:10px">인생네컷은 캐릭터 그림으로 만들어요. 실제 사진은 쓰지 않아요.</p>
      </div>
      <div class="shotbox ${shot ? 'shot' : ''}" id="strip"><div class="ready">📸<br>포즈를 고르고<br>찰칵!</div><div class="cutflip"><div class="cd"><img src="${IMG}cut2.jpg" alt="문무왕과 하늘의 인생네컷 그림"><div class="cp">문무왕 × 하늘 · 기벌포에서</div></div></div></div></div>
    </div>
    ${shot ? '<a class="btn" href="#M-07" style="width:100%;margin-top:16px">지도로 돌아가기</a>' : ''}
  </div>`;
  },
  init() {
    const setPose = (k) => { $$('.pz').forEach((b) => b.classList.toggle('on', b.dataset.p === k)); };
    $$('.pz').forEach((b) => b.onclick = () => setPose(b.dataset.p));
    $('#shoot').onclick = async () => {
      const st = $('#strip'); st.classList.remove('shot'); void st.offsetWidth; st.classList.add('flash');
      await wait(600); st.classList.add('shot'); confetti(60); await wait(1600); location.hash = 'M-07';
    };
    window.__demoPose = async () => { for (const k of ['cheer', 'heart', 'v']) { setPose(k); await wait(700); } $('#shoot').click(); };
  }
};
function confetti(n) {
  const c = document.createElement('div'); c.className = 'confetti'; document.body.appendChild(c);
  const cols = ['#f2b705', '#e5484d', '#4f8fd6', '#17a35b', '#8b5cf6', '#16191f'];
  for (let i = 0; i < n; i++) { const p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = cols[i % cols.length]; p.style.animationDelay = Math.random() * .8 + 's'; p.style.animationDuration = 2 + Math.random() * 1.5 + 's'; c.appendChild(p); }
  setTimeout(() => c.remove(), 4500);
}
/* 17 통일 완성 */
S['M-07'] = {
  html: () => `${header('map')}<div class="page" style="padding-top:16px"><h1 class="h1" style="font-size:26px">내 나라로 삼국을 통일하라!</h1><div class="mapwrap">
    <div class="mapbox" id="m7">${mapSVG({ gates: [] })}
      <div class="banner">🎉 축하해요! <span>신라</span>로 삼국을 통일했어요</div>
      <div class="gsay"><img src="${guideAv}" alt=""><div>게임에서는 네가 고른 나라가 통일했지만,<br><em>실제 역사에서는 신라가 676년에 삼국 통일</em>을 이루었어!</div><a class="btn" href="#M-08" style="margin-left:auto">수료증 받기 →</a></div>
    </div>${mapPanel({ n: 24, cuts: 6 })}</div></div>${fab()}`,
  init() {
    if (CAP) return;
    const ps = $$('#m7 .rg'); ps.forEach((p) => { p.style.transition = 'none'; p.style.fill = '#fbfbf9'; });
    const order = [...ps].sort((a, b) => { const A = window.MAP.regions.find((r) => r.name === a.dataset.n), B = window.MAP.regions.find((r) => r.name === b.dataset.n); return Math.hypot(A.cx - 1238, A.cy - 966) - Math.hypot(B.cx - 1238, B.cy - 966); });
    setTimeout(() => order.forEach((p, i) => { p.style.transition = `fill .5s ease ${i * 0.05}s`; p.style.fill = '#f2b705'; }), 300);
    setTimeout(() => confetti(80), 1500);
  }
};
/* 18 수료증 */
S['M-08'] = {
  html: () => `${mapBack({ gates: [], n: 24, cuts: 6 })}<div class="modal cert">
    <button class="x" onclick="location.hash='M-07'">✕</button>
    <span class="pill dark">1~6차시 시간 여행 완료</span>
    <div class="certbox">
      <div class="paper">
        <div class="tt">CERTIFICATE</div><h2>Historia 시간 여행 수료증</h2>
        <p><b>하늘</b> 님은 1~6차시 시간 여행을 마치고<br>삼국 통일의 순간을 지켜 냈습니다.</p>
        <div class="cuts6">${['cut1', 'cut2', 'cut3', 'cut1', 'cut3', 'cut2'].map((c, i) => `<div class="d${i + 2}" style="background-image:url(${IMG}${c}.jpg)"></div>`).join('')}</div>
        <div class="dt">2026년 11월 30일 · Historia</div><div class="seal">Historia<br>수료</div>
      </div>
      <div class="rank">
        <div class="me2"><b style="font-size:15px">나의 결과</b><div class="grid3"><div>정답률(첫 시도)<b>85%</b></div><div>정복한 지역<b>24/24</b></div><div>학급 순위 🔒<b>3위</b></div></div><p class="muted" style="font-size:12px;margin-top:8px">내 순위는 나와 선생님만 볼 수 있어요.</p></div>
        <div class="top5"><b style="font-size:15px">우리 반 상위 5명</b><span class="muted" style="font-size:12px;margin-left:6px">수업 전 공지된 방식</span><ul style="margin-top:8px">${['별빛', '바람', '하늘', '새벽', '구름'].map((n, i) => `<li><span class="n">${i + 1}</span>${n}${n === '하늘' ? ' <span class="pill silla" style="padding:2px 8px">나</span>' : ''}</li>`).join('')}</ul></div>
        <div style="display:flex;gap:10px"><button class="btn line" style="flex:1">게시판에 올리기</button><a class="btn" href="#B-01" style="flex:1">보드게임 대기실로 →</a></div>
      </div>
    </div>
  </div>`
};

/* ---------- 보드게임 ---------- */
const CELLS = [['출발', 'sp', '+200냥'], ['소수림왕', 'goguryeo'], ['광개토대왕', 'goguryeo'], ['장수왕', 'goguryeo'], ['광개토대왕릉비', 'goguryeo'], ['가야의 철', 'gaya'], ['대가야', 'gaya'], ['근초고왕', 'baekje'], ['칠지도', 'baekje'], ['나제 동맹', 'baekje'], ['성왕', 'baekje'], ['쉬어 가기', 'sp', '도감 보기'], ['진흥왕', 'silla'], ['북한산 순수비', 'silla'], ['신라 금관', 'silla'], ['나당 동맹', 'war'], ['황산벌 전투', 'war'], ['사비성 함락', 'war'], ['평양성 함락', 'war'], ['매소성 전투', 'war'], ['기벌포 전투', 'war'], ['쉬어 가기', 'sp', '도감 보기']];
const POS = (() => { const p = []; for (let c = 7; c >= 1; c--) p.push([c, 6]); for (let r = 5; r >= 1; r--) p.push([1, r]); for (let c = 2; c <= 7; c++) p.push([c, 1]); for (let r = 2; r <= 5; r++) p.push([7, r]); return p; })();
const TEAMS = [['1팀', '#2b3a67'], ['2팀', '#e5484d'], ['3팀', '#12a594'], ['4팀', '#8b5cf6']];
const OWN = { 1: 0, 2: 0, 4: 2, 7: 0, 8: 1, 9: 2, 12: 1, 13: 1, 16: 0, 18: 3, 19: 1, 20: 2, 10: 1 };
function boardHTML({ tok = [3, 12, 9, 20], own = OWN, hl = null } = {}) {
  const cells = CELLS.map(([n, k, s], i) => { const [c, r] = POS[i]; return `<div class="cell ${k === 'sp' ? 'special' : k} ${hl === i ? 'hl' : ''}" style="grid-column:${c};grid-row:${r}">${k === 'sp' ? `<b style="font-size:12px">${n}</b><small style="font-size:9px;font-weight:600;color:var(--mute)">${s}</small>` : `<span class="band"></span>${n}`}${own[i] != null ? `<span class="flag" style="background:${TEAMS[own[i]][1]}"></span>` : ''}</div>`; }).join('');
  const toks = tok.map((ci, t) => { const [c, r] = POS[ci]; const off = [[-9, -6], [9, -6], [-9, 8], [9, 8]][t]; return `<div class="token" id="tk${t}" style="left:calc(${(c - .5) / 7 * 100}% + ${off[0]}px);top:calc(${(r - .5) / 6 * 100}% + ${off[1]}px);background:${TEAMS[t][1]}"></div>`; }).join('');
  return `<div class="board3d"><div class="board">${cells}<div class="center"><div class="logo3d">HISTORIA</div></div></div>${toks}</div>`;
}
const scenery = () => `<div class="hill" style="width:520px;height:220px;left:-120px;top:120px"></div><div class="hill" style="width:600px;height:260px;right:-160px;bottom:-60px"></div><div class="hill" style="width:420px;height:180px;left:20%;bottom:-90px"></div>${[[6, 30], [9, 36], [4, 70], [86, 26], [90, 60], [82, 80], [12, 86], [70, 90], [30, 12], [62, 10]].map(([x, y]) => `<span class="tree" style="left:${x}%;top:${y}%"></span>`).join('')}`;
const teamCard = (t, coin, land, pos, now = false, extra = '') => `<div class="team ${now ? 'now' : ''}" style="${pos}"><div class="h"><i style="background:${TEAMS[t][1]}"></i>${TEAMS[t][0]}${t === 1 ? ' <small style="font-size:11px;color:var(--mute);font-weight:700">우리 팀</small>' : ''}${now ? '<span class="tag">차례</span>' : ''}</div><div class="s"><div>보유 코인<b>${coin}냥</b></div><div>차지한 땅<b>${land}칸</b></div></div>${extra}</div>`;
const boardScreen = ({ coins = [1250, 980, 870, 700], lands = [4, 4, 3, 2], now = 1, tok, own, hl, hud = true, dice = '🎲' } = {}) => `${header('board')}<div class="bg-wrap">${scenery()}
  ${boardHTML({ tok, own, hl })}
  ${teamCard(0, coins[0], lands[0], 'left:32px;top:96px', now === 0)}${teamCard(1, coins[1], lands[1], 'right:32px;top:96px', now === 1)}${teamCard(2, coins[2], lands[2], 'left:32px;bottom:32px', now === 2)}${teamCard(3, coins[3], lands[3], 'right:160px;bottom:32px', now === 3)}
  ${hud ? `<div class="hud"><div class="tm">남은 시간<b id="clk">25:00</b></div><div class="turn"><i style="width:14px;height:14px;border-radius:50%;background:${TEAMS[now][1]}"></i>${TEAMS[now][0]} 차례예요</div><div style="display:flex;gap:10px;justify-content:center;align-items:center"><span class="dice" id="dc">${dice}</span><button class="btn" id="roll">주사위 굴리기</button></div><div class="muted" style="font-size:11px;margin-top:10px">이번 차례: 하늘 (2팀 3번째)</div></div>` : ''}
</div>`;

S['B-00'] = {
  html: () => `${header('board')}<div class="lockp"><div>
    <div class="lk">🔒</div>
    <h1>보드게임은 실시간 쌍방향 수업이 시작되면 열려요</h1>
    <p class="muted" style="margin-top:10px;line-height:1.7">6차시 실시간 수업 · 11월 30일(월) 15:00 시작<br>그동안 대화형 스토리와 땅따먹기를 먼저 마쳐 두세요.</p>
    <div class="ct"><div>수업 시작까지<b>00:14:52</b></div><div>우리 팀<b style="display:flex;align-items:center;gap:8px"><i style="width:16px;height:16px;border-radius:50%;background:${TEAMS[1][1]}"></i>2팀 · 6명</b></div><div>오늘 할 일<b>스토리 → 땅따먹기</b></div></div>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:24px"><a class="btn" href="#L-01">대화형 스토리 하러 가기</a><a class="btn ghost" href="#D-01">도감 둘러보기</a></div>
  </div></div>${fab()}`
};
S['B-01'] = {
  html: () => {
    const locked = qp('s') === 'lock';
    return `${header('board')}<div class="page">
    <div class="a-up"><span class="pill dark">보드게임 · 실시간 수업이 시작되어 열렸어요</span></div>
    <h1 class="h1 a-up d1" style="margin-top:12px">팀 대항 삼국 부루마블</h1>
    <p class="sub a-up d2">1~6차시에 배운 삼국 시대 전체를 팀과 함께 복습해요.</p>
    <div class="lobby">
      <div class="card a-up d2" style="padding:24px">
        <div class="boxh">우리 팀 · <span style="display:flex;align-items:center;gap:8px"><i style="width:14px;height:14px;border-radius:50%;background:${TEAMS[1][1]};display:inline-block"></i>2팀</span><span style="margin-left:auto;display:flex;gap:8px"><span class="pill" style="background:#ecfbf2;color:var(--ok)">🎤 팀 마이크 켜짐</span><span class="pill">💬 팀 채팅</span></span></div>
        <div class="mem">${['하늘', '별빛', '도윤', '서아', '지호', '민준'].map((n, i) => `<div class="${n === '하늘' ? 'me3' : ''}"><i style="background-image:url(${IMG}${['cut1', 'cut2', 'cut3'][i % 3]}.jpg)"></i>${n}<span class="muted" style="margin-left:auto;font-size:11px">${i + 1}번</span></div>`).join('')}</div>
        <p class="muted" style="font-size:13px;margin-top:12px">주사위는 팀원이 번호 순서대로 돌아가며 굴려요. 오늘 하늘 님은 <b style="color:var(--ink)">3번째</b>예요.</p>
        <div class="boxh" style="margin-top:22px">게임 규칙</div>
        <div class="rules">${[['🪙', '팀마다 <b>1,000냥</b>으로 시작해요'], ['❓', '주인 없는 땅에 도착하면 <b>퀴즈</b>를 맞혀 땅을 차지해요 (30초)'], ['💸', '다른 팀 땅에 도착하면 <b>통행료</b>를 내요'], ['🏁', '판을 한 바퀴 돌 때마다 <b>+200냥</b>'], ['👀', '코인을 모두 잃으면 <b>관전 퀴즈</b> 3개 연속 정답으로 복귀']].map(([i, t]) => `<div><span class="ri">${i}</span><span>${t}</span></div>`).join('')}</div>
      </div>
      <div class="card a-up d3 ${locked ? '' : ''}" style="padding:24px;display:flex;flex-direction:column">
        ${locked ? `<div style="flex:1;display:grid;place-items:center;text-align:center"><div><div style="font-size:54px">🔒</div><h3 style="font-size:22px;margin-top:10px">보드게임은 선생님이 열어 줘요</h3><p class="muted" style="margin-top:8px;line-height:1.6">그동안 도감을 둘러보거나<br>지난 이야기를 다시 볼 수 있어요.</p><div style="display:flex;gap:8px;justify-content:center;margin-top:18px"><a class="btn ghost sm" href="#D-01">도감 둘러보기</a><a class="btn ghost sm" href="#L-01">지난 이야기</a></div></div></div>`
        : `<div class="boxh">선생님이 게임을 열었어요 <span class="pill" style="background:#ecfbf2;color:var(--ok)">● 4팀 모두 입장</span></div>
        <div style="flex:1;display:grid;place-items:center"><div style="text-align:center"><div class="muted" style="font-size:14px;font-weight:700">모든 팀이 함께 시작해요</div><div class="count" id="cnt">00:12</div><div class="muted" style="font-size:13px">제한 시간 25분 · 시간이 끝나면 코인 순으로 순위</div></div></div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${TEAMS.map(([n, c], i) => `<div style="padding:12px;border-radius:0;background:var(--soft);text-align:center;font-weight:800;font-size:13px"><i style="display:block;width:22px;height:22px;border-radius:50%;background:${c};margin:0 auto 6px"></i>${n}<small style="display:block;color:var(--ok);font-size:11px">준비 완료</small></div>`).join('')}</div>
        <a class="btn" href="#B-02" style="margin-top:16px">준비 완료 ✓</a>`}
      </div>
    </div></div>${fab()}`;
  },
  init() { if (CAP || !$('#cnt')) return; let s = 12; const t = setInterval(() => { if (!$('#cnt')) return clearInterval(t); s = Math.max(0, s - 1); $('#cnt').textContent = '00:' + String(s).padStart(2, '0'); }, 1000); }
};
S['B-02'] = {
  html: () => boardScreen(),
  init() {
    let clk = 25 * 60; const ti = setInterval(() => { if (!$('#clk')) return clearInterval(ti); clk--; $('#clk').textContent = `${String(Math.floor(clk / 60)).padStart(2, '0')}:${String(clk % 60).padStart(2, '0')}`; }, 1000);
    $('#roll').onclick = async () => {
      const d = $('#dc'); d.classList.add('roll');
      for (let i = 0; i < 8; i++) { d.textContent = 1 + Math.floor(Math.random() * 6); await wait(80); }
      d.textContent = 3; d.classList.remove('roll'); await wait(300);
      let at = 12; const tk = $('#tk1');
      for (let s = 0; s < 3; s++) { at++; const [c, r] = POS[at]; tk.style.left = `calc(${(c - .5) / 7 * 100}% + 9px)`; tk.style.top = `calc(${(r - .5) / 6 * 100}% - 6px)`; tk.classList.remove('hop'); void tk.offsetWidth; tk.classList.add('hop'); await wait(380); }
      $$('.cell')[15].classList.add('hl'); await wait(600); location.hash = 'B-03';
    };
  }
};
S['B-03'] = {
  html: () => `${boardScreen({ tok: [3, 15, 9, 20], hl: 15, dice: 3 })}<div class="scrim"></div>
  <div class="modal" style="left:calc(50% - 160px);width:540px">
    <span class="pill war">● 통일 전쟁 칸 · 나당 동맹</span>
    <h3>648년 당 태종과 동맹을 맺은<br>신라의 인물은?</h3>
    <div class="timer"><span style="font-size:13px;font-weight:800;color:var(--bad)">⏱ 30초</span><div class="tb"><i></i></div></div>
    <input class="inp" id="ans" placeholder="정답을 입력해 주세요" value="${CAP ? '김춘추' : ''}">
    <button class="btn" id="sb" style="width:100%;margin-top:12px">정답 확인</button>
    <p class="muted" style="font-size:12px;margin-top:12px;text-align:center">팀원과 상의해서 풀어요 · 마이크와 채팅은 우리 팀끼리만 연결돼요</p>
  </div>
  <div class="chat"><div class="h">💬 2팀 채팅<span class="mic">🎤 팀 마이크 ON</span></div><div class="b">
    <div class="msg" style="animation-delay:.4s"><small>별빛</small>나당 동맹이면 김춘추 아님?</div>
    <div class="msg" style="animation-delay:1.2s"><small>도윤</small>ㅇㅇ 648 나당동맹 김춘추 맞음</div>
    <div class="msg mine" style="animation-delay:2s"><small>하늘</small>입력할게!</div>
  </div><div class="f"><div>팀원에게 메시지 보내기…</div></div></div>`,
  init() {
    const go = () => { const v = $('#ans').value.replace(/\s/g, ''); location.hash = v === '김춘추' ? 'B-04' : 'B-04?s=bad'; };
    $('#sb').onclick = go; $('#ans').onkeydown = (e) => e.key === 'Enter' && go();
    window.__demoType = async () => { const i = $('#ans'); i.focus(); for (const ch of '김춘추') { i.value += ch; await wait(260); } await wait(500); go(); };
  }
};
S['B-04'] = {
  html: () => {
    const s = qp('s') || 'ok';
    const own2 = { ...OWN, 15: 1 };
    const body = s === 'ok' ? `<span class="pill" style="background:#ecfbf2;color:var(--ok)">✓ 정답</span><h3>정답! '나당 동맹' 땅을 차지했어요</h3>
      <div class="feed ok">김춘추는 648년 당에 건너가 당 태종과 동맹을 맺었어요. 2팀의 땅이 <b>5칸</b>이 되었어요.</div>`
      : s === 'bad' ? `<span class="pill" style="background:#fff0f0;color:var(--bad)">✕ 오답</span><h3>아쉬워요. 정답은 '김춘추'예요</h3><div class="feed bad">김춘추는 648년 당에 건너가 당 태종과 동맹을 맺었어요.</div><p class="muted" style="font-size:13px;margin-top:10px">차례가 3팀으로 넘어가요.</p>`
      : `<span class="pill" style="background:#fff4cf;color:#8a6500">💸 통행료</span><h3>1팀의 '황산벌 전투' 땅이에요</h3><div class="feed" style="background:var(--soft)">1팀에게 통행료 <b>100냥</b>을 냈어요. (2팀 980냥 → 880냥)</div>`;
    return `${boardScreen({ tok: [3, 15, 9, 20], own: s === 'ok' ? own2 : OWN, hl: 15, dice: 3, lands: [4, s === 'ok' ? 5 : 4, 3, 2] })}<div class="scrim" style="background:rgba(18,22,30,.25)"></div>
    <div class="modal" style="width:500px;text-align:center">${body}<button class="btn" style="width:100%;margin-top:18px" onclick="location.hash='B-05'">확인</button></div>`;
  }
};
S['B-05'] = {
  html: () => `${boardScreen({ coins: [1480, 1120, 870, 0], lands: [6, 5, 3, 0], now: 2, tok: [6, 15, 11, 20] })}
  <div class="modal" style="left:auto;right:28px;top:auto;bottom:24px;transform:none;width:430px;animation:up .6s var(--ease) both">
    <span class="pill" style="background:#efe8ff;color:#6b3fd4">👀 관전 퀴즈 · 4팀</span>
    <h3 style="font-size:19px">4팀은 코인을 모두 잃었어요.<br>관전 퀴즈 3개를 연속으로 맞히면<br>300냥을 받고 돌아올 수 있어요!</h3>
    <div style="display:flex;gap:6px;margin-top:14px;align-items:center;font-size:13px;font-weight:700">연속 정답 <span style="display:flex;gap:4px">${[1, 1, 0].map((o) => `<i style="width:28px;height:8px;border-radius:0;background:${o ? 'var(--ok)' : 'var(--soft2)'}"></i>`).join('')}</span> 2 / 3</div>
    <div style="margin-top:16px;padding:16px;border-radius:0;background:var(--soft);font-size:16px;font-weight:800;line-height:1.5">고구려가 나당 연합군에 멸망한 해는 668년이다.</div>
    <div class="opts" style="margin-top:12px"><button class="opt" style="justify-content:center;font-size:24px;color:var(--ok)">O</button><button class="opt" style="justify-content:center;font-size:24px;color:var(--bad)">X</button></div>
    <p class="muted" style="font-size:12px;margin-top:10px">관전 퀴즈 점수는 순위에 들어가지 않아요 · 도감을 보면서 풀어도 돼요</p>
  </div>`
};
S['B-06'] = {
  html: () => `${header('board')}<div class="page" style="text-align:center">
    <span class="pill dark a-up">게임 종료 · 25:00</span>
    <h1 class="h1 a-up d1" style="margin-top:12px;font-size:36px">게임 종료! 모두 수고했어요</h1>
    <div class="podium">
      <div class="pod p2"><div class="who"><i style="background:${TEAMS[0][1]}"></i>1팀<small>1,250냥 · 땅 6칸</small></div><div class="bl">2</div></div>
      <div class="pod p1"><div class="who"><i style="background:${TEAMS[1][1]}"></i>2팀 <span class="pill silla" style="padding:2px 8px">우리 팀</span><small>1,480냥 · 땅 7칸</small></div><div class="bl">🏆<span style="font-size:22px">1</span></div></div>
      <div class="pod p3"><div class="who"><i style="background:${TEAMS[2][1]}"></i>3팀<small>870냥 · 땅 4칸</small></div><div class="bl">3</div></div>
    </div>
    <div style="display:flex;gap:16px;justify-content:center;margin-top:22px">
      <div class="card a-up d6" style="padding:18px 22px;text-align:left;width:340px"><div class="muted" style="font-size:12px;font-weight:700">4위</div><b style="font-size:16px">4팀 · 700냥 · 땅 2칸</b></div>
      <div class="card a-up d7" style="padding:18px 22px;text-align:left;width:340px"><div class="muted" style="font-size:12px;font-weight:700">우리 팀 퀴즈 결과</div><b style="font-size:16px">2팀 정답률 78% (14문제 중 11개)</b></div>
    </div>
    <div class="gsay a-up d8" style="position:static;max-width:700px;margin:22px auto 0;background:var(--soft);box-shadow:none;text-align:left"><img src="${guideAv}" alt="">모두 수고했어! 이제 지금까지 틀린 문제를 돌아볼 시간이야.<a class="btn" href="#R-01" style="margin-left:auto">자기성찰 하러 가기 →</a></div>
  </div>`,
  init() { if (!CAP) setTimeout(() => confetti(70), 900); }
};

/* ---------- 자기성찰 ---------- */
const stepper = (n) => `<div class="stepper">${['틀린 문제 보기', '체크리스트', '한두 줄 성찰'].map((t, i) => `<span class="${i < n ? 'done' : i === n ? 'on' : ''}"><b>${i < n ? '✓' : i + 1}</b>${t}</span>${i < 2 ? '<i></i>' : ''}`).join('')}</div>`;
const WQ = [
  ['3차시 · ★주요 거점', '427년 도읍을 평양으로 옮긴 고구려의 왕은?', '광개토대왕', '장수왕', '광개토대왕의 아들 장수왕이 427년 국내성에서 평양으로 도읍을 옮기고 남진 정책을 폈어요.', true],
  ['3차시', '371년 평양성을 공격해 고국원왕을 전사시킨 백제의 왕은?', '성왕', '근초고왕', '근초고왕은 371년 평양성을 공격했어요. 성왕은 538년 사비로 도읍을 옮긴 왕이에요.'],
  ['4차시', '562년 대가야를 정복한 신라의 왕은?', '법흥왕', '진흥왕', '진흥왕은 562년 대가야를 정복해 가야 땅을 모두 차지했어요.'],
  ['6차시 · ★통일 관문', '사건 순서 배열 – 3·4번째 순서', '평양성 함락 → 고구려 내분', '고구려 내분 → 평양성 함락', '연개소문이 죽은 뒤 내분이 일어나 고구려가 약해졌고, 그 뒤 668년 평양성이 함락되었어요.', true],
  ['2차시 · 2번 틀림', '372년 불교를 받아들이고 태학을 세운 고구려의 왕은?', '미천왕', '소수림왕', '소수림왕은 372년 불교를 받아들이고 태학을 세웠어요.']];
S['R-01'] = {
  html: () => `${header('')}<div class="page">
    <div style="display:flex;justify-content:space-between;align-items:center" class="a-up">${stepper(0)}<span class="pill">🔒 나와 선생님만 볼 수 있어요</span></div>
    <h1 class="h1 a-up d1" style="margin-top:16px">지금까지 틀린 문제를 다시 볼까요?</h1>
    <p class="sub a-up d2">1~6차시 땅따먹기에서 틀린 문제 8개 중 5개를 골랐어요(주요 거점·여러 번 틀린 문제 먼저). 나머지 3개는 수업 후 복습함에 있어요.</p>
    <div class="rf"><div class="wq">${WQ.map(([m, q, a, r, ex, star], i) => `<div class="wqi d${i + 2}"><div class="n ${star ? 'star' : ''}">${star ? '★' : i + 1}</div><div><div class="meta">${m}</div><h4>${q}</h4><div class="ans"><span class="mine">내 답: ${a}</span><span class="right">정답: ${r}</span></div><div class="ex">${ex}</div></div><a class="lnk" href="#D-01" style="white-space:nowrap">📖 도감</a></div>`).join('')}</div>
    <div><div class="card a-up d3" style="padding:22px"><b style="font-size:16px">나의 땅따먹기 기록</b><div class="kpis" style="grid-template-columns:1fr 1fr;margin-top:12px"><div class="kpi"><small>전체 문제</small><b>54</b></div><div class="kpi"><small>정답률(첫 시도)</small><b>85%</b></div><div class="kpi"><small>틀린 문제</small><b>8</b></div><div class="kpi"><small>다시 풀어 맞힘</small><b>8</b></div></div>
      <p class="muted" style="font-size:13px;margin-top:14px;line-height:1.6">문제마다 내 답과 정답, 해설을 살펴본 뒤 체크리스트로 넘어가요.</p><a class="btn" href="#R-02" style="width:100%;margin-top:14px">체크리스트 하러 가기 →</a></div></div></div>
  </div>${fab()}`
};
const reasons = ['시기 혼동', '인물 혼동', '원인과 결과 혼동', '기타'];
S['R-02'] = {
  html: () => `${header('')}<div class="page">
    <div style="display:flex;justify-content:space-between;align-items:center">${stepper(1)}<span class="pill">🔒 나와 선생님만 볼 수 있어요</span></div>
    <h1 class="h1 a-up" style="margin-top:16px">스스로 점검해 볼까요?</h1>
    <div class="rf">
      <div class="wq">${WQ.slice(0, 4).map(([m, q, a, r, ex, star], i) => { const und = i === 3 || i === 2; const why = [1, 1, -1, -1][i]; return `<div class="wqi d${i + 1}" style="grid-template-columns:1fr auto"><div><div class="meta">${m}</div><h4>${q} <span class="muted" style="font-weight:600">→ ${r}</span></h4>${und ? '' : `<div class="chk">${reasons.map((t, k) => `<label class="${k === why ? 'on' : ''}"><span class="bx">${k === why ? '✓' : ''}</span>${t}</label>`).join('')}</div>`}</div><div class="seg"><button class="${und ? 'on' : ''}">이제 이해함</button><button class="${und ? '' : 'on warn2'}">아직 헷갈림</button></div></div>`; }).join('')}
        <p class="muted a-up d6" style="font-size:12.5px">'아직 헷갈림'을 고른 문제는 관련 도감 항목으로 이어져요.</p>
      </div>
      <div class="goal a-up d3"><b style="font-size:15px">하위목표별 점검</b>${[['나는 김춘추·김유신·계백·남생·문무왕이 한 일을 통일 과정의 사건과 연결할 수 있다.', 0], ['나는 삼국의 성장부터 통일까지 주요 인물·사건·유물에 관한 질문에 답할 수 있다.', 1], ['나는 나당 동맹부터 676년 삼국 통일까지 다섯 사건을 순서와 원인·결과에 맞게 정리할 수 있다.', 0]].map(([t, v]) => `<div style="padding:12px;border-radius:0;background:#fff"><p>${t}</p><div class="seg" style="margin-top:8px">${['잘함', '보통', '다시 볼래요'].map((x, k) => `<button class="${k === v ? 'on' : ''}">${x}</button>`).join('')}</div></div>`).join('')}<a class="btn" href="#R-03">다음 →</a></div>
    </div></div>${fab()}`,
  init() { $$('.seg').forEach((s) => s.querySelectorAll('button').forEach((b) => b.onclick = () => { s.querySelectorAll('button').forEach((x) => x.classList.remove('on', 'warn2')); b.classList.add('on'); if (b.textContent.includes('헷갈림')) b.classList.add('warn2'); })); $$('.chk label').forEach((l) => l.onclick = () => { l.classList.toggle('on'); l.querySelector('.bx').textContent = l.classList.contains('on') ? '✓' : ''; }); }
};
S['R-03'] = {
  html: () => {
    const done = qp('s') === 'done';
    return `${header('')}<div class="page">
    <div style="display:flex;justify-content:space-between;align-items:center">${stepper(done ? 3 : 2)}<span class="pill">🔒 나와 선생님만 볼 수 있어요</span></div>
    ${done ? `<div class="card done-card a-up" style="max-width:640px;margin:40px auto 0"><div class="ck">✓</div><h1 class="h1" style="margin-top:18px">제출 완료! 6차시 여행을 모두 마쳤어요</h1><p class="sub" style="font-size:15px;line-height:1.7">선생님이 일주일 안에 글로 피드백을 줄 거예요(점수 없음).<br>헷갈린 내용은 도감에서 언제든 다시 볼 수 있어요.</p><div style="display:flex;gap:10px;justify-content:center;margin-top:22px"><a class="btn line" href="#P-01">게시판에 후기 쓰기</a><a class="btn" href="#H-02">홈으로</a></div></div>`
    : `<h1 class="h1 a-up" style="margin-top:16px">한두 줄로 정리해 볼까요?</h1>
    <div class="rf"><div>
      <div class="frame a-up d1"><b>문장 틀</b><br>나는 <u></u>을/를 잘 이해했다.<br>나는 <u></u>이/가 헷갈려서 <u></u>을/를 다시 확인하고 싶다.</div>
      <p class="muted a-up d2" style="font-size:13px;margin:12px 0">예) 나는 광개토대왕과 장수왕의 업적이 헷갈려서 두 왕이 한 일을 다시 확인하고 싶다.</p>
      <textarea class="ta a-up d3" id="ta">${CAP ? '나는 나당 동맹부터 삼국 통일까지 순서를 잘 이해했다. 나는 백제와 고구려 왕들의 업적이 헷갈려서 근초고왕과 장수왕을 다시 확인하고 싶다.' : ''}</textarea>
      <div class="lockline">🔒 나와 선생님만 볼 수 있어요 · <span id="cnt2">0</span>자</div>
    </div>
    <div class="goal a-up d4"><b style="font-size:15px">내가 체크한 내용</b><div style="font-size:14px;line-height:1.9"><div>✓ 이제 이해함 · 2문제</div><div>△ 아직 헷갈림 · 2문제 (인물 혼동)</div><div>· 하위목표 1 잘함 · 2 보통 · 3 잘함</div></div><a class="btn" href="#R-03?s=done">제출하기</a></div></div>`}
  </div>${fab()}`;
  },
  init() {
    const ta = $('#ta'); if (!ta) return; const up = () => $('#cnt2').textContent = ta.value.length; ta.oninput = up; up();
    window.__demoWrite = async () => { const t = '나는 나당 동맹부터 삼국 통일까지 순서를 잘 이해했다. 나는 백제와 고구려 왕들의 업적이 헷갈려서 근초고왕과 장수왕을 다시 확인하고 싶다.'; ta.focus(); for (const ch of t) { ta.value += ch; up(); await wait(45); } };
  }
};

/* ---------- 도감 ---------- */
const DLIST = [['황산벌 전투', '사건 · 660년', 'var(--baekje)'], ['나당 동맹', '사건 · 648년', 'var(--silla)'], ['평양성 함락', '사건 · 668년', 'var(--goguryeo)'], ['매소성 전투', '사건 · 675년', 'var(--silla)'], ['기벌포 전투', '사건 · 676년', 'var(--silla)'], ['김춘추', '인물 · 신라', 'var(--silla)'], ['계백', '인물 · 백제', 'var(--baekje)'], ['광개토대왕릉비', '유물·유적 · 고구려', 'var(--goguryeo)']];
const dexPage = (sel, tab, body) => `${header('dex')}<div class="page">
  <h1 class="h1 a-up">역사의 단서를 모아 보세요</h1><p class="sub a-up d1">이야기에서 만난 인물, 사건, 유물·유적을 다시 살펴보세요.</p>
  <div class="tabs a-up d1">${['전체', '인물', '사건', '유물·유적'].map((t) => `<button class="${t === tab ? 'on' : ''}">${t}</button>`).join('')}</div>
  <div class="dex"><div class="dlist">${DLIST.map(([n, s, c], i) => `<a class="dli a-up d${Math.min(i + 1, 8)} ${n === sel ? 'on' : ''}" href="#${n === '광개토대왕릉비' ? 'D-02' : 'D-01'}" style="text-decoration:none;color:inherit"><span class="dt2" style="background:${c}"></span><div>${n}<small>${s}</small></div></a>`).join('')}</div>${body}</div></div>${fab()}`;
S['D-01'] = {
  html: () => dexPage('황산벌 전투', '전체', `<div class="dbody a-up d2"><div class="im" style="background-image:url(${IMG}hwangsan.jpg)" role="img" aria-label="황산벌에서 백제군과 신라군이 맞붙은 전투 장면 그림"></div><div>
    <div style="display:flex;gap:6px"><span class="pill baekje">백제</span><span class="pill silla">신라</span><span class="pill">사건</span><span class="pill">660년</span></div>
    <h2>황산벌 전투</h2>
    <p class="sum">660년 백제의 계백이 결사대 5,000명을 이끌고 황산벌(지금의 충남 논산 연산 일대)에서 김유신이 이끄는 신라군 5만과 싸운 전투예요.</p>
    <p class="more">백제군은 네 번 싸워 모두 이겼지만, 반굴과 화랑 관창의 희생으로 사기가 오른 신라군에게 끝내 패했어요. 계백은 이 싸움에서 전사했고, 같은 해 사비성이 함락되어 백제가 멸망했어요.</p>
    <div class="think"><small>💡 이렇게 생각해 보세요</small>계백이 적은 군사로 끝까지 싸운 까닭은 무엇이었을까요?</div>
    <div class="kws">${['#계백', '#김유신', '#사비성 함락', '#나당 연합군'].map((k) => `<span>${k}</span>`).join('')}</div>
    <div class="dacts"><a class="btn sm" href="#L-01">백제편 이야기에서 다시 보기 →</a><a class="btn sm line" href="#M-01">땅따먹기 '황산벌' 지역 보기 →</a></div></div></div>`)
};
S['D-02'] = {
  html: () => dexPage('광개토대왕릉비', '유물·유적', `<div class="dbody a-up d2"><div class="im" style="background-image:url(${IMG}stele.jpg);background-color:#f3ecdd;background-size:contain;background-repeat:no-repeat" role="img" aria-label="높이 약 6.4m의 네모난 돌기둥 모양 비석, 네 면에 한자가 빼곡히 새겨져 있음"></div><div>
    <div style="display:flex;gap:6px"><span class="pill goguryeo">고구려</span><span class="pill">유물·유적</span><span class="pill">414년</span></div>
    <h2>광개토대왕릉비</h2>
    <p class="sum">414년 장수왕이 아버지 광개토대왕의 업적을 기리기 위해 세운 비석이에요. 지금의 중국 지린성 지안에 있고 높이는 약 6.4m예요.</p>
    <p class="more">고구려의 건국 이야기, 광개토대왕이 넓힌 영토와 정복 활동, 왕릉을 지키는 사람들(수묘인)에 관한 내용이 새겨져 있어요.</p>
    <div class="think"><small>💡 이렇게 생각해 보세요</small>장수왕은 왜 아버지의 업적을 커다란 비석에 새겼을까요?</div>
    <div class="kws">${['#광개토대왕', '#장수왕', '#영락'].map((k) => `<span>${k}</span>`).join('')}</div>
    <div class="dacts"><a class="btn sm" href="#L-01">3차시 이야기에서 다시 보기 →</a><a class="btn sm line" href="#M-01">땅따먹기 '국내성' 지역 보기 →</a></div></div></div>`)
};
S['C-01'] = {
  html: () => `${S['D-01'].html()}<div class="scrim" style="inset:64px 0 0 0;background:rgba(18,22,30,.25)"></div>
  <div class="bot"><div class="h"><i>✦</i><div>AI 챗봇<br><small>도감과 수업 내용 안에서 답해요</small></div><button class="x2">✕</button></div>
    <div class="b" id="bb">
      <div class="bm u">매소성 전투는 어디서 일어났어요?</div>
      <div class="bm a" style="animation-delay:.9s">매소성 전투는 <b>675년</b> 신라가 당의 육군을 크게 물리친 싸움이에요. 매소성의 위치는 지금의 <b>경기도 연천</b> 일대로 보는 견해가 많아요. 이듬해인 676년 기벌포 전투에서 당의 수군까지 물리치면서 신라는 삼국 통일을 이루었어요.<br><span class="src">📖 근거: 도감 '매소성 전투'</span></div>
      <div class="sugg" style="animation-delay:1.3s"><button>기벌포 전투도 알려 줘</button><button>도감에서 관련 자료 보기</button><button>나당 전쟁은 왜 일어났어?</button></div>
    </div>
    <button class="ask"><span>👤</span><div>질문이 충분히 해소되지 않았나요?<small>선생님께 직접 질문하기 (1:1 채팅)</small></div><span class="ar">→</span></button>
    <div class="f"><div>궁금한 내용을 입력해 주세요</div><button>↑</button></div>
  </div>`
};

/* ---------- 게시판 ---------- */
S['P-01'] = {
  html: () => `${header('feed')}<div class="page">
    <h1 class="h1 a-up">우리 반 게시판</h1><p class="sub a-up d1">0차시에 정한 이름(실명 또는 닉네임)과 아바타로 활동해요 · 게시물은 선생님이 관리해요</p>
    <div class="feedwrap">
      <div class="side a-up d1"><a class="on" href="#P-01">🏠 홈</a><a href="#P-01">👤 내 피드</a><div style="font-size:12px;color:var(--mute);font-weight:700;margin:12px 14px 4px">해시태그</div><a href="#P-01">#인생네컷</a><a href="#P-01">#스토리캡처</a><a href="#P-01">#학습후기</a></div>
      <div class="posts">
        <div class="post d2"><div class="h">${ph3(0)}<div>하늘<small>#인생네컷 · 방금 전</small></div></div><div class="img two"><div style="background-image:url(${IMG}cut2.jpg)"></div><div style="background-image:url(${IMG}cut3.jpg)"></div></div><div class="tx">문무왕이랑 기벌포에서 한 컷 📸 드디어 6장 다 모았다!</div><div class="ac"><span class="lk"><span class="heart">♥</span> 12</span><span>💬 3</span></div></div>
        <div class="post d3"><div class="h">${ph3(2)}<div>바람<small>#스토리캡처 · 10분 전</small></div></div><div class="img" style="background-image:url(${IMG}palace.jpg);height:220px;position:relative"><div style="position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:80%;padding:12px 16px;border-radius:0;background:rgba(255,255,255,.95);font-weight:800;color:var(--bad)">⚠ 역사가 바뀌려 하고 있어!</div></div><div class="tx">이 경고 처음 봄ㅋㅋ 김춘추한테 혼자 싸우자고 했다가 혼남</div><div class="ac"><span class="lk">♥ 15</span><span>💬 6</span></div></div>
      </div>
      <div class="side a-up d3" style="gap:14px"><a class="btn" href="#P-02">＋ 새 게시물 올리기</a><div class="hot"><b style="font-size:14px">🔥 우리 반 인기 게시물</b>${[['cut2', '별빛', '황산벌 선택지에서 두 번 틀렸는데…', 8], ['cut3', '바람', '역사가 바뀌려 하고 있어!!', 15], ['cut1', '새벽', '수료증 받았다 🎓', 11]].map(([im, n, t, k]) => `<div><i style="background-image:url(${IMG}${im}.jpg)"></i><div>${t}<small>${n} · ♥ ${k}</small></div></div>`).join('')}</div></div>
    </div></div>${fab()}`
};
const EMO = ['🎉', '👑', '💛', '⚔️', '🏯', '📸', '🔥', '😆', '😱', '👍', '🐎', '🌸', '✨', '🙌', '💯', '🎓'];
const MYCUTS = [['cut1', '1차시', '삼국의 성립'], ['cut2', '2차시', '중앙 집권'], ['cut3', '3차시', '백제·고구려'], ['cut1', '4차시', '신라의 성장'], ['cut3', '5차시', '수·당과 고구려'], ['cut2', '6차시', '기벌포 · 문무왕']];
const FRAMES = [['기본', '#ffffff', '#16191f'], ['고구려', '#c8463d', '#fff'], ['백제', '#3f6fb5', '#fff'], ['신라', '#f2b705', '#16191f']];
S['P-02'] = {
  html: () => `${header('feed')}<div class="page" style="padding-top:18px">
    <a class="muted a-up" href="#P-01" style="font-size:13px;text-decoration:none">← 게시판으로</a>
    <h1 class="h1 a-up d1" style="margin-top:6px;font-size:28px">새 게시물 만들기</h1><p class="sub a-up d1">학습 중에 모은 인생네컷을 골라 프레임과 스티커로 꾸미고, 스토리 장면도 함께 올려요</p>
    <div class="compose">
      <div class="cprev a-up d2"><div class="post" style="border:0;border-radius:0;animation:none"><div class="h">${ph3(0)}<div>하늘<small>미리보기</small></div></div></div>
        <div class="canvas" id="cv">
          <div class="cframe" id="atCut" style="--fb:#f2b705;--ft:#16191f"><img id="cutImg" src="${IMG}cut2.jpg" alt="내 인생네컷"><div class="fcap"><b id="cutCap">6차시 · 기벌포 · 문무왕</b><small>Historia 인생네컷 · 하늘</small></div></div>
          <div class="story" id="atStory" style="background-image:url(${IMG}palace.jpg)"><span>김춘추: “당과 손을 잡아야 삼국을 하나로 만들 수 있어.”</span></div>
          <span class="stk" style="left:30px;top:16px">🎉</span><span class="stk" style="left:188px;top:20px;animation-delay:.15s">👑</span><span class="stk" style="left:46%;top:22px;animation-delay:.3s">💛</span>
        </div>
        <div style="padding:12px 18px;font-size:14px;line-height:1.6"><span id="ctx">기벌포까지 정복! 문무왕이랑 인생네컷 찍었다 📸 김춘추 대사도 같이 남겨 둠</span><div class="tags" id="ptags" style="margin-top:8px"></div></div>
      </div>
      <div class="card cpanel a-up d3">
        <div><div class="boxh">1. 내 인생네컷 고르기 <small>1~6차시에 모은 6장</small></div><div class="mycuts">${MYCUTS.map(([im, c, t], i) => `<button class="${i === 5 ? 'on' : ''}" data-i="${i}"><i style="background-image:url(${IMG}${im}.jpg)"></i><b>${c}</b><small>${t}</small></button>`).join('')}</div>
          <div class="attach2"><button class="on" data-t="atStory">🎬 스토리 캡처 함께 올리기</button><button data-t="cert">🎓 수료증 붙이기</button></div></div>
        <div><div class="boxh">2. 인생네컷 프레임 <small>나라 색 테두리 + 날짜·장소 문구</small></div><div class="frames">${FRAMES.map(([t, b, f], i) => `<button class="${i === 3 ? 'on' : ''}" data-b="${b}" data-f="${f}"><span style="background:${b}"></span>${t}</button>`).join('')}</div></div>
        <div><div class="boxh">3. 이모지 스티커 <small>눌러서 붙이기</small></div><div class="emos">${EMO.slice(0, 8).map((e, i) => `<button class="${[0, 1, 2].includes(i) ? 'on' : ''}">${e}</button>`).join('')}</div></div>
        <div><div class="boxh">4. 글 쓰기</div><textarea class="ta" id="cta">기벌포까지 정복! 문무왕이랑 인생네컷 찍었다 📸 김춘추 대사도 같이 남겨 둠</textarea></div>
        <div><div class="boxh">5. 해시태그 <small>직접 입력하고 Enter</small></div><div class="taginput"><span class="chips" id="tchips"></span><input id="tagin" placeholder="#태그 입력" maxlength="12"></div><div class="tags sug">${['#학습후기', '#보드게임', '#삼국통일'].map((t) => `<span>${t}</span>`).join('')}</div></div>
        <a class="btn" href="#P-01" style="justify-content:center">게시하기</a>
      </div>
    </div></div>${fab()}`,
  init() {
    const cv = $('#cv'); let tags = ['#인생네컷', '#신라편', '#기벌포'];
    const drawTags = () => { $('#tchips').innerHTML = tags.map((t, i) => `<span>${t}<button data-x="${i}" aria-label="${t} 지우기">×</button></span>`).join(''); $('#ptags').innerHTML = tags.map((t) => `<span class="on">${t}</span>`).join(''); $$('#tchips [data-x]').forEach((b) => b.onclick = () => { tags.splice(+b.dataset.x, 1); drawTags(); }); };
    const addTag = (v) => { v = v.trim().replace(/\s+/g, ''); if (!v) return; if (!v.startsWith('#')) v = '#' + v; if (!tags.includes(v) && tags.length < 6) tags.push(v); drawTags(); };
    $('#tagin').onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); addTag(e.target.value); e.target.value = ''; } };
    $$('.sug span').forEach((t) => t.onclick = () => addTag(t.textContent));
    drawTags();
    const addStk = (e) => { const s = document.createElement('span'); s.className = 'stk'; s.textContent = e; s.style.left = 10 + Math.random() * 75 + '%'; s.style.top = 10 + Math.random() * 70 + '%'; cv.appendChild(s); };
    $$('.emos button').forEach((b) => b.onclick = () => { b.classList.add('on'); addStk(b.textContent); });
    $$('.mycuts button').forEach((b) => b.onclick = () => { $$('.mycuts button').forEach((x) => x.classList.toggle('on', x === b)); const [im, c, t] = MYCUTS[+b.dataset.i]; const ci = $('#cutImg'); ci.src = IMG + im + '.jpg'; $('#cutCap').textContent = `${c} · ${t}`; const f = $('#atCut'); f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop'); });
    $$('.frames button').forEach((b) => b.onclick = () => { $$('.frames button').forEach((x) => x.classList.toggle('on', x === b)); $('#atCut').style.setProperty('--fb', b.dataset.b); $('#atCut').style.setProperty('--ft', b.dataset.f); });
    $$('.attach2 button').forEach((b) => b.onclick = () => { b.classList.toggle('on'); const t = $('#' + b.dataset.t); if (t) t.style.display = b.classList.contains('on') ? '' : 'none'; });
    $('#cta').oninput = (e) => { $('#ctx').textContent = e.target.value; };
    window.__demoCompose = async () => { $$('.mycuts button')[1].click(); await wait(700); $$('.mycuts button')[5].click(); await wait(600); $$('.frames button')[0].click(); await wait(500); $$('.frames button')[3].click(); await wait(500); for (const i of [3, 6]) { $$('.emos button')[i].click(); await wait(400); } const ti = $('#tagin'); for (const ch of '문무왕') { ti.value += ch; await wait(150); } addTag(ti.value); ti.value = ''; await wait(900); };
  }
};

/* ---------- 교사용 ---------- */
S['T-01'] = {
  html: () => `${theader('dash')}<div class="page">
    <div style="display:flex;align-items:flex-end;justify-content:space-between" class="a-up"><div><span class="pill dark">1~6차시 누적 · 11월 30일 15:32 기준</span><h1 class="h1" style="margin-top:10px">3학년 2반 학습 통계</h1></div><div style="display:flex;gap:8px"><button class="btn line sm">실시간 수업 시작 · 보드게임 열기 🔓</button><button class="btn sm">통계 내보내기</button></div></div>
    <div class="kpis">${[['평균 진행률', '86', '%', 86], ['정시 제출률', '81', '%', 81], ['평균 정답률(첫 시도)', '78', '%', 78], ['하위목표 모두 달성', '17', '/24명', 71]].map(([l, v, u, w], i) => `<div class="kpi a-up d${i + 1}"><small>${l}</small><b>${v}<span>${u}</span></b><div class="pbar"><i style="width:${w}%"></i></div></div>`).join('')}</div>
    <div class="sgrid">
      <div class="card a-up d3" style="padding:18px 20px"><div class="boxh">차시별 진행률 <small>학습 완료 학생 비율</small></div>
        ${[['0차시', 100], ['1차시', 100], ['2차시', 96], ['3차시', 92], ['4차시', 92], ['5차시', 88], ['6차시', 46]].map(([t, v], i) => `<div class="prow"><span>${t}</span><span class="pb"><i style="width:${v}%;${i === 6 ? 'background:var(--silla)' : ''}"></i></span><b style="text-align:right">${v}%</b></div>`).join('')}
        <div class="muted" style="font-size:12px;margin-top:10px">6차시는 실시간 수업 진행 중 · 마감 12월 7일</div></div>
      <div class="card a-up d4" style="padding:18px 20px"><div class="boxh">차시별 제출 현황 <small>정시 · 지각 · 미제출 (24명)</small></div>
        ${[['1차시', 22, 2], ['2차시', 21, 2], ['3차시', 17, 5], ['4차시', 19, 3], ['5차시', 18, 3]].map(([t, a, b]) => `<div class="prow" style="grid-template-columns:52px 1fr 70px"><span>${t}</span><span class="stack"><i style="width:${a / 24 * 100}%;background:var(--brand)"></i><i style="width:${b / 24 * 100}%;background:#f0b64a"></i></span><small class="muted" style="text-align:right">${a}·${b}·${24 - a - b}</small></div>`).join('')}
        <div class="lgd"><span style="--c:var(--ink)">정시</span><span style="--c:#f0b64a">지각 제출</span><span style="--c:var(--soft2)">미제출</span></div></div>
      <div class="card a-up d5" style="padding:18px 20px"><div class="boxh">하위목표 달성률 <small>자기성찰 · 퀴즈 결과 종합</small></div>
        ${[['인물과 통일 과정 사건 연결', 82], ['삼국 시대 전체 질문에 답하기', 76], ['다섯 사건 순서·원인과 결과', 71]].map(([t, v], i) => `<div class="prow" style="grid-template-columns:200px 1fr 44px"><span>${i + 1}. ${t}</span><span class="pb"><i style="width:${v}%"></i></span><b style="text-align:right">${v}%</b></div>`).join('')}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="card a-up d5" style="padding:18px 20px"><div class="boxh">정답률 분포 <small>학생 수</small></div><div class="hist">${[['~59%', 2], ['60~69', 4], ['70~79', 7], ['80~89', 8], ['90~', 3]].map(([t, n]) => `<div style="height:${n / 8 * 100}%"><b>${n}</b><small>${t}</small></div>`).join('')}</div></div>
        <div class="card a-up d6" style="padding:18px 20px"><div class="boxh">자주 틀린 문제</div><ol style="margin:10px 0 0 18px;font-size:12.5px;line-height:1.9;font-weight:600"><li>내분과 평양성 함락 순서 <span class="st r">41%</span></li><li>장수왕의 평양 천도 <span class="st r">33%</span></li><li>근초고왕과 성왕 구분 <span class="st y">25%</span></li></ol></div>
      </div>
    </div></div>`
};
const STU = [['하늘', '6차시 · 자기성찰', 100, '85%', '정시 6 · 지각 1', 'g', '제출'], ['별빛', '6차시 · 자기성찰', 100, '91%', '정시 7', 'g', '제출'], ['바람', '6차시 · 보드게임', 92, '88%', '정시 6', 'g', '작성 중'], ['새벽', '6차시 · 보드게임', 92, '86%', '정시 5 · 지각 1', 'y', '미제출'], ['도윤', '6차시 · 보드게임', 92, '79%', '정시 6', 'g', '미제출'], ['서아', '6차시 · 땅따먹기', 88, '72%', '정시 4 · 지각 2', 'y', '미제출'], ['지호', '5차시 · 대화형 스토리', 71, '64%', '정시 3 · 지각 2 · 미제출 1', 'r', '미제출'], ['민준', '6차시 · 땅따먹기', 88, '70%', '정시 5 · 지각 1', 'y', '미제출']];
S['T-02'] = {
  html: () => `${theader('stu')}<div class="page">
    <div style="display:flex;align-items:flex-end;justify-content:space-between" class="a-up"><div><span class="pill dark">● 6차시 실시간 수업 진행 중 · 32분 경과</span><h1 class="h1" style="margin-top:10px">학생별 현황</h1></div><div style="display:flex;gap:8px"><button class="btn line sm">지각·미제출만 보기</button><button class="btn sm">학부모 안내 내보내기</button></div></div>
    <div class="card a-up d2" style="padding:18px 20px 8px;margin-top:20px"><div class="boxh">학습자별 진행 · 평가 <small>정답률은 첫 시도 기준 · 학생이 아바타에 정한 이름으로 표시</small></div>
      <table class="tb" style="margin-top:8px"><thead><tr><th>이름</th><th>현재 위치</th><th>전체 진행률</th><th>땅따먹기 정답률</th><th>차시 제출</th><th>자기성찰</th></tr></thead><tbody>
      ${STU.map(([n, s, pr, r, sub, c, rf]) => `<tr><td><span class="nick">${ph3(STU.findIndex((x) => x[0] === n))}${n}</span></td><td>${s}</td><td><span style="display:inline-flex;align-items:center;gap:8px"><span class="pbar" style="width:90px;display:inline-block"><i style="width:${pr}%"></i></span>${pr}%</span></td><td>${r}</td><td><span class="st ${c}">${sub}</span></td><td><span class="st ${rf === '제출' ? 'g' : rf === '작성 중' ? 'y' : 'n'}">${rf}</span></td></tr>`).join('')}</tbody></table></div>
    </div>`
};
S['T-03'] = {
  html: () => `${theader('fb')}<div class="page">
    <h1 class="h1 a-up">자기성찰 피드백 <span class="muted" style="font-size:16px;font-weight:600">· 제출 18명 / 24명 · 마감 12월 7일</span></h1>
    <div class="tfb">
      <div class="card a-up d1" style="padding:22px">
        <div class="boxh"><span style="display:flex;align-items:center;gap:10px"><img src="${IMG}cut1.jpg" style="width:36px;height:36px;border-radius:50%;object-fit:cover">하늘</span><small>11월 30일 16:52 제출</small></div>
        <div class="sumrow"><span class="st g">이제 이해함 2</span><span class="st y">아직 헷갈림 2 · 인물 혼동</span><span class="st n">하위목표 1 잘함 · 2 보통 · 3 잘함</span></div>
        <div style="font-size:13px;font-weight:800;margin-top:18px">한두 줄 성찰</div>
        <div class="quote" style="margin-top:8px">나는 나당 동맹부터 삼국 통일까지 순서를 잘 이해했다. 나는 백제와 고구려 왕들의 업적이 헷갈려서 근초고왕과 장수왕을 다시 확인하고 싶다.</div>
        <div style="font-size:13px;font-weight:800;margin-top:18px">틀린 문제 (땅따먹기)</div>
        <div style="font-size:13px;line-height:1.9;margin-top:6px;color:var(--ink2)">★ 장수왕 평양 천도 – 광개토대왕으로 답함<br>근초고왕 평양성 공격 – 성왕으로 답함<br>진흥왕 대가야 정복 – 법흥왕으로 답함<br>★ 통일 관문 순서 배열 – 3·4번 바꿈</div>
      </div>
      <div class="card a-up d2" style="padding:22px">
        <div class="boxh">검토 기준</div>
        <div class="criteria">${['실제 응답 결과에 근거했나', '헷갈린 이유를 짚었나', '다시 볼 내용이 구체적인가'].map((t) => `<label><span class="bx">✓</span>${t}</label>`).join('')}</div>
        <div class="boxh" style="margin-top:18px">서술형 피드백 <small>점수 없이 글로만 전달돼요</small></div>
        <textarea class="ta" style="margin-top:10px;min-height:170px;font-size:14.5px">하늘아, 통일 과정의 순서는 정확하게 정리했구나. 근초고왕과 장수왕이 헷갈렸다고 했는데, 둘 다 '평양'과 관련이 있어서 그래. 근초고왕은 평양성을 '공격'했고, 장수왕은 평양으로 '도읍을 옮겼다'는 점을 비교해서 도감을 다시 보면 좋겠어.</textarea>
        <div style="display:flex;gap:10px;margin-top:14px"><button class="btn line" style="flex:1">임시 저장</button><button class="btn" style="flex:1">피드백 보내기</button></div>
      </div>
    </div></div>`
};


S['N-01'] = {
  html: () => subPage({ on: 'notice', img: 'stele.jpg', kick: '알림마당', en: 'Notice', cur: '공지사항',
    lnb: [['공지사항', 'N-01'], ['게시판', 'P-01'], ['AI 챗봇', 'C-01']],
    body: `<div class="srch"><div class="cnt">전체 <b>${NOTICES.length}</b>건</div><div class="f"><span>제목 ▾</span><input placeholder="검색어를 입력하세요" id="nq"><button class="b" id="nb">검색</button></div></div>
    <table class="bl"><thead><tr><th style="width:80px">번호</th><th>제목</th><th style="width:110px">작성자</th><th style="width:120px">등록일</th><th style="width:70px">조회</th></tr></thead><tbody id="nt">${NOTICES.map(([n, t, w, d, v]) => `<tr><td>${n === '공지' ? '<span class="ntag">공지</span>' : n}</td><td class="l">${t}</td><td>${w}</td><td>${d}</td><td>${v}</td></tr>`).join('')}</tbody></table>
    <div class="pg"><span>«</span><span>‹</span><span class="on">1</span><span>›</span><span>»</span></div>` }),
  init() { const go = () => { const q = $('#nq').value.trim(); $$('#nt tr').forEach((tr) => { tr.style.display = !q || tr.textContent.includes(q) ? '' : 'none'; }); }; $('#nb').onclick = go; $('#nq').onkeydown = (e) => { if (e.key === 'Enter') go(); }; }
};
const RES = [['avm_g_knit', '0차시', '', '히스토리아 이용 안내서', '0차시 · 아바타 만들기'], ['gwanggaeto', '1차시', '', '1차시 학습 안내서', '삼국과 가야의 형성'], ['geunchogo', '2차시', '', '2차시 학습 안내서', '중앙 집권 체제의 정비'], ['bukhansan', '3차시', '', '3차시 학습 안내서', '백제·고구려의 세력 확대'], ['crown', '4차시', '', '4차시 학습 안내서', '새로운 강자 신라'], ['yeongaesomun', '5차시', '', '5차시 학습 안내서', '수·당과 고구려'], ['hwangsan', '6차시', '', '6차시 학습 안내서', '삼국 통일의 과정'], ['cut2', '활동', 'o', '팀 대항 보드게임 규칙', '6차시 실시간 수업용']];
S['K-01'] = {
  html: () => subPage({ on: 'res', img: 'chiljido.jpg', kick: '자료마당', en: 'Library', cur: '학습자료',
    lnb: [['학습자료', 'K-01'], ['역사도감', 'D-01'], ['차시별 학습', 'W-01']],
    body: `<div class="info">히스토리아에서는 학습자 여러분이 삼국 시대 학습을 스스로 정리하는 데 도움이 되도록 차시별 학습 자료를 제공하고 있습니다.</div>
    <div class="books">${RES.map(([im, tag, c, t, d]) => `<div class="bk"><div class="cv"><img src="${IMG}${im}.jpg" alt=""><em class="${c}">${tag}</em></div><p>${t}</p><div class="m"><span>${d}</span><a class="pdf" href="#K-01" onclick="alert('PDF 자료는 준비 중이에요.');return false">PDF 보기</a></div></div>`).join('')}</div>` })
};
const WST = { '완료': 'd', '지각 제출': 'r', '오늘 · 실시간': 'i' };
S['W-01'] = {
  html: () => subPage({ on: 'learn', img: 'palace.jpg', kick: '학습공간', en: 'Learning', cur: '차시별 학습',
    lnb: [['오늘의 학습', 'H-02'], ['차시별 학습', 'W-01'], ['이야기 고르기', 'L-01'], ['자기성찰', 'R-01'], ['내 아바타', 'A-01']],
    body: `<div class="info">주 1차시 학습을 권장합니다. 지난 차시도 학습할 수 있으며, 기간이 지난 뒤 제출하면 지각 제출로 기록됩니다.<br>6차시 팀 대항 보드게임은 교사가 정한 시각에 모든 팀이 함께 시작합니다.</div>
    <div class="srch"><div class="cnt">전체 <b>${WEEKS.length}</b>개 차시</div></div>
    <table class="bl"><thead><tr><th style="width:90px">차시</th><th>학습 내용</th><th style="width:110px">권장 날짜</th><th style="width:130px">상태</th><th style="width:130px">바로가기</th></tr></thead><tbody>${WEEKS.map(([n, t, d, st]) => `<tr><td>${n}</td><td class="l">${t}</td><td>${d}</td><td><span class="sb ${WST[st] || 'w'}">${st}</span></td><td><a class="go" href="#${n === '0차시' ? 'A-01' : n === '6차시' ? 'H-02' : 'L-01'}">${n === '6차시' ? '오늘의 학습' : '다시 보기'} →</a></td></tr>`).join('')}</tbody></table>` })
};

/* ---------- 라우터 ---------- */
function route() {
  const raw = location.hash.slice(1) || 'H-01';
  const [id, q] = raw.split('?');
  HQ = new URLSearchParams(location.search); if (q) new URLSearchParams(q).forEach((v, k) => HQ.set(k, v));
  const scr = S[id] || S['H-01'];
  document.body.dataset.screen = id;
  $('#app').innerHTML = scr.html();
  window.scrollTo(0, 0);
  scr.init && scr.init();
}
window.addEventListener('hashchange', route);
window.HISTORIA = { S, route };
route();
})();
