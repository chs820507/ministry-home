{
/* ── 시안용 예시 데이터 ──
   3단계에서는 이 객체 대신 Apps Script API(getHome)의 응답을 받는다. 모양은 같게 유지한다. */
const DATA = {
  links: [
    {k: 'yt', t: '유튜브 설교', s: '주일·새벽 말씀 보기', href: '#'},
    {k: 'ig', t: '인스타그램', s: '반둥 일상과 소식', href: '#'},
    {k: 'bl', t: '블로그', s: '목회 묵상과 글', href: '#'},
    {k: 'mf', t: '후원 안내', s: '미션펀드 바로가기', href: '#'}
  ],
  letter: {
    id: '2026-12',
    month: '2026년 12월호',
    title: '반둥의 우기(雨期) 속에서 올려드리는 성탄 인사',
    amen: 18,
    photos: [
      {cap: '예시 사진 · 주일 예배', c1: '#7FA38F', c2: '#2F5D4C'},
      {cap: '예시 사진 · 성탄 준비', c1: '#D9A273', c2: '#8C4A2B'},
      {cap: '예시 사진 · 우기의 반둥', c1: '#8FA6BF', c2: '#33506E'}
    ],
    topics: [
      '주일 강단에서 선포되는 말씀마다 살아 역사하여, 반둥의 한인 성도들이 이국 땅에서도 흔들리지 않는 믿음의 뿌리를 내리게 하소서.',
      '연말을 맞아 생업과 사업 현장에서 수고하는 성도들의 가정에 주님의 평안과 채우심이 넘치게 하소서.',
      '성탄절 예배와 연말 행사를 준비하는 교회학교 다음 세대 아이들이 예수 그리스도의 오심을 기쁨으로 깊이 만나게 하소서.',
      '우기(雨期) 기간 동안 반둥 지역에 큰 수해나 안전사고가 없게 하시고, 우리가 섬기는 지역 이웃들에게 그리스도의 사랑이 자연스럽게 흘러가게 하소서.',
      '최해성 목사와 가정이 영육 간에 강건함을 지키며, 맡겨진 목회와 학업의 걸음을 겸손히 감당하게 하소서.'
    ],
    answer: '지난 11월 추수감사주일 예배에 오랜만에 발걸음하신 가정들이 함께 모여 큰 감사와 위로를 나누었습니다.',
    body: [
      '사랑하는 동역자님, 주님의 이름으로 문안드립니다.',
      '한국은 매서운 겨울바람이 옷깃을 여미게 하는 계절이겠지요. 이곳 인도네시아 반둥은 해발 700미터가 넘는 고원 도시답게, 12월이면 오후마다 시원한 소나기가 쏟아지는 우기(雨期)의 한가운데를 지나고 있습니다. 빗소리를 들으며 창밖을 바라보고 있으면, 어느새 한 해의 끝자락에 서 있다는 사실이 실감 납니다.',
      '타국에서 한 해를 살아낸다는 것은 누구에게나 적지 않은 무게를 안겨 줍니다. 비자와 사업의 불확실함, 자녀 교육에 대한 염려, 멀리 떨어진 고향의 부모님 생각까지 성도님들의 어깨에는 늘 여러 짐이 놓여 있습니다. 그럼에도 매 주일 예배당에 모여 함께 찬송하고 말씀을 붙드는 성도님들의 얼굴을 대할 때마다, 하나님께서 이 땅에 반석교회를 세우신 이유를 다시금 확인하게 됩니다.',
      {q: '보라 처녀가 잉태하여 아들을 낳을 것이요 그의 이름은 임마누엘이라 하리라 하셨으니 이를 번역한즉 하나님이 우리와 함께 계시다 함이라', ref: '마태복음 1:23'},
      '성탄의 계절을 맞아 이 말씀이 어느 해보다 깊게 다가옵니다. 우리가 선 자리가 한국이든 인도네시아 반둥이든, 하나님께서 친히 우리와 함께 계시다는 약속만이 우리를 다시 일어서게 하는 힘이기 때문입니다.',
      '이번 성탄절에는 교회학교 아이들부터 어르신까지 온 세대가 한마음으로 주님의 오심을 기뻐하며 예배하려 합니다. 보이지 않는 자리에서 늘 기도와 사랑으로 동역해 주시는 분들 덕분에 오늘도 반둥에서 복음의 씨앗을 심고 있습니다. 연말의 분주함 속에서도 임마누엘 주님의 깊은 평안이 동역자님의 가정과 일터에 가득하시기를 두 손 모아 기도합니다.',
      {sign: '인도네시아 반둥에서, 최해성 목사 올림'}
    ]
  },
  archive: [
    {y: 2026, items: [
      {id: '2026-11', m: '2026년 11월', t: '추수감사의 계절, 감사의 조건을 다시 헤아리며'},
      {id: '2026-10', m: '2026년 10월', t: '가을 말씀 사경회를 마치며 올려드리는 감사'},
      {id: '2026-09', m: '2026년 9월', t: '낯선 땅에서도 흔들리지 않는 믿음으로'}
    ]}
  ]
};

const $ = s => document.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
};
let toastTimer;
const toast = msg => {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 3200);
};

const ICON = {
  yt: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/>',
  ig: '<path d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm4.9-8.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1zM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1C3.8 5.2 5.1 3.9 7.9 3.8 9 3.7 9.3 3.6 12 3.6zM12 2c-2.7 0-3 0-4.1.1C4.3 2.3 2.3 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.6 2.2 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.6-2.2-5.6-5.8-5.8C15 2 14.7 2 12 2z"/>',
  bl: '<path d="M4 17.3V20h2.7l8-8-2.7-2.7zm15.7-7.4a.8.8 0 0 0 0-1.1l-1.6-1.6a.8.8 0 0 0-1.1 0l-1.3 1.3 2.7 2.7zM12 20h8v-2h-6z"/>',
  mf: '<path d="M12 21s-7.5-4.6-9.4-9.2C1.4 8.6 3.4 5 7 5c2 0 3.3 1 5 2.8C13.7 6 15 5 17 5c3.6 0 5.6 3.6 4.4 6.8C19.5 16.4 12 21 12 21z"/>',
  hands: '<path d="M11 3.5v7.3L7.6 14.2a2 2 0 0 0-.6 1.4V21H5v-5.4a4 4 0 0 1 1.2-2.8L9 10V4.5a1 1 0 0 1 2-1zm2 0a1 1 0 0 1 2 1V10l2.8 2.8a4 4 0 0 1 1.2 2.8V21h-2v-5.4a2 2 0 0 0-.6-1.4L13 10.8z"/>'
};

/* ② 바로가기 */
$('#quick').innerHTML = DATA.links.map(l =>
  `<a href="${esc(l.href)}" data-k="${esc(l.k)}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[l.k]}</svg><b>${esc(l.t)}</b><small>${esc(l.s)}</small></a>`
).join('');
$('#quick').addEventListener('click', e => {
  const a = e.target.closest('a');
  if (a && a.getAttribute('href') === '#') { e.preventDefault(); toast('시안입니다. 3단계에서 실제 주소를 연결합니다.'); }
});

/* ③ 이번 달 기도편지 */
const L = DATA.letter;
$('#badge').textContent = L.month + ' · 최신';
$('#lt').textContent = L.title;
$('#topics').innerHTML = L.topics.map(t => `<li>${esc(t)}</li>`).join('');
$('#body').innerHTML = L.body.map(p =>
  typeof p === 'string' ? `<p>${esc(p)}</p>`
  : p.q ? `<blockquote>"${esc(p.q)}"<cite>${esc(p.ref)}</cite></blockquote>`
  : `<p class="sign">${esc(p.sign)}</p>`
).join('');
if (L.answer && L.answer.trim()) { $('#answerText').textContent = L.answer; $('#answer').hidden = false; }

/* 사진: 시안용 그림. 실제로는 드라이브 썸네일 주소의 <img>가 들어간다 */
const scene = (p, i) => `<figure><svg viewBox="0 0 480 300" role="img" aria-label="${esc(p.cap)}">
  <defs><linearGradient id="g${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.c1}"/><stop offset="1" stop-color="${p.c2}"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#g${i})"/>
  <path d="M0 210 L80 150 L150 190 L240 120 L330 185 L400 150 L480 190 V300 H0Z" fill="#fff" opacity=".18"/>
  <path d="M0 250 L100 205 L190 240 L280 200 L380 240 L480 215 V300 H0Z" fill="#fff" opacity=".28"/>
  ${i === 0 ? '<path d="M215 120 h50 v60 h-50z M240 88 v26 M230 98 h20" stroke="#fff" stroke-width="5" fill="none" opacity=".75"/>' : ''}
  ${i === 1 ? '<path d="M240 70 L290 170 H190Z M240 110 L280 200 H200Z" fill="#fff" opacity=".6"/>' : ''}
  ${i === 2 ? '<g stroke="#fff" stroke-width="3" opacity=".5">' + Array.from({length: 14}, (_, k) => `<path d="M${30 + k * 33} ${40 + (k % 3) * 20} l-10 26"/>`).join('') + '</g>' : ''}
</svg><figcaption>${esc(p.cap)}</figcaption></figure>`;
const track = $('#track');
track.innerHTML = L.photos.map(scene).join('');
const n = L.photos.length;
let cur = 0;
const showCount = () => {
  $('#pcount').textContent = `${cur + 1} / ${n}`;
  $('#prev').disabled = cur === 0;
  $('#next').disabled = cur === n - 1;
};
const go = i => {
  cur = Math.max(0, Math.min(n - 1, i));
  track.scrollTo({left: track.clientWidth * cur, behavior: 'smooth'});
  showCount();
};
$('#prev').addEventListener('click', () => go(cur - 1));
$('#next').addEventListener('click', () => go(cur + 1));
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') go(cur - 1);
  if (e.key === 'ArrowRight') go(cur + 1);
});
let st;
track.addEventListener('scroll', () => {
  clearTimeout(st);
  st = setTimeout(() => { cur = Math.round(track.scrollLeft / track.clientWidth); showCount(); }, 80);
});
showCount();
if (n < 2) document.querySelector('.pnav').hidden = document.querySelector('.hint').hidden = true;

/* 아멘: 기기당 편지 1회 (서버 집계는 3단계) */
const amenKey = 'amen-' + L.id;
const amenBtn = $('#amen');
const drawAmen = done => {
  amenBtn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON.hands}</svg>` +
    (done ? `함께 기도했습니다 · ${L.amen + 1}명` : `함께 기도합니다 · ${L.amen}명`);
  amenBtn.setAttribute('aria-pressed', done ? 'true' : 'false');
};
drawAmen(store.get(amenKey) === '1');
amenBtn.addEventListener('click', () => {
  if (store.get(amenKey) === '1') return;
  store.set(amenKey, '1');
  drawAmen(true);
  toast('귀한 기도로 동역해 주셔서 감사합니다.');
});

/* 글자 크기 */
const setFs = v => {
  document.body.classList.toggle('big', v === 'l');
  document.querySelectorAll('[data-fs]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fs === v ? 'true' : 'false'));
  store.set('fs', v);
};
document.querySelectorAll('[data-fs]').forEach(b => b.addEventListener('click', () => setFs(b.dataset.fs)));
setFs(store.get('fs') === 'l' ? 'l' : 'n');

/* 공유: 휴대폰 기본 공유 → 안 되면 주소 복사 */
$('#share').addEventListener('click', async () => {
  const url = location.href.split('#')[0];
  if (navigator.share) {
    try { await navigator.share({title: document.title, text: L.month + ' 기도편지 · ' + L.title, url}); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast('사역 홈 주소가 복사되었습니다. 카카오톡 대화창에 붙여넣어 보내실 수 있습니다.');
  } catch (e) {
    toast('주소: ' + url);
  }
});

/* ④ 지난 기도편지 */
$('#years').innerHTML = DATA.archive.map((y, i) =>
  `<details${i === 0 ? ' open' : ''}><summary>${y.y}년 (${y.items.length}편)</summary><ul class="past">` +
  y.items.map(it => `<li><button type="button" data-id="${esc(it.id)}"><small>${esc(it.m)}</small><b>${esc(it.t)}</b></button></li>`).join('') +
  '</ul></details>'
).join('');
$('#years').addEventListener('click', e => {
  if (e.target.closest('.past button')) toast('시안입니다. 3단계에서 지난 편지 전문이 이 자리에 열립니다.');
});

/* ⑤ 구독 폼 */
let channel = 'email';
document.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => {
  channel = b.dataset.ch;
  document.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-checked', x === b ? 'true' : 'false'));
  $('#emailBox').hidden = channel !== 'email';
  $('#kakaoBox').hidden = channel !== 'kakao';
  (channel === 'email' ? $('#sEmail') : $('#sPhone')).focus();
}));
$('#subForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const err = $('#subErr');
  if (f.website.value) return;
  const name = $('#sName').value.trim();
  const contact = (channel === 'email' ? $('#sEmail') : $('#sPhone')).value.trim();
  if (!name) { err.textContent = '이름을 적어 주세요.'; $('#sName').focus(); return; }
  if (channel === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) { err.textContent = '이메일 주소를 확인해 주세요.'; $('#sEmail').focus(); return; }
  if (channel === 'kakao' && contact.replace(/\D/g, '').length < 9) { err.textContent = '휴대폰 번호를 확인해 주세요.'; $('#sPhone').focus(); return; }
  if (!$('#sAgree').checked) { err.textContent = '개인정보 수집·이용에 동의해 주셔야 신청하실 수 있습니다.'; return; }
  err.textContent = '';
  /* 시안: 같은 연락처 재신청을 이 기기에서만 흉내 낸다. 실제 중복 처리는 서버(시트 기존 행 갱신) */
  const key = 'sub-' + contact.toLowerCase().replace(/[\s-]/g, '');
  const dup = store.get(key) === '1';
  store.set(key, '1');
  const done = $('#subDone');
  done.textContent = dup ? '이미 등록되어 있는 연락처입니다. 앞으로도 새 기도편지 소식을 계속 전해드리겠습니다.'
    : channel === 'email' ? '신청해 주셔서 감사합니다. 입력하신 이메일로 안내 메일을 보내드렸습니다.'
    : '신청해 주셔서 감사합니다. 다음 기도편지가 발행되면 카카오톡으로 소식을 전해드리겠습니다.';
  f.hidden = true;
  done.hidden = false;
});

/* ⑥ 안부 폼 */
$('#msgForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.website.value) return;
  const miss = [['#mName', '보내는 분 성함'], ['#mContact', '회신받으실 연락처'], ['#mText', '안부나 기도제목']].find(([s]) => !$(s).value.trim());
  if (miss) { $('#msgErr').textContent = miss[1] + '을(를) 적어 주세요.'; $(miss[0]).focus(); return; }
  $('#msgErr').textContent = '';
  f.hidden = true;
  $('#msgDone').hidden = false;
});

/* 시안 전용: 색 조합 전환 */
const setPal = p => {
  document.body.dataset.palette = p;
  document.querySelectorAll('#pv button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === p ? 'true' : 'false'));
  store.set('pal', p);
};
document.querySelectorAll('#pv button').forEach(b => b.addEventListener('click', () => setPal(b.dataset.p)));
setPal(store.get('pal') === 'b' ? 'b' : 'a');
}
