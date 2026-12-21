{
const API = (window.API_URL || '').trim();
const PREVIEW = !API;

/* 절기 테마: config.js의 SEASON_THEME = 'christmas' 일 때만. 비우면 평상시 화면 */
if ((window.SEASON_THEME || '').trim() === 'christmas') {
  document.documentElement.classList.add('xmas');
  document.querySelectorAll('.xbadge, #xgreet, .xverse').forEach(e => { e.hidden = false; });
}

/* 미리보기용 예시 (API_URL이 비어 있을 때만 쓴다). 모양은 Apps Script homeData()와 같다 */
const SAMPLE = {
  settings: {
    church: '반둥한인반석교회', denom: '대한예수교장로회', name: '최해성 목사',
    greeting: '인도네시아 반둥에서 한인 성도들과 함께 말씀 위에 교회를 세워가고 있습니다. 귀한 기도로 동역해 주셔서 감사합니다.',
    photo: '', youtube: '', instagram: '', blog: '', missionfund: 'https://go.missionfund.org/haixing',
    kakao: '#', donateText: '보내주신 후원금은 인도네시아 선교 현장과 협력 선교사님들을 섬기는 데 소중히 사용되며, 매달 기도편지로 소식을 나누겠습니다.',
    bank: '예시은행', account: '000-0000-0000-00', holder: '최해성', idBank: 'BCA', idAccount: '000-000-0000', idHolder: 'CHOI', donateOn: '표시', palette: '1안', home: ''
  },
  letters: [
    {id: '2026-09', title: '은혜의 발자취 — 반둥반석교회 2026년 상반기 사역 소식', amen: 18, photos: [],
      topics: ['반석교회가 선교지와 교민을 품는 든든한 영적 고향이 되고, 새가족들이 믿음 안에 잘 정착하게 하소서.', '10월 노회 참석 및 한국 방문 일정을 안전하게 지켜 주소서.'],
      answer: '지난 2월 둘째 아이가 건강하게 회복되었습니다.',
      body: '안녕하세요. 인도네시아 반둥한인반석교회를 섬기고 있는 최해성 목사입니다.\n\n(미리보기 예시 본문입니다. 실제 화면에는 시트의 기도편지가 그대로 나옵니다.)'},
    {id: '2026-02', title: '긴급 중보 요청과 반둥반석교회 부임 두 달의 소식', amen: 0, photos: [], topics: [], answer: '', body: '(예시)'},
    {id: '2025-12', title: '2025년 성탄 인사', amen: 0, photos: [], topics: [], answer: '', body: '(예시)'},
    {id: '2020-01-2', title: '십자가의 길 — 말레이시아 조호르바루 개척의 첫발', amen: 0, photos: [], topics: [], answer: '', body: '(예시)'}
  ]
};

const $ = s => document.querySelector(s);
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
let toastTimer;
const toast = msg => {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 3400);
};
const post = d => PREVIEW
  ? new Promise(r => setTimeout(() => r({ok: true, dup: false}), 300))
  : fetch(API, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(d)}).then(r => r.json());
const label = id => { const m = String(id).match(/^(\d{4})-(\d{2})/); return m ? `${m[1]}년 ${Number(m[2])}월` : id; };
const thumb = id => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w1200`;
const homeUrl = () => location.href.split(/[?#]/)[0];
const isUrl = u => /^https?:\/\//.test(u || '');

const ICON = {
  youtube: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/>',
  instagram: '<path d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm4.9-8.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1zM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1C3.8 5.2 5.1 3.9 7.9 3.8 9 3.7 9.3 3.6 12 3.6zM12 2c-2.7 0-3 0-4.1.1C4.3 2.3 2.3 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.6 2.2 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.6-2.2-5.6-5.8-5.8C15 2 14.7 2 12 2z"/>',
  blog: '<path d="M4 17.3V20h2.7l8-8-2.7-2.7zm15.7-7.4a.8.8 0 0 0 0-1.1l-1.6-1.6a.8.8 0 0 0-1.1 0l-1.3 1.3 2.7 2.7zM12 20h8v-2h-6z"/>',
  kakao: '<path d="M12 3C6.5 3 2 6.5 2 10.8c0 2.8 1.9 5.2 4.7 6.6l-1 3.7c-.1.3.3.6.6.4l4.4-2.9c.4 0 .9.1 1.3.1 5.5 0 10-3.5 10-7.9S17.5 3 12 3z"/>',
  gallery: '<path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5z"/>',
  couple: '<path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>',
  church: '<path d="M18 12.22V9l-5-2.5V5h2V3h-2V1h-2v2H9v2h2v1.5L6 9v3.22L2 14v8h8v-4c0-1.1.9-2 2-2s2 .9 2 2v4h8v-8l-4-1.78zM13 10.5c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1z"/>',
  letter: '<path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>',
  message: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/>',
  donate: '<path d="M12 21s-7.5-4.6-9.4-9.2C1.4 8.6 3.4 5 7 5c2 0 3.3 1 5 2.8C13.7 6 15 5 17 5c3.6 0 5.6 3.6 4.4 6.8C19.5 16.4 12 21 12 21z"/>',
  hands: '<path d="M11 3.5v7.3L7.6 14.2a2 2 0 0 0-.6 1.4V21H5v-5.4a4 4 0 0 1 1.2-2.8L9 10V4.5a1 1 0 0 1 2-1zm2 0a1 1 0 0 1 2 1V10l2.8 2.8a4 4 0 0 1 1.2 2.8V21h-2v-5.4a2 2 0 0 0-.6-1.4L13 10.8z"/>'
};

let S = {}, LETTERS = [], cur = null;
const fixQuick = () => {
  const n = [...document.querySelectorAll('#quick a')].filter(a => !a.hidden).length;
  $('#quick').classList.toggle('odd', n % 2 === 1);
};


/* ── 테마: 설정 '색 조합'에 이름(예: 성탄절) 또는 키(xmas)를 넣는다. 주소 끝 ?theme=xmas 로 미리보기 ── */
const THEMES = {
  a: { name: '숲' }, b: { name: '바다' }, earth: { name: '흙빛' }, ink: { name: '먹' },
  advent: { name: '대림절', season: 'ADVENT · 대림절', verse: '일어나라 빛을 발하라 이는 네 빛이 이르렀고 여호와의 영광이 네 위에 임하였음이니라', ref: '이사야 60장 1절' },
  xmas: { name: '성탄절', season: 'CHRISTMAS · 성탄절', verse: '오늘 다윗의 동네에 너희를 위하여 구주가 나셨으니 곧 그리스도 주시니라', ref: '누가복음 2장 11절' },
  newyear: { name: '송구영신', season: 'NEW YEAR · 새해', verse: '보라 내가 새 일을 행하리니 이제 나타낼 것이라 너희가 그것을 알지 못하겠느냐', ref: '이사야 43장 19절' },
  lent: { name: '사순절', season: 'LENT · 사순절', verse: '그가 찔림은 우리의 허물 때문이요 그가 상함은 우리의 죄악 때문이라', ref: '이사야 53장 5절' },
  easter: { name: '부활절', season: 'EASTER · 부활절', verse: '나는 부활이요 생명이니 나를 믿는 자는 죽어도 살겠고', ref: '요한복음 11장 25절' },
  pentecost: { name: '성령강림절', season: 'PENTECOST · 성령강림절', verse: '오직 성령이 너희에게 임하시면 너희가 권능을 받고 예루살렘과 온 유대와 사마리아와 땅 끝까지 이르러 내 증인이 되리라', ref: '사도행전 1장 8절' },
  thanks: { name: '감사절', season: 'THANKSGIVING · 감사절', verse: '여호와께 감사하라 그는 선하시며 그 인자하심이 영원함이로다', ref: '시편 107편 1절' }
};
const themeKey = v => {
  v = String(v || '').trim(); if (v === 'christmas') v = 'xmas';
  if (THEMES[v]) return v;
  if (/^2/.test(v)) return 'b';
  const hit = Object.keys(THEMES).find(k => v && (THEMES[k].name === v || v.indexOf(THEMES[k].name) === 0 || THEMES[k].name.indexOf(v) === 0));
  return hit || 'a';
};
// 테마 꾸밈: 첫 화면 배지 · 인사 카드(절기만) · 맨 아래 말씀. 모양은 style.css html[data-deco=키]
const YR = new Date().getFullYear(), MO = new Date().getMonth();
const DECO = {
  a: { badge: '🌿 <i>Bandung</i> · Indonesia', fv: '그는 시냇가에 심은 나무가 철을 따라 열매를 맺으며 그 잎사귀가 마르지 아니함 같으니 그가 하는 모든 일이 다 형통하리로다', fr: '시편 1:3' },
  b: { badge: '🌊 <i>Bandung</i> · Indonesia', fv: '이는 물이 바다를 덮음 같이 여호와의 영광을 인정하는 것이 세상에 가득함이니라', fr: '하박국 2:14' },
  earth: { badge: '⛰ <i>Bandung</i> · Indonesia', fv: '그러므로 누구든지 나의 이 말을 듣고 행하는 자는 그 집을 반석 위에 지은 지혜로운 사람 같으리니', fr: '마태복음 7:24' },
  ink: { badge: '📖 <i>Bandung</i> · Indonesia', fv: '주의 말씀은 내 발에 등이요 내 길에 빛이니이다', fr: '시편 119:105' },
  advent: { badge: '🕯 <i>Advent</i> · 대림절', title: '🕯 <i>Advent</i>', greet: '다시 오실 주님을 기다리는 대림절입니다. 어둠 속에 비추시는 그 빛이 동역자님의 기다림 위에도 머물기를 기도합니다.' },
  xmas: { badge: `🎄 <i>Merry Christmas</i> · ${MO === 0 ? YR - 1 : YR}`, title: '🎄 <i>Merry Christmas</i>', greet: '가장 낮은 곳에 임하신 임마누엘 예수 그리스도의 평강이 동역자님의 가정과 일터 위에 가득하시기를 축복합니다.', fv: '지극히 높은 곳에서는 하나님께 영광이요<br>땅에서는 하나님이 기뻐하신 사람들 중에 평화로다', fr: '누가복음 2:14' },
  newyear: { badge: `✨ <i>Happy New Year</i> · ${MO >= 10 ? YR + 1 : YR}`, title: '✨ <i>Happy New Year</i>', greet: '지난 한 해를 지켜 주신 하나님께 감사드립니다. 새해에도 새 일을 행하시는 주님과 함께 걸어가시기를 축복합니다.', fr: '이사야 43:19 상' },
  lent: { badge: '✝ <i>Lent</i> · 사순절', title: '✝ <i>Lent</i>', greet: '주님의 고난을 묵상하는 사순절입니다. 우리 대신 상하신 그 사랑 앞에 함께 머무르기를 소망합니다.', fr: '이사야 53:5 상' },
  easter: { badge: '🌅 <i>He is Risen</i> · 부활절', title: '🌅 <i>He is Risen</i>', greet: '그리스도께서 죽음을 이기고 다시 사셨습니다. 부활의 생명과 소망이 동역자님의 가정과 일터에 가득하기를 축복합니다.' },
  pentecost: { badge: '🔥 <i>Pentecost</i> · 성령강림절', title: '🕊 <i>Pentecost</i>', greet: '약속하신 성령께서 교회에 임하신 날을 기억합니다. 반둥에서도, 동역자님의 자리에서도 복음의 증인으로 살아가도록 함께 기도합니다.' },
  thanks: { badge: '🌾 <i>Thanksgiving</i> · 감사절', title: '🌾 <i>Thanksgiving</i>', greet: '한 해 동안 베풀어 주신 은혜에 감사드립니다. 기도와 사랑으로 함께해 주신 동역자님께도 깊이 감사드립니다.' }
};
const applyTheme = v => {
  const k = themeKey(v), t = THEMES[k], x = k === 'xmas', d = DECO[k] || {}, root = document.documentElement;
  // 성탄은 요청서 #28~#30의 성탄 디자인(html.xmas)을 그대로 쓴다. 바탕 변수는 숲(a) 위에 덮어씀
  document.body.dataset.palette = x ? 'a' : k;
  root.classList.toggle('xmas', x);
  root.dataset.deco = k;
  document.body.classList.toggle('season', !!t.season && !x);
  const bd = $('.xbadge'); if (bd) { bd.innerHTML = d.badge || ''; bd.hidden = !d.badge; }
  const g = $('#xgreet');
  if (g) {
    g.hidden = !d.greet;
    if (d.greet) { g.querySelector('.xt').innerHTML = d.title; g.querySelector('p:last-child').textContent = d.greet; g.setAttribute('aria-label', t.name + ' 인사'); }
  }
  const fv = $('.xverse');
  if (fv) {
    const vt = d.fv || t.verse, vr = d.fr || (t.ref || '').replace(/(\d+)장 (\d+)[절편]/, '$1:$2').replace(/(\d+)편 (\d+)절/, '$1:$2');
    fv.hidden = !vt;
    if (vt) { fv.querySelector('p').innerHTML = `“${vt}”`; fv.querySelector('small').textContent = vr; }
  }
  const box = $('#season'); if (box) box.hidden = true; // 절기 말씀은 맨 아래(.xverse)로 옮김
};
// 우선순위: 주소의 ?theme= (미리보기) → 시트 '색 조합'(관리 화면에서 고른 테마) → config.js SEASON_THEME → 숲
// 시트 값이 비었거나 예전 기본값 '1안'이면 고르지 않은 것으로 본다
const pickTheme = v => {
  const q = new URLSearchParams(location.search).get('theme');
  if (q) return q;
  v = String(v || '').trim();
  if (v && v !== '1안') return v;
  return (window.SEASON_THEME || '').trim() === 'christmas' ? 'xmas' : v;
};
// 배너: 비면 기본(차밭), 'preset:키'면 assets/banners/키.jpg, 그 밖은 드라이브 사진 ID
// 주소 끝 ?banner= 가 있으면 그것이 먼저(관리 화면 미리보기). 시트 값을 기다리지 않고 바로 바뀐다
const applyBanner = v => {
  const q = new URLSearchParams(location.search).get('banner');
  if (q !== null) v = q;
  v = String(v || '');
  const hero = document.querySelector('.hero');
  if (!hero) return;
  if (!v || !/^(preset:[a-z]+|[\w-]{10,})$/.test(v)) { hero.style.removeProperty('--banner'); return; }
  const m = v.match(/^preset:([a-z]+)$/);
  const u = m ? new URL(`assets/banners/${m[1]}.jpg`, location.href).href : thumb(v).replace('w1200', 'w1600');
  hero.style.setProperty('--banner', `url("${u}")`);
};
applyTheme(pickTheme(''));
applyBanner('');

/* ── 설정 반영 ── */
const applySettings = s => {
  applyTheme(pickTheme(s.palette));
  const church = s.church || '반둥한인반석교회', denom = s.denom || '대한예수교장로회', name = s.name || '최해성 목사 · 한현아 사모';
  $('#church').textContent = `인도네시아 ${church} · ${denom}`;
  $('#pname').textContent = name.replace(/ (목사|사모)/g, '\u00A0$1');
  if (s.greeting) $('#greet').textContent = s.greeting;
  $('#sign').textContent = `인도네시아 ${church} (${denom}) · ${name}`;
  applyBanner(s.banner);
  if (s.photo) $('#avatar').innerHTML = `<img src="${esc(thumb(s.photo))}" alt="${esc(name)} 사진" onerror="this.src='assets/emblem.png'">`;

  // 후원 안내: 설정 '후원 안내 표시'가 '표시'일 때만 (타일·카드·#support 모두)
  const donOn = s.donateOn === '표시';
  $('#donate').hidden = !donOn;
  // 바로가기 6칸(요청서 #34): 부부 소개·사역 소개는 팝업. 유튜브·인스타·블로그는 사역 소개 팝업 안으로
  const links = [
    {k: 'couple', t: '최해성 · 한현아', s: '부부 소개', href: '#about'},
    {k: 'church', t: '사역 소개', s: '반둥 목회·선교 동역', href: '#ministry'},
    {k: 'letter', t: '기도편지', s: '이번 달 소식·기도제목', href: '#letter'},
    {k: 'gallery', t: '사역 현장', s: '사진과 영상', href: '#gallery'},
    {k: 'kakao', t: '카카오톡 소식방', s: '새 소식 받아 보기', href: s.kakao},
    {k: 'message', t: '안부 · 기도 남기기', s: '두 분께 직접 전해져요', href: '#message'},
    {k: 'donate', t: '후원 안내', s: '미션펀드 · 계좌', href: '#donate'}
  ].filter(l => (l.k !== 'donate' || donOn) && (l.href && l.href[0] === '#' || isUrl(l.href) || PREVIEW));
  [['#pmYt', s.youtube], ['#pmIg', s.instagram], ['#pmBl', s.blog]].forEach(([sel, u]) => { const a = $(sel); a.hidden = !isUrl(u); if (isUrl(u)) a.href = u; });
  if (s.photo) { const im = $('#paPhoto'); im.src = thumb(s.photo); im.hidden = false; im.onerror = () => { im.hidden = true; }; }
  $('#quick').innerHTML = links.map(l =>
    `<a href="${esc(l.href || '#')}" data-k="${l.k}"${isUrl(l.href) ? ' target="_blank" rel="noopener"' : ''}${l.k === 'gallery' && !PREVIEW && !G.cats.length && !G.videos.length ? ' hidden' : ''}>` +
    `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[l.k]}</svg><b>${esc(l.t)}</b><small>${esc(l.s)}</small></a>`
  ).join('');
  fixQuick();

  if (isUrl(s.kakao) || (PREVIEW && s.kakao)) { $('#kakaoBtn').href = s.kakao; $('#kakaoBox').hidden = false; }
  else { $('#subForm').hidden = false; $('#emailOpen').hidden = true; }   // 소식방이 없으면 이메일 입력란을 바로 보인다
  if (s.donateText) $('#donateText').textContent = s.donateText;
  if (isUrl(s.missionfund)) $('#mfLink').href = s.missionfund;
  [['#acctKr', s.bank, s.account, s.holder], ['#acctId', s.idBank, s.idAccount, s.idHolder]].forEach(([sel, bank, acc, holder]) => {
    if (!acc) return;
    const box = $(sel);
    // 1줄: 은행 + 계좌번호, 2줄: 예금주. 이름·번호가 중간에서 끊기지 않게 nowrap
    box.querySelector('[data-t]').innerHTML = `${bank ? esc(bank) + ' ' : ''}<span class="nw">${esc(acc)}</span>`
      + (holder ? `<span class="hd">예금주 <span class="nw">${esc(holder)}</span></span>` : '');
    box.querySelector('[data-copy]').addEventListener('click', () => copy(String(acc).replace(/\s/g, ''), '계좌번호가 복사되었습니다.'));
    box.hidden = false;
  });
};

$('#quick').addEventListener('click', e => {
  const a = e.target.closest('a');
  if (a && a.getAttribute('href') === '#') { e.preventDefault(); toast('설정 탭에 주소를 넣으면 연결됩니다.'); }
});

/* ── 편지 표시 ── */
// 관리 화면 편집기 표시: **굵게**, [c1]~[c4]색 글자[/c] (1 테마색·2 강조색·3 빨강·4 회색)
const mark = t => esc(t).replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>').replace(/\[c([1-4])\]([\s\S]*?)\[\/c\]/g, '<span class="tc$1">$2</span>').replace(/\n/g, '<br>');
const renderBody = text => String(text || '').split(/\n{2,}/).map(p => p.trim()).filter(Boolean).map(p =>
  /^["“]/.test(p) ? `<blockquote>${mark(p)}</blockquote>` : `<p>${mark(p)}</p>`
).join('');

let pi = 0, pn = 0;
const showCount = () => {
  $('#pcount').textContent = `${pi + 1} / ${pn}`;
  $('#prev').disabled = pi === 0;
  $('#next').disabled = pi >= pn - 1;
};
const go = i => {
  pi = Math.max(0, Math.min(pn - 1, i));
  $('#track').scrollTo({left: $('#track').clientWidth * pi, behavior: 'smooth'});
  showCount();
};

const drawAmen = L => {
  const done = store.get('amen-' + L.id) === '1';
  $('#amen').innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON.hands}</svg>` +
    (done ? `함께 기도했습니다 · ${L.amen}명` : `함께 기도합니다 · ${L.amen}명`);
  $('#amen').setAttribute('aria-pressed', done ? 'true' : 'false');
};

const viewed = new Set();
const show = (L, scroll) => {
  cur = L;
  const latest = L === LETTERS[0];
  $('#badge').textContent = label(L.id) + (latest ? '호 · 최신' : ' · 지난 편지');
  $('#badge').classList.toggle('old', !latest);
  $('#lt').textContent = L.title;

  pn = L.photos.length;
  pi = 0;
  $('#photos').hidden = !pn;
  $('#track').innerHTML = L.photos.map((id, n) =>
    `<figure><img src="${esc(thumb(id))}" alt="기도편지 사진 ${n + 1}" loading="lazy"></figure>`).join('');
  $('#track').scrollLeft = 0;
  $('#pnav').hidden = $('#phint').hidden = pn < 2;
  showCount();

  $('#pray').hidden = !L.topics.length;
  $('#topics').innerHTML = L.topics.map(t => `<li>${esc(t)}</li>`).join('');
  drawAmen(L);

  $('#answer').hidden = !L.answer;
  $('#answerText').textContent = L.answer || '';
  $('#body').innerHTML = renderBody(L.body);
  $('#back').hidden = latest;

  if (!viewed.has(L.id)) { viewed.add(L.id); if (!PREVIEW) post({action: 'view', id: L.id}).catch(() => {}); }
  if (scroll) $('#letter').scrollIntoView({behavior: 'smooth'});
};

/* ── 지난 기도편지 ── */
const renderArchive = () => {
  const past = LETTERS.slice(1);
  $('#archive').hidden = !past.length;
  const years = [];
  past.forEach(L => {
    const y = L.id.slice(0, 4);
    let g = years.find(x => x.y === y);
    if (!g) years.push(g = {y, items: []});
    g.items.push(L);
  });
  $('#years').innerHTML = years.map((g, i) =>
    `<details${i === 0 ? ' open' : ''}><summary>${g.y}년 (${g.items.length}편)</summary><ul class="past">` +
    g.items.map(L => `<li><button type="button" data-id="${esc(L.id)}"><small>${esc(label(L.id))}</small><b>${esc(L.title)}</b></button></li>`).join('') +
    '</ul></details>').join('');
};
$('#years').addEventListener('click', e => {
  const b = e.target.closest('.past button');
  if (!b) return;
  const L = LETTERS.find(x => x.id === b.dataset.id);
  if (L) { history.replaceState(null, '', '#l-' + L.id); show(L, true); }
});
$('#back').addEventListener('click', () => { history.replaceState(null, '', location.pathname); show(LETTERS[0], true); });

/* ── 사진 넘기기 ── */
$('#prev').addEventListener('click', () => go(pi - 1));
$('#next').addEventListener('click', () => go(pi + 1));
$('#track').addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') go(pi - 1);
  if (e.key === 'ArrowRight') go(pi + 1);
});
let st;
$('#track').addEventListener('scroll', () => {
  clearTimeout(st);
  st = setTimeout(() => { pi = Math.round($('#track').scrollLeft / Math.max(1, $('#track').clientWidth)); showCount(); }, 80);
});

/* ── 아멘 ── */
$('#amen').addEventListener('click', () => {
  const L = cur;
  if (!L || store.get('amen-' + L.id) === '1') return;
  store.set('amen-' + L.id, '1');
  L.amen += 1;
  drawAmen(L);
  toast('귀한 기도로 동역해 주셔서 감사합니다.');
  post({action: 'amen', id: L.id}).then(r => { if (r && r.ok && r.amen) { L.amen = r.amen; if (cur === L) drawAmen(L); } }).catch(() => {});
});

/* ── 글자 크기 ── */
const setFs = v => {
  document.body.classList.toggle('big', v === 'l');
  document.querySelectorAll('[data-fs]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fs === v ? 'true' : 'false'));
  store.set('fs', v);
};
document.querySelectorAll('[data-fs]').forEach(b => b.addEventListener('click', () => setFs(b.dataset.fs)));
setFs(store.get('fs') === 'l' ? 'l' : 'n');

/* ── 복사 ── */
const copy = async (text, ok) => {
  try { await navigator.clipboard.writeText(text); toast(ok); }
  catch (e) { toast(text); }
};

/* ── 공유: (휴대폰) 카카오톡 피드 카드 → 휴대폰 기본 공유 → 주소 복사 ── */
const SITE = 'https://chs820507.github.io/ministry-home/';
const KKEY = (window.KAKAO_JS_KEY || '').trim();
const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
let kakaoReady = null;
const loadKakao = () => kakaoReady || (kakaoReady = new Promise((ok, no) => {
  if (window.Kakao) return ok(window.Kakao);
  const sc = document.createElement('script');
  sc.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js';
  sc.crossOrigin = 'anonymous';
  sc.onload = () => ok(window.Kakao);
  sc.onerror = () => { kakaoReady = null; no(new Error('kakao sdk')); };
  document.head.appendChild(sc);
}));
if (KKEY) loadKakao().catch(() => {});

const monthOf = L => { const m = String(L.id).match(/^\d{4}-(\d{2})/); return m ? Number(m[1]) + '월' : label(L.id); };
const isXmas = () => document.documentElement.classList.contains('xmas');
const cardOf = () => (window.KAKAO_CARD || {})[isXmas() ? 'christmas' : 'normal'] || {};
const summaryOf = L => {
  const xmas = isXmas(), CARD = cardOf();
  const map = window.KAKAO_SUMMARY || {};
  const own = (L.summary || map[String(L.id).slice(0, 7)] || '').trim();
  // 성탄: 고정 인사가 우선. 평상시: 그 달 요약 → 평상시 기본 문구 → 제목으로 자동 문구
  const s = xmas ? ((CARD.desc || '').trim() || own) : (own || (CARD.desc || '').trim());
  return s || `「${L.title}」 소식을 전합니다. [새 소식 보기]를 누르시면 사진과 기도제목을 보실 수 있습니다.`;
};
const shareKakao = async L => {
  const CARD = cardOf();
  const K = await loadKakao();
  if (!K.isInitialized()) K.init(KKEY);
  const link = {mobileWebUrl: SITE, webUrl: SITE};
  const tpl = (CARD.title || '').trim() || '샬롬! 최해성 목사 · 한현아 사모의 [{월} 기도편지]가 도착했습니다.';
  const o = {
    objectType: 'feed',
    content: {
      title: tpl.replace('{월}', monthOf(L)),
      description: summaryOf(L),
      imageUrl: SITE + (CARD.image || 'assets/kakao-card.jpg') + '?v=' + (window.KAKAO_IMG_V || '1'),
      imageWidth: 1200, imageHeight: 900,
      link
    },
    buttons: [
      {title: '새 소식 보기', link}
    ]
  };
  K.Share.sendDefault(o);
};

$('#share').addEventListener('click', async () => {
  if (KKEY && cur) {
    try { await shareKakao(cur); return; } catch (e) { /* 아래 방식으로 대신한다 */ }
  }
  const url = homeUrl();
  if (isMobile && navigator.share) {
    try { await navigator.share({title: document.title, text: cur ? `${label(cur.id)} 기도편지 · ${cur.title}` : document.title, url}); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  copy(url, '사역 홈 주소가 복사되었습니다. 카카오톡 대화창에 붙여넣어 보내실 수 있습니다.');
});

/* ── 구독 ── */
$('#subForm').hidden = true;
$('#emailOpen').addEventListener('click', () => {
  $('#subForm').hidden = false;
  $('#emailOpen').hidden = true;
  $('#emailOpen').setAttribute('aria-expanded', 'true');
  $('#sName').focus();
});
const busy = (form, on) => { const b = form.querySelector('[type=submit]'); b.disabled = on; b.style.opacity = on ? .6 : 1; };
$('#subForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, err = $('#subErr');
  if (f.website.value) return;
  const name = $('#sName').value.trim(), email = $('#sEmail').value.trim();
  if (!name) { err.textContent = '이름을 적어 주세요.'; $('#sName').focus(); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = '이메일 주소를 확인해 주세요.'; $('#sEmail').focus(); return; }
  if (!$('#sAgree').checked) { err.textContent = '개인정보 수집·이용에 동의해 주셔야 신청하실 수 있습니다.'; return; }
  err.textContent = '';
  busy(f, true);
  post({action: 'subscribe', name, email, relation: $('#sRel').value.trim(), agree: true, website: f.website.value})
    .then(r => {
      if (!r || !r.ok) throw new Error(r && r.msg);
      $('#subDone').textContent = r.dup
        ? '이미 등록되어 있는 이메일입니다. 앞으로도 새 기도편지 소식을 계속 전해드리겠습니다.'
        : '신청해 주셔서 감사합니다. 입력하신 이메일로 안내 메일을 보내드렸습니다.';
      f.hidden = true;
      $('#emailOpen').hidden = true;
      $('#subDone').hidden = false;
    })
    .catch(() => { err.textContent = '잠시 연결이 원활하지 않습니다. 조금 뒤에 다시 눌러 주세요.'; })
    .finally(() => busy(f, false));
});

/* ── 안부 ── */
$('#msgForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.website.value) return;
  const miss = [['#mName', '보내는 분 성함을'], ['#mContact', '회신받으실 연락처를'], ['#mText', '안부나 기도제목을']].find(([s]) => !$(s).value.trim());
  if (miss) { $('#msgErr').textContent = miss[1] + ' 적어 주세요.'; $(miss[0]).focus(); return; }
  $('#msgErr').textContent = '';
  busy(f, true);
  post({action: 'message', name: $('#mName').value.trim(), contact: $('#mContact').value.trim(), text: $('#mText').value.trim(), website: f.website.value})
    .then(r => {
      if (!r || !r.ok) throw new Error();
      f.hidden = true;
      $('#msgDone').hidden = false;
    })
    .catch(() => { $('#msgErr').textContent = '잠시 연결이 원활하지 않습니다. 조금 뒤에 다시 눌러 주세요.'; })
    .finally(() => busy(f, false));
});

/* ── 구독 해지 링크 (?unsub=코드) ── */
const unsub = new URLSearchParams(location.search).get('unsub');
if (unsub) {
  $('#unsub').hidden = false;
  post({action: 'unsubscribe', token: unsub}).then(r => {
    $('#ut').textContent = r && r.ok ? '기도편지 구독이 해지되었습니다' : '이미 해지되었거나 확인할 수 없는 주소입니다';
    $('#uText').textContent = r && r.ok
      ? '그동안 반둥 사역에 마음을 모아 주셔서 감사했습니다. 앞으로 기도편지 메일이 발송되지 않습니다. 언제든 다시 소식을 받고 싶으시면 사역 홈에서 새로 신청하실 수 있습니다.'
      : '도움이 필요하시면 사역 홈 아래쪽 안부 남기기로 알려 주세요.';
  }).catch(() => { $('#ut').textContent = '잠시 연결이 원활하지 않습니다'; $('#uText').textContent = '메일의 해지 링크를 조금 뒤에 다시 눌러 주세요.'; });
}

/* ── 사역 사진·영상 ── */
let G = {cats: [], videos: []}, gCat = 0, gShown = 12, gList = [], lbI = 0;
const thumbS = id => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w480`;
const thumbL = id => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w1600`;
const catLabel = n => String(n).replace(/^\d{1,2}[._)]\s*/, '');
const setMode = m => {
  document.querySelectorAll('#gMode button').forEach(b => b.setAttribute('aria-selected', b.dataset.m === m ? 'true' : 'false'));
  $('#gPhotos').hidden = m !== 'p';
  $('#gVideos').hidden = m !== 'v';
};
const renderPhotos = () => {
  $('#gCats').innerHTML = G.cats.length > 1 ? G.cats.map((c, i) =>
    `<button type="button" role="tab" data-i="${i}" aria-selected="${i === gCat}">${esc(catLabel(c.name))}<span>(${c.albums.reduce((n, a) => n + a.photos.length, 0)})</span></button>`).join('') : '';
  const c = G.cats[gCat];
  gList = [];
  if (c) c.albums.forEach(a => a.photos.forEach(id => gList.push({id, alb: a.name})));
  let html = '', last = null;
  gList.slice(0, gShown).forEach((it, i) => {
    if (it.alb !== last) {
      if (last !== null) html += '</div>';
      html += (it.alb ? `<h3 class="alb">${esc(it.alb)}</h3>` : '') + '<div class="grid">';
      last = it.alb;
    }
    html += `<button type="button" data-i="${i}"><img src="${esc(thumbS(it.id))}" alt="사역 사진 ${i + 1}" loading="lazy"></button>`;
  });
  if (last !== null) html += '</div>';
  $('#gGrid').innerHTML = html;
  $('#gMore').hidden = gList.length <= gShown;
};
const renderVideos = () => {
  $('#gVideos').innerHTML = G.videos.map((v, i) =>
    `<figure class="vid${v.shorts ? ' short' : ''}"><button type="button" data-v="${i}" aria-label="${esc(v.title)} 재생">` +
    `<img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy"><span class="play" aria-hidden="true"></span></button>` +
    `<figcaption>${v.cat ? `<small class="vcat">${esc(v.cat)}</small>` : ''}<b>${esc(v.title)}</b>${v.desc ? `<small>${esc(v.desc)}</small>` : ''}</figcaption></figure>`).join('');
};
const renderGallery = () => {
  const hp = G.cats.length > 0, hv = G.videos.length > 0;
  $('#gallery').hidden = !hp && !hv;
  const tile = $('#quick [data-k="gallery"]');
  if (tile) { tile.hidden = $('#gallery').hidden; fixQuick(); }
  $('#gMode').hidden = !(hp && hv);
  renderPhotos();
  renderVideos();
  setMode(hp ? 'p' : 'v');
};
$('#gMode').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
$('#gCats').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  gCat = Number(b.dataset.i);
  gShown = 12;
  renderPhotos();
});
$('#gMore').addEventListener('click', () => { gShown += 12; renderPhotos(); });
$('#gVideos').addEventListener('click', e => {
  const b = e.target.closest('button[data-v]');
  if (!b) return;
  const v = G.videos[Number(b.dataset.v)];
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&playsinline=1&rel=0`;
  f.title = v.title;
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  b.replaceWith(f);
});

const lbShow = i => {
  lbI = (i + gList.length) % gList.length;
  $('#lbImg').src = thumbL(gList[lbI].id);
  $('#lbImg').alt = `사역 사진 ${lbI + 1}`;
  $('#lbCount').textContent = `${lbI + 1} / ${gList.length}`;
};
const lbOpen = i => { lbShow(i); $('#lb').hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); };
const lbClose = () => { $('#lb').hidden = true; document.body.style.overflow = ''; };
$('#gGrid').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) lbOpen(Number(b.dataset.i)); });
$('#lbClose').addEventListener('click', lbClose);
$('#lbPrev').addEventListener('click', () => lbShow(lbI - 1));
$('#lbNext').addEventListener('click', () => lbShow(lbI + 1));
$('#lb').addEventListener('click', e => { if (e.target.id === 'lb') lbClose(); });
document.addEventListener('keydown', e => {
  if ($('#lb').hidden) return;
  if (e.key === 'Escape') lbClose();
  if (e.key === 'ArrowLeft') lbShow(lbI - 1);
  if (e.key === 'ArrowRight') lbShow(lbI + 1);
});
let tx = null;
$('#lb').addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, {passive: true});
$('#lb').addEventListener('touchend', e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 50) lbShow(lbI + (dx < 0 ? 1 : -1));
  tx = null;
});

/* ── 시작 ── */
const start = data => {
  S = data.settings || {};
  LETTERS = (data.letters || []).map(L => ({...L, amen: Number(L.amen) || 0, photos: L.photos || [], topics: L.topics || []}));
  applySettings(S);
  if (!LETTERS.length) { $('#lt').textContent = '첫 기도편지를 준비하고 있습니다.'; $('#share').hidden = true; return; }
  const h = decodeURIComponent(location.hash).match(/^#l-(.+)$/);
  show((h && LETTERS.find(x => x.id === h[1])) || LETTERS[0], false);
  renderArchive();
  if (h) $('#letter').scrollIntoView();
  if (location.hash === '#support' && !$('#donate').hidden) $('#donate').scrollIntoView();   // 후원 안내로 바로 여는 링크(…/#support). 숨김이면 맨 위
};

/* ── 소개 팝업: 바로가기 #about·#ministry, 주소 끝 #about 으로 바로 열기. 휴대폰 뒤로 가기로 닫힘 ── */
const POPS = {'#about': 'popAbout', '#ministry': 'popMin'};
let popOpen = null;
const closePop = (fromHistory) => {
  if (!popOpen) return;
  const d = popOpen; popOpen = null;
  if (d.open) d.close();
  document.body.classList.remove('popopen');
  if (!fromHistory && history.state && history.state.pop) history.back();
};
const openPop = id => {
  const d = document.getElementById(id);
  if (!d || typeof d.showModal !== 'function') return false;
  if (popOpen && popOpen !== d) { popOpen.close(); }
  else if (!popOpen) history.pushState({pop: 1}, '');
  popOpen = d; if (!d.open) d.showModal(); d.querySelector('.pin').scrollTop = 0;
  document.body.classList.add('popopen');
  return true;
};
addEventListener('popstate', () => closePop(true));
document.querySelectorAll('.pop').forEach(d => {
  d.addEventListener('click', e => {
    if (e.target === d) return closePop();                       // 바깥(어두운 배경) 누르면 닫힘
    const b = e.target.closest('[data-close],[data-open],[data-go]');
    if (!b) return;
    if (b.dataset.open) return openPop(b.dataset.open);
    if (b.dataset.close !== undefined) return closePop();
    const go = b.dataset.go; closePop();
    setTimeout(() => { const t = $(go); if (t && !t.hidden) t.scrollIntoView({behavior: 'smooth'}); else if (go === '#gallery') toast('사역 사진을 준비하고 있습니다.'); }, 60);
  });
  d.addEventListener('cancel', e => { e.preventDefault(); closePop(); });   // Esc 키
});
document.addEventListener('click', e => {
  const a = e.target.closest('#quick a');
  if (a && POPS[a.getAttribute('href')] && openPop(POPS[a.getAttribute('href')])) e.preventDefault();
});
if (POPS[location.hash]) addEventListener('load', () => openPop(POPS[location.hash]));

if (PREVIEW) {
  $('#sample').hidden = false;
  start(SAMPLE);
} else {
  if (location.hash === '#support') addEventListener('load', () => { if (!$('#donate').hidden) $('#donate').scrollIntoView(); });
  fetch(API).then(r => r.json()).then(start).catch(() => {
    $('#lt').textContent = '기도편지를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.';
  });
  fetch(API + '?action=gallery').then(r => r.json()).then(d => {
    G = {cats: d.cats || [], videos: d.videos || []};
    renderGallery();
  }).catch(() => {});
}
}
