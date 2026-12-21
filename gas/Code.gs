/**
 * 반둥한인반석교회 최해성 목사 사역 홈 — Apps Script (창고)
 *
 * 설치: 운영 시트에서 [확장 프로그램 → Apps Script] → Code.gs 내용을 이 파일로 통째로 교체 → 저장
 * 배포: [배포 → 새 배포 → 유형: 웹 앱] 실행 사용자: 나 / 액세스 권한: 모든 사용자
 * 코드를 고친 뒤에는 [배포 → 배포 관리 → 연필 → 버전: 새 버전]으로 같은 주소를 유지한다.
 *
 * 이 파일은 공개 저장소에 있다. 계좌·메일·폴더 ID 같은 값은 절대 여기에 쓰지 않고 '설정' 탭에만 둔다.
 */

const TAB = {set: '설정', let: '기도편지', sub: '구독자', msg: '안부함', log: '발송기록', vid: '사역영상', gal: '갤러리목록'};
const HEAD = {
  '설정': ['항목', '값', '설명'],
  '기도편지': ['편지ID', '제목', '본문', '기도제목1', '기도제목2', '기도제목3', '기도제목4', '기도제목5', '응답 소식', '사진 ID', '상태', '발행일시', '발송', '아멘', '조회수'],
  '구독자': ['신청일시', '이름', '이메일', '관계', '동의', '상태', '해지코드', '마지막 발송 편지'],
  '안부함': ['접수일시', '이름', '연락처', '내용', '처리 상태', '메모'],
  '발송기록': ['일시', '편지ID', '보낸 수', '실패 수', '남은 인원', '메모'],
  '사역영상': ['제목', '유튜브 주소', '분류', '설명', '표시여부'],
  '갤러리목록': ['분류', '앨범', '파일ID', '파일명']
};
const SETTINGS = [
  ['교회명', '반둥한인반석교회', '화면 위·아래와 메일에 쓰는 교회 이름'],
  ['교단', '대한예수교장로회', ''],
  ['이름', '최해성 목사', ''],
  ['인사말', '인도네시아 반둥에서 한인 성도들과 함께 말씀 위에 교회를 세워가고 있습니다. 귀한 기도로 동역해 주셔서 감사합니다.', '첫 화면 인사말'],
  ['프로필 사진 ID', '', '드라이브 사진 파일 ID. 사진은 [공유 → 링크가 있는 모든 사용자 → 뷰어]로'],
  ['배너 사진 ID', '', '첫 화면 배경. 비우면 기본(차밭), preset:키 는 준비된 그림, 그 밖은 드라이브 사진 ID. 관리 화면에서 고르세요'],
  ['유튜브', '', '주소 전체 (https://...)'],
  ['인스타그램', '', '주소 전체'],
  ['블로그', '', '주소 전체'],
  ['미션펀드', 'https://go.missionfund.org/haixing', '후원 페이지 주소'],
  ['후원 안내 표시', '숨김', "'표시'면 사역 홈에 후원 안내(바로가기 타일·안내 카드)를 보이고, 그 밖(숨김·빈칸)은 숨김. 미션펀드·계좌 정보는 지우지 않아도 됩니다"],
  ['카카오톡 소식방', '', '카카오톡 오픈채팅(또는 채널) 링크 · 비우면 버튼 숨김'],
  ['후원 안내 문구', '보내주신 후원금은 인도네시아 선교 현장과 협력 선교사님들을 섬기는 데 소중히 사용되며, 매달 기도편지로 소식을 나누겠습니다.', ''],
  ['은행', '', '한국 원화(KRW) 계좌 · 계좌번호를 비우면 숨겨짐'],
  ['계좌번호', '', ''],
  ['예금주', '', ''],
  ['인니 은행', '', '인도네시아 루피아(IDR) 계좌 · 계좌번호를 비우면 숨겨짐'],
  ['인니 계좌번호', '', ''],
  ['인니 예금주', '', ''],
  ['색 조합', '1안', '테마 이름: 숲·바다·흙빛·먹 / 대림절·성탄절·송구영신·사순절·부활절·성령강림절·감사절 (미리보기: themes.html)'],
  ['웹홈 주소', 'https://chs820507.github.io/ministry-home/', 'QR과 메일에 들어가는 주소'],
  ['알림 메일', '', '새 안부가 오면 알림 받을 메일 (화면에 공개 안 됨)'],
  ['기도편지 폴더 ID', '', '사역홈/05_기도편지 폴더 ID (공개 안 됨)'],
  ['아카이브 시트 ID', '', '지난 편지 원본 시트 ID (공개 안 됨)'],
  ['갤러리 폴더 ID', '', '사역 사진 공개 전용 폴더 ID (공개 안 됨). 안의 사진은 누구나 볼 수 있게 됩니다']
];
/* 화면(API)에 내보내는 설정만. 알림 메일·폴더 ID는 나가지 않는다 */
const PUBLIC = {
  '교회명': 'church', '교단': 'denom', '이름': 'name', '인사말': 'greeting', '프로필 사진 ID': 'photo', '배너 사진 ID': 'banner',
  '유튜브': 'youtube', '인스타그램': 'instagram', '블로그': 'blog', '미션펀드': 'missionfund', '후원 안내 표시': 'donateOn',
  '카카오톡 소식방': 'kakao', '후원 안내 문구': 'donateText', '은행': 'bank', '계좌번호': 'account',
  '예금주': 'holder', '인니 은행': 'idBank', '인니 계좌번호': 'idAccount', '인니 예금주': 'idHolder',
  '색 조합': 'palette', '웹홈 주소': 'home'
};
const RESERVE = 3;            // 안부 알림용으로 남겨 두는 하루 메일 수
const ID_RE = /^\d{4}-\d{2}(-\d+)?$/;

/* ───────── 공통 ───────── */
function book() {
  try { const a = SpreadsheetApp.getActiveSpreadsheet(); if (a) return a; } catch (e) {}
  return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SSID'));
}
function sh(name) { const b = book(); return b.getSheetByName(name) || b.insertSheet(name); }
function table(name) {
  const s = sh(name);
  const v = s.getDataRange().getValues();
  const h = v.shift() || [];
  return {s, h, v, I: k => h.indexOf(k)};
}
function tz() { return Session.getScriptTimeZone(); }
function normId(x) {
  if (x instanceof Date) return Utilities.formatDate(x, tz(), 'yyyy-MM');
  return String(x || '').trim();
}
function monthLabel(id) {
  const m = String(id).match(/^(\d{4})-(\d{2})/);
  return m ? `${m[1]}년 ${Number(m[2])}월` : String(id);
}
function getSettings() {
  const o = {};
  table(TAB.set).v.forEach(r => { if (r[0] !== '') o[String(r[0]).trim()] = String(r[1]).trim(); });
  return o;
}
function safe(v, n) {
  let t = String(v == null ? '' : v).trim().slice(0, n);
  if (/^[=+\-@]/.test(t)) t = "'" + t;       // 시트 수식 주입 방지
  return t;
}
function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
}
function out(x) {
  return ContentService.createTextOutput(typeof x === 'string' ? x : JSON.stringify(x))
    .setMimeType(ContentService.MimeType.JSON);
}
function throttle(k, max) {
  const c = CacheService.getScriptCache();
  const n = Number(c.get('t:' + k) || 0) + 1;
  c.put('t:' + k, String(n), 600);
  return n > max;
}
function clearCache() { CacheService.getScriptCache().removeAll(['home', 'gal']); }

/* ───────── 시트 메뉴 ───────── */
function onOpen() {
  PropertiesService.getScriptProperties().setProperty('SSID', SpreadsheetApp.getActive().getId());
  SpreadsheetApp.getUi().createMenu('사역홈')
    .addItem('기도편지 발행 (워드 폴더에서)', 'menuPublish')
    .addItem('카카오톡 소식방 문구 보기', 'menuKakao')
    .addItem('남은 메일 이어 보내기', 'continueSending')
    .addSeparator()
    .addItem('조회수 새로고침', 'syncViews')
    .addItem('화면 새로고침 (사진·영상·시트 수정 반영)', 'menuRefresh')
    .addItem('지난 편지 가져오기 (처음 한 번)', 'menuImport')
    .addItem('초기 설정 점검', 'setup')
    .addToUi();
  try { syncViews(true); } catch (e) {}
}

function setup() {
  const b = book();
  PropertiesService.getScriptProperties().setProperty('SSID', b.getId());
  Object.keys(HEAD).forEach(name => {
    const s = sh(name);
    const h = HEAD[name];
    if (s.getLastRow() === 0) s.getRange(1, 1, 1, h.length).setValues([h]);
    s.getRange(1, 1, 1, h.length).setFontWeight('bold');
    s.setFrozenRows(1);
  });
  sh(TAB.let).getRange('A:A').setNumberFormat('@');
  sh(TAB.sub).getRange('H:H').setNumberFormat('@');
  sh(TAB.log).getRange('B:B').setNumberFormat('@');
  sh(TAB.gal).hideSheet();
  const have = new Set(table(TAB.set).v.map(r => String(r[0]).trim()));
  const add = SETTINGS.filter(r => !have.has(r[0]));
  if (add.length) { const s = sh(TAB.set); s.getRange(s.getLastRow() + 1, 1, add.length, 3).setValues(add); }
  clearCache();
  try { SpreadsheetApp.getUi().alert('초기 설정을 점검했습니다. 탭과 설정 항목이 모두 준비되었습니다.'); } catch (e) {}
}

function menuRefresh() {
  const n = rebuildGallery();
  clearCache();
  const ts = ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'rebuildGallery');
  if (!ts.length) ScriptApp.newTrigger('rebuildGallery').timeBased().everyDays(1).atHour(4).create();
  SpreadsheetApp.getUi().alert(`웹홈이 최신 내용을 다시 불러옵니다. 사역 사진 ${n}장을 확인했습니다.\n(사진은 이후 매일 새벽에도 자동으로 다시 읽습니다)`);
}

/* ───────── 사역 사진·영상 ───────── */
function rebuildGallery() {
  const id = getSettings()['갤러리 폴더 ID'];
  const out = [];
  if (id) {
    const root = DriveApp.getFolderById(id);
    try { root.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
    const imgs = (f, cat, alb) => {
      const list = [], it = f.getFiles();
      while (it.hasNext()) {
        const x = it.next();
        if (x.getMimeType().indexOf('image/') === 0 && String(x.getDescription() || '').indexOf('숨김') !== 0) list.push([cat, alb, x.getId(), x.getName()]);
      }
      return list.sort((a, b) => a[3].localeCompare(b[3]));
    };
    const kids = f => { const a = [], it = f.getFolders(); while (it.hasNext()) a.push(it.next()); return a; };
    out.push(...imgs(root, '사역 사진', ''));
    kids(root).sort((a, b) => a.getName().localeCompare(b.getName())).forEach(c => {
      const cat = c.getName();
      out.push(...imgs(c, cat, ''));
      kids(c).sort((a, b) => b.getName().localeCompare(a.getName())).forEach(a => out.push(...imgs(a, cat, a.getName())));
    });
  }
  const s = sh(TAB.gal);
  s.clearContents();
  s.getRange(1, 1, 1, 4).setValues([HEAD[TAB.gal]]);
  if (out.length) s.getRange(2, 1, out.length, 4).setValues(out);
  CacheService.getScriptCache().remove('gal');
  return out.length;
}
function ytId(u) {
  const m = String(u || '').match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})/);
  return m ? m[1] : '';
}
function galleryData() {
  const cats = [];
  table(TAB.gal).v.forEach(r => {
    const cat = String(r[0]), alb = String(r[1]), id = String(r[2]);
    if (!id) return;
    let c = cats.find(x => x.name === cat);
    if (!c) cats.push(c = {name: cat, albums: []});
    let a = c.albums.find(x => x.name === alb);
    if (!a) c.albums.push(a = {name: alb, photos: []});
    a.photos.push(id);
  });
  const {v, I} = table(TAB.vid);
  const videos = v.map(r => {
    const url = String(r[I('유튜브 주소')] || '');
    return {
      title: String(r[I('제목')] || '').trim(), id: ytId(url), shorts: /\/shorts\//.test(url),
      cat: String(r[I('분류')] || '').trim(), desc: String(r[I('설명')] || '').trim(),
      show: !/^(숨김|아니오|n|no|false|x)$/i.test(String(r[I('표시여부')]).trim())
    };
  }).filter(x => x.id && x.show).map(x => ({title: x.title, id: x.id, shorts: x.shorts, cat: x.cat, desc: x.desc}));
  return {cats, videos};
}

/* ───────── 기도편지 읽기 ───────── */
function readLetters() {
  const {v, I} = table(TAB.let);
  return v.map((r, k) => ({
    row: k + 2,
    id: normId(r[I('편지ID')]),
    title: String(r[I('제목')]).trim(),
    body: String(r[I('본문')]).trim(),
    topics: [1, 2, 3, 4, 5].map(n => String(r[I('기도제목' + n)]).trim()).filter(Boolean),
    answer: String(r[I('응답 소식')]).trim(),
    photos: String(r[I('사진 ID')]).split(/[,\s]+/).filter(Boolean),
    status: String(r[I('상태')]).trim(),
    amen: Number(r[I('아멘')]) || 0,
    summary: I('요약') < 0 ? '' : String(r[I('요약')] || '').trim()   // 선택 칸: 카톡 공유 카드 본문
  })).filter(l => l.id);
}
function homeData() {
  const st = getSettings();
  const settings = {};
  Object.keys(PUBLIC).forEach(k => { settings[PUBLIC[k]] = st[k] || ''; });
  if (!settings.kakao) settings.kakao = st['카카오톡 채널'] || '';   // 예전 항목 이름도 받아 준다
  const letters = readLetters()
    .filter(l => l.status === '발행' && ID_RE.test(l.id))
    .sort((a, b) => (a.id < b.id ? 1 : a.id > b.id ? -1 : 0))
    .map(l => ({id: l.id, title: l.title, body: l.body, topics: l.topics, answer: l.answer, photos: l.photos, amen: l.amen, summary: l.summary}));
  return {settings, letters};
}

/* ───────── 웹 앱 (화면이 부르는 API) ───────── */
function doGet(e) {
  if (e && e.parameter && e.parameter.page === 'admin') return adminPage();
  const c = CacheService.getScriptCache();
  if (e && e.parameter && e.parameter.action === 'gallery') {
    let g = c.get('gal');
    if (!g) {
      g = JSON.stringify(galleryData());
      if (g.length < 95000) c.put('gal', g, 21600);
    }
    return out(g);
  }
  let j = c.get('home');
  if (!j) {
    j = JSON.stringify(homeData());
    if (j.length < 95000) c.put('home', j, 600);
  }
  return out(j);
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ok: false, msg: 'bad'}); }
  if (d.website) return out({ok: true});            // 스팸 함정 칸
  try {
    if (d.action === 'subscribe') return out(subscribe(d));
    if (d.action === 'unsubscribe') return out(unsubscribe(d));
    if (d.action === 'message') return out(message(d));
    if (d.action === 'amen') return out(amen(d));
    if (d.action === 'view') return out(view(d));
  } catch (err) {
    console.error(err);
    return out({ok: false, msg: 'error'});
  }
  return out({ok: false, msg: 'unknown'});
}

function subscribe(d) {
  if (throttle('sub', 40)) return {ok: false, msg: 'busy'};
  const name = safe(d.name, 40);
  const email = String(d.email || '').trim().toLowerCase().slice(0, 120);
  const rel = safe(d.relation, 60);
  if (!name || d.agree !== true || /^[=+\-@]/.test(email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {ok: false, msg: 'invalid'};
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let token;
  try {
    const {s, v, I} = table(TAB.sub);
    const k = v.findIndex(r => String(r[I('이메일')]).trim().toLowerCase() === email);
    if (k >= 0) {
      const was = String(v[k][I('상태')]);
      s.getRange(k + 2, I('상태') + 1).setValue('구독');
      return {ok: true, dup: was === '구독'};
    }
    token = Utilities.getUuid();
    s.appendRow([new Date(), name, email, rel, '동의', '구독', token, '']);
  } finally {
    lock.releaseLock();
  }
  try { welcomeMail(name, email, token); } catch (err) { console.error(err); }
  return {ok: true, dup: false};
}

function unsubscribe(d) {
  const t = String(d.token || '').trim();
  if (!/^[0-9a-f-]{30,40}$/i.test(t)) return {ok: false};
  const {s, v, I} = table(TAB.sub);
  const k = v.findIndex(r => String(r[I('해지코드')]) === t);
  if (k < 0) return {ok: false};
  s.getRange(k + 2, I('상태') + 1).setValue('해지');
  return {ok: true};
}

function message(d) {
  if (throttle('msg', 20)) return {ok: false, msg: 'busy'};
  const name = safe(d.name, 40), contact = safe(d.contact, 120), text = safe(d.text, 3000);
  if (!name || !contact || !text) return {ok: false, msg: 'invalid'};
  sh(TAB.msg).appendRow([new Date(), name, contact, text, '미확인', '']);
  const to = getSettings()['알림 메일'];
  if (to && MailApp.getRemainingDailyQuota() > 0) {
    MailApp.sendEmail({
      to,
      subject: '[사역홈] 새 안부·기도제목: ' + name,
      body: `보내는 분: ${name}\n연락처: ${contact}\n\n${text}\n\n— 운영 시트 '안부함' 탭에서도 보실 수 있습니다.`
    });
  }
  return {ok: true};
}

function amen(d) {
  if (throttle('amen', 300)) return {ok: false};
  const id = String(d.id || '');
  if (!ID_RE.test(id)) return {ok: false};
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const {s, v, I} = table(TAB.let);
    const k = v.findIndex(r => normId(r[I('편지ID')]) === id);
    if (k < 0) return {ok: false};
    const n = (Number(v[k][I('아멘')]) || 0) + 1;
    s.getRange(k + 2, I('아멘') + 1).setValue(n);
    return {ok: true, amen: n};
  } finally {
    lock.releaseLock();
  }
}

function view(d) {
  const id = String(d.id || '');
  if (!ID_RE.test(id)) return {ok: false};
  const p = PropertiesService.getScriptProperties();
  p.setProperty('v:' + id, String(Number(p.getProperty('v:' + id) || 0) + 1));
  return {ok: true};
}

function syncViews(silent) {
  const p = PropertiesService.getScriptProperties();
  const {s, v, I} = table(TAB.let);
  v.forEach((r, k) => {
    const n = p.getProperty('v:' + normId(r[I('편지ID')]));
    if (n !== null && Number(n) !== Number(r[I('조회수')])) s.getRange(k + 2, I('조회수') + 1).setValue(Number(n));
  });
  if (silent !== true) SpreadsheetApp.getUi().alert('조회수를 새로 고쳤습니다.');
}

/* ───────── 발행: 워드 폴더 → 시트 → 메일 ───────── */
function menuPublish() {
  const ui = SpreadsheetApp.getUi();
  const st = getSettings();
  if (!st['기도편지 폴더 ID']) return ui.alert("설정 탭에 '기도편지 폴더 ID'를 먼저 넣어 주세요.");
  const r = ui.prompt('기도편지 발행', '발행할 달의 폴더 이름을 적어 주세요. (예: 2027-01)', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const id = r.getResponseText().trim();
  if (!ID_RE.test(id)) return ui.alert('폴더 이름은 2027-01처럼 적어 주세요.');

  const it = DriveApp.getFolderById(st['기도편지 폴더 ID']).getFoldersByName(id);
  if (!it.hasNext()) return ui.alert(`'05_기도편지' 안에 '${id}' 폴더가 없습니다.`);
  const folder = it.next();
  let word = null, gdoc = null;
  const photos = [];
  const files = folder.getFiles();
  while (files.hasNext()) {
    const f = files.next();
    const m = f.getMimeType();
    if (f.getName().indexOf('(임시 변환)') === 0) continue;
    if (m === MimeType.MICROSOFT_WORD || m === MimeType.MICROSOFT_WORD_LEGACY) word = word || f;
    else if (m === MimeType.GOOGLE_DOCS) gdoc = gdoc || f;
    else if (m.indexOf('image/') === 0) photos.push(f);
  }
  const doc = word || gdoc;
  if (!doc) return ui.alert('폴더에 워드 파일(.docx)이 없습니다.');

  const L = parseLetter(doc);
  if (!L.title) return ui.alert('워드 파일 첫 줄에 제목을 적어 주세요.');
  photos.sort((a, b) => a.getName().localeCompare(b.getName()));
  const pids = photos.slice(0, 5).map(f => {
    try { f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
    return f.getId();
  });

  const subs = activeSubs(id);
  const ok = ui.alert('발행 확인',
    `제목: ${L.title}\n기도제목 ${L.topics.length}개 · 사진 ${pids.length}장 · 응답 소식 ${L.answer ? '있음' : '없음'} · 본문 ${L.body.length}자\n\n` +
    `이메일 구독자 ${subs}명에게 알림 메일을 보냅니다. 발행할까요?`, ui.ButtonSet.YES_NO);
  if (ok !== ui.Button.YES) return;

  saveLetter(id, L, pids);
  clearCache();
  const res = sendLetter(id);
  showKakao(id, res);
}

function parseLetter(file) {
  let id = file.getId(), tmp = null;
  if (file.getMimeType() !== MimeType.GOOGLE_DOCS) {
    const res = UrlFetchApp.fetch(`https://www.googleapis.com/drive/v3/files/${id}/copy`, {
      method: 'post',
      contentType: 'application/json',
      headers: {Authorization: 'Bearer ' + ScriptApp.getOAuthToken()},
      payload: JSON.stringify({mimeType: MimeType.GOOGLE_DOCS, name: '(임시 변환) ' + file.getName()}),
      muteHttpExceptions: true
    });
    if (res.getResponseCode() !== 200) throw new Error('워드 변환 실패: ' + res.getContentText().slice(0, 200));
    id = tmp = JSON.parse(res.getContentText()).id;
  }
  try {
    const paras = DocumentApp.openById(id).getBody().getParagraphs().map(p => p.getText().trim());
    let mode = 'body', title = '';
    const body = [], topics = [], answer = [];
    paras.forEach(t => {
      if (!title) { if (t) title = t.replace(/^제목\s*[:：]\s*/, ''); return; }
      if (t.length < 30 && /^(이번\s*달\s*)?(함께\s*)?기도\s*(제목|해\s*주세요)/.test(t)) { mode = 'topics'; return; }
      if (/^(지난\s*달\s*)?(기도\s*)?응답(\s*소식)?\s*[:：]?$/.test(t)) { mode = 'answer'; return; }
      if (!t) return;
      if (mode === 'body') body.push(t);
      else if (mode === 'topics') topics.push(t.replace(/^\s*(\d+|[①-⑩])\s*[.)．]?\s*/, ''));
      else answer.push(t);
    });
    const tp = topics.length > 5 ? topics.slice(0, 4).concat([topics.slice(4).join(' / ')]) : topics;
    return {title, body: body.join('\n\n'), topics: tp, answer: answer.join(' ')};
  } finally {
    if (tmp) DriveApp.getFileById(tmp).setTrashed(true);
  }
}

function saveLetter(id, L, pids) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const {s, v, I} = table(TAB.let);
    const k = v.findIndex(r => normId(r[I('편지ID')]) === id);
    const old = k >= 0 ? v[k] : null;
    const t = [0, 1, 2, 3, 4].map(n => L.topics[n] || '');
    const row = [id, L.title, L.body].concat(t, [L.answer, pids.join(','), '발행', new Date(), '발송 중',
      old ? old[I('아멘')] || 0 : 0, old ? old[I('조회수')] || 0 : 0]);
    const at = k >= 0 ? k + 2 : s.getLastRow() + 1;
    s.getRange(at, 1).setNumberFormat('@');
    s.getRange(at, 1, 1, row.length).setValues([row]);
  } finally {
    lock.releaseLock();
  }
}

function activeSubs(id) {
  const {v, I} = table(TAB.sub);
  return v.filter(r => String(r[I('상태')]) === '구독' && normId(r[I('마지막 발송 편지')]) !== id).length;
}

function sendLetter(id) {
  const st = getSettings();
  const L = readLetters().find(x => x.id === id);
  const {s, v, I} = table(TAB.sub);
  let sent = 0, fail = 0, left = 0;
  v.forEach((r, k) => {
    if (String(r[I('상태')]) !== '구독' || normId(r[I('마지막 발송 편지')]) === id) return;
    if (MailApp.getRemainingDailyQuota() <= RESERVE) { left++; return; }
    try {
      const m = letterMail(st, L, String(r[I('이름')]), String(r[I('해지코드')]));
      MailApp.sendEmail({to: String(r[I('이메일')]), name: st['이름'] || '최해성 목사', subject: m.subject, htmlBody: m.html, body: m.text});
      s.getRange(k + 2, I('마지막 발송 편지') + 1).setNumberFormat('@').setValue(id);
      sent++;
    } catch (e) {
      console.error(e);
      fail++;
    }
  });
  const lg = sh(TAB.log);
  const at = lg.getLastRow() + 1;
  lg.getRange(at, 2).setNumberFormat('@');
  lg.getRange(at, 1, 1, 6).setValues([[new Date(), id, sent, fail, left, left ? '하루 한도로 내일 오전 이어 보냄' : '']]);
  const t = readLetters().find(x => x.id === id);
  if (t) { const h = table(TAB.let); h.s.getRange(t.row, h.I('발송') + 1).setValue(left ? `이어 보내기 대기 (${left}명)` : '완료'); }
  const p = PropertiesService.getScriptProperties();
  if (left) { p.setProperty('PENDING', id); dailyTrigger(true); } else { p.deleteProperty('PENDING'); dailyTrigger(false); }
  return {sent, fail, left};
}

function continueSending() {
  const id = PropertiesService.getScriptProperties().getProperty('PENDING');
  let ui = null;
  try { ui = SpreadsheetApp.getUi(); } catch (e) {}
  if (!id) { if (ui) ui.alert('이어 보낼 메일이 없습니다.'); return; }
  const r = sendLetter(id);
  if (ui) ui.alert(`${r.sent}명에게 보냈습니다. 남은 인원 ${r.left}명`);
}

function dailyTrigger(on) {
  const ts = ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'continueSending');
  if (on && !ts.length) ScriptApp.newTrigger('continueSending').timeBased().everyDays(1).atHour(9).create();
  if (!on) ts.forEach(t => ScriptApp.deleteTrigger(t));
}

/* ───────── 메일 문안 (제미나이 명세 A·B) ───────── */
function homeUrl(st) { return st['웹홈 주소'] || ''; }
function unsubUrl(st, token) {
  const h = homeUrl(st);
  return h + (h.indexOf('?') < 0 ? '?' : '&') + 'unsub=' + encodeURIComponent(token);
}
function wrap(inner, st, token) {
  return `<div style="font-family:'Apple SD Gothic Neo','Malgun Gothic',sans-serif;font-size:16px;line-height:1.75;color:#222;max-width:560px">${inner}` +
    `<p style="margin-top:28px;font-size:13px;color:#777">더 이상 메일을 받고 싶지 않으시면 <a href="${esc(unsubUrl(st, token))}" style="color:#777">구독 해지하기</a>를 눌러 주세요.</p></div>`;
}
function button(href, label) {
  return `<p style="margin:22px 0"><a href="${esc(href)}" style="display:inline-block;background:#1F4E3D;color:#fff;padding:13px 22px;border-radius:10px;text-decoration:none;font-weight:700">${esc(label)}</a></p>`;
}
function welcomeMail(name, email, token) {
  if (MailApp.getRemainingDailyQuota() <= RESERVE) return;
  const st = getSettings();
  const church = st['교회명'] || '';
  const html = wrap(
    `<p>${esc(name)}님, 평안하신지요. 인도네시아 ${esc(church)} 최해성 목사입니다.</p>` +
    `<p>반둥 사역의 소식을 받아보시기로 신청해 주셔서 진심으로 감사드립니다. 한 달에 한 번, 새로운 기도편지가 올라올 때 이곳으로 소식을 전해드리겠습니다.</p>` +
    `<p>이번 달 기도편지와 사역 소식은 아래 사역 홈에서 언제든 편하게 보실 수 있습니다.</p>` +
    button(homeUrl(st), '사역 홈 바로가기') +
    `<p>늘 주님의 은혜와 평강이 가정과 일터 위에 함께하시기를 기도합니다.</p><p>최해성 목사 올림</p>`, st, token);
  MailApp.sendEmail({
    to: email, name: st['이름'] || '최해성 목사',
    subject: `[${church} 최해성 목사] 기도편지 구독을 신청해 주셔서 감사합니다`,
    htmlBody: html,
    body: `${name}님, 기도편지 구독을 신청해 주셔서 감사합니다.\n사역 홈: ${homeUrl(st)}\n구독 해지: ${unsubUrl(st, token)}`
  });
}
function letterMail(st, L, name, token) {
  const church = st['교회명'] || '';
  const label = monthLabel(L.id);
  const html = wrap(
    `<p>${esc(name)}님, 주 안에서 평안하신지요. ${esc(church)} 최해성 목사입니다.</p>` +
    `<p>${label} 기도편지가 사역 홈에 올라왔습니다. 이번 달 반둥의 소식과 함께 기도해 주실 제목을 담았습니다.</p>` +
    `<p style="font-weight:700;font-size:17px">■ ${esc(L.title)}</p>` +
    button(homeUrl(st), '이번 달 기도편지 읽기') +
    `<p>바쁘신 중에도 잠시 걸음을 멈추어 반둥 땅과 성도들을 위해 기도해 주심에 깊이 감사드립니다. 안부나 나누실 기도제목이 있으시면 사역 홈 아래쪽에서 편하게 남겨 주세요.</p>` +
    `<p>최해성 목사 올림</p>`, st, token);
  return {
    subject: `[반둥 기도편지] ${label} — ${L.title}`,
    html,
    text: `${name}님, ${label} 기도편지가 올라왔습니다.\n■ ${L.title}\n${homeUrl(st)}\n\n구독 해지: ${unsubUrl(st, token)}`
  };
}

/* ───────── 카카오톡 채널 문구 ───────── */
function kakaoText(id) {
  const st = getSettings();
  const L = readLetters().find(x => x.id === id);
  return `평안하신지요, ${st['교회명'] || ''} 최해성 목사입니다.\n${monthLabel(id)} 기도편지가 사역 홈에 올라와 소식 전해드립니다.\n\n■ ${L ? L.title : ''}\n${homeUrl(st)}\n\n귀한 기도로 동역해 주셔서 늘 감사드립니다.`;
}
function showKakao(id, res) {
  const head = res
    ? `<p style="margin:0 0 10px">발행을 마쳤습니다. 이메일 ${res.sent}명 발송${res.fail ? `, 실패 ${res.fail}명` : ''}${res.left ? `, 남은 ${res.left}명은 내일 오전에 이어 보냅니다` : ''}.</p>`
    : '';
  const html = `<div style="font-family:sans-serif;font-size:14px">${head}
    <p style="margin:0 0 6px"><b>카카오톡 소식방에 올릴 문구</b> (복사해서 소식방에 한 번 올려 주세요)</p>
    <textarea id="t" style="width:100%;height:190px;font-size:14px;line-height:1.5">${esc(kakaoText(id))}</textarea>
    <button onclick="var t=document.getElementById('t');t.select();document.execCommand('copy');this.textContent='복사했습니다'"
      style="margin-top:8px;padding:10px 18px;font-size:15px;background:#FEE500;border:0;border-radius:8px;cursor:pointer">문구 복사</button></div>`;
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(html).setWidth(460).setHeight(330), '기도편지 발행');
}
function menuKakao() {
  const L = homeData().letters[0];
  if (!L) return SpreadsheetApp.getUi().alert('발행된 기도편지가 없습니다.');
  showKakao(L.id, null);
}

/* ───────── 지난 편지 가져오기 (처음 한 번) ───────── */
function menuImport() {
  const ui = SpreadsheetApp.getUi();
  const sid = getSettings()['아카이브 시트 ID'];
  if (!sid) return ui.alert("설정 탭에 '아카이브 시트 ID'를 먼저 넣어 주세요.");
  const src = SpreadsheetApp.openById(sid).getSheets()[0].getDataRange();
  const raw = src.getValues(), disp = src.getDisplayValues();
  const h = disp.shift().map(String);
  raw.shift();
  const I = k => h.findIndex(x => x.indexOf(k) === 0);
  const have = new Set(readLetters().map(l => l.id));
  const rowsOut = [];
  disp.forEach((r, n) => {
    const cell = raw[n][I('발행월')];
    // 시트가 '2026-09'를 9월 1일 날짜로 바꿔 두므로: 1일이면 달만, 그 밖의 날은 '-일'을 붙인다 (2020-01-02 → 2020-01-2)
    let id = cell instanceof Date
      ? Utilities.formatDate(cell, tz(), 'yyyy-MM') + (cell.getDate() === 1 ? '' : '-' + cell.getDate())
      : String(r[I('발행월')]).trim();
    const m = id.match(/^(\d{4}-\d{2})-0?(\d+)$/);
    if (m) id = m[1] + '-' + Number(m[2]);
    if (!ID_RE.test(id) || have.has(id)) return;
    have.add(id);
    const t = [1, 2, 3, 4, 5].map(k => String(r[I('기도제목' + k)] || '').replace(/^\s*\d+\s*[.)．]\s*/, '').trim());
    rowsOut.push([id, r[I('제목')], r[I('본문')]].concat(t, [r[I('응답')], '', '발행', new Date(), '이관(메일 안 보냄)', 0, 0]));
  });
  if (rowsOut.length) {
    const s = sh(TAB.let);
    const at = s.getLastRow() + 1;
    s.getRange(at, 1, rowsOut.length, 1).setNumberFormat('@');
    s.getRange(at, 1, rowsOut.length, rowsOut[0].length).setValues(rowsOut);
  }
  clearCache();
  ui.alert(`지난 기도편지 ${rowsOut.length}편을 가져왔습니다. (이미 있는 편지는 건너뜀)`);
}

/* ───────── 관리 화면 (요청서 #22) ─────────
   열기: 별도 배포(실행: 웹 앱에 액세스하는 사용자 / 액세스: 나만)의 주소 끝에 ?page=admin
   모든 관리 함수는 must()로 목사님 계정인지 먼저 확인한다 */
const ADMIN_KEYS = ['교회명', '교단', '이름', '인사말', '프로필 사진 ID', '배너 사진 ID', '유튜브', '인스타그램', '블로그', '미션펀드',
  '카카오톡 소식방', '후원 안내 표시', '후원 안내 문구', '은행', '계좌번호', '예금주', '인니 은행', '인니 계좌번호', '인니 예금주', '색 조합'];

/* 개인 Gmail에서는 '실행: 나'로 배포하면 방문자 이메일을 알 수 없다(빈 값).
   그래서 관리 화면 배포는 '실행: 웹 앱에 액세스하는 사용자', '액세스: 나만'으로 하고,
   방문자 이메일이 운영 시트 소유자 이메일과 같을 때만 연다 */
function ownerEmail() {
  const p = PropertiesService.getScriptProperties();
  let o = p.getProperty('OWNER');
  if (!o) { o = book().getOwner().getEmail(); if (o) p.setProperty('OWNER', o); }
  return o || '';
}
function isOwner() {
  try {
    const u = Session.getActiveUser().getEmail();
    return !!u && u.toLowerCase() === ownerEmail().toLowerCase();
  } catch (e) { return false; }
}
function must() { if (!isOwner()) throw new Error('관리 권한이 없습니다. 목사님 구글 계정으로 관리 화면 주소를 열어 주세요.'); }
function adminPage() {
  if (!isOwner()) return HtmlService.createHtmlOutput('<p style="font:18px sans-serif;padding:30px">관리 권한이 없습니다. 목사님 구글 계정으로 <b>관리 화면 전용 주소</b>를 열어 주세요.<br><br><small>관리 화면 배포 설정은 \'실행: 웹 앱에 액세스하는 사용자\', \'액세스: 나만\'이어야 합니다.</small></p>');
  return HtmlService.createHtmlOutputFromFile('Admin').setTitle('사역 홈 관리')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function setSetting(key, val) {
  const {s, v} = table(TAB.set);
  const k = v.findIndex(r => String(r[0]).trim() === key);
  if (k >= 0) s.getRange(k + 2, 2).setValue(safe(val, 3000));
  else s.appendRow([key, safe(val, 3000), '']);
  SpreadsheetApp.flush(); // 캐시를 지우기 전에 시트에 확실히 기록
}
function dataUrlBlob(dataUrl, name) {
  const m = String(dataUrl).match(/^data:(image\/[\w.+-]+);base64,(.+)$/);
  if (!m) throw new Error('사진 파일을 읽지 못했습니다.');
  return Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], name);
}
function share(f) { try { f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {} return f; }

/* 처음 열 때 한 번에 */
// 관리 화면 짝 맞춤: Admin.html의 UI_VER와 같아야 한다. 다르면 관리 화면이 '코드 다시 붙여 넣기' 안내를 띄움
const CODE_VER = '20261221a';
function adminInit() {
  must();
  const st = getSettings();
  return {
    settings: ADMIN_KEYS.map(k => [k, st[k] || '']),
    home: homeUrl(st) || 'https://chs820507.github.io/ministry-home/',
    letters: adminLetters(),
    hasGallery: !!st['갤러리 폴더 ID'],
    hasLetterFolder: !!st['기도편지 폴더 ID'],
    ver: CODE_VER
  };
}
function adminSaveSettings(obj) {
  must();
  ADMIN_KEYS.forEach(k => { if (Object.prototype.hasOwnProperty.call(obj, k)) setSetting(k, obj[k]); });
  clearCache();
  return true;
}
function adminSetTheme(name) { must(); setSetting('색 조합', name); clearCache(); return true; }
function adminUploadBanner(dataUrl) {
  must();
  const it = DriveApp.getFoldersByName('사역홈_배너사진');
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder('사역홈_배너사진');
  const f = share(folder.createFile(dataUrlBlob(dataUrl, '배너_' + Date.now() + '.jpg')));
  setSetting('배너 사진 ID', f.getId());
  clearCache();
  return f.getId();
}
// 준비된 배너 고르기: '' = 기본(차밭), 'preset:키' = 사역 홈 assets/banners/키.jpg
function adminSetBanner(v) {
  must();
  v = String(v || '');
  if (v && !/^preset:[a-z]+$/.test(v)) throw new Error('배너 값이 올바르지 않습니다.');
  setSetting('배너 사진 ID', v); clearCache(); return true;
}
function adminUploadProfile(dataUrl) {
  must();
  const it = DriveApp.getFoldersByName('사역홈_프로필사진');
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder('사역홈_프로필사진');
  const f = share(folder.createFile(dataUrlBlob(dataUrl, '프로필_' + Date.now() + '.jpg')));
  setSetting('프로필 사진 ID', f.getId());
  clearCache();
  return f.getId();
}

/* ── 사진 ── */
function galRoot() {
  const id = getSettings()['갤러리 폴더 ID'];
  if (!id) throw new Error("시트 설정에 '갤러리 폴더 ID'가 없습니다.");
  return DriveApp.getFolderById(id);
}
function inGallery(folder) {
  const root = galRoot().getId();
  let f = folder;
  for (let i = 0; i < 3 && f; i++) {
    if (f.getId() === root) return true;
    const p = f.getParents();
    f = p.hasNext() ? p.next() : null;
  }
  return false;
}
function photoList(folder) {
  const a = [], it = folder.getFiles();
  while (it.hasNext()) {
    const x = it.next();
    if (x.getMimeType().indexOf('image/') !== 0) continue;
    a.push({id: x.getId(), name: x.getName(), hidden: String(x.getDescription() || '').indexOf('숨김') === 0});
  }
  return a.sort((p, q) => p.name.localeCompare(q.name));
}
function subFolders(f) { const a = [], it = f.getFolders(); while (it.hasNext()) a.push(it.next()); return a; }
function adminGallery() {
  must();
  const root = galRoot();
  const cats = [{id: root.getId(), name: '사역 사진 (분류 없음)', albums: [], photos: photoList(root)}];
  subFolders(root).sort((a, b) => a.getName().localeCompare(b.getName())).forEach(c => {
    cats.push({
      id: c.getId(), name: c.getName(), photos: photoList(c),
      albums: subFolders(c).sort((a, b) => b.getName().localeCompare(a.getName()))
        .map(a => ({id: a.getId(), name: a.getName(), photos: photoList(a)}))
    });
  });
  return cats;
}
function adminNewFolder(parentId, name) {
  must();
  name = String(name || '').trim().replace(/[\\/]/g, ' ').slice(0, 60);
  if (!name) throw new Error('이름을 적어 주세요.');
  const p = DriveApp.getFolderById(parentId);
  if (!inGallery(p)) throw new Error('사진 폴더 밖에는 만들 수 없습니다.');
  return p.createFolder(name).getId();
}
function adminUploadPhoto(folderId, dataUrl, name) {
  must();
  const f = DriveApp.getFolderById(folderId);
  if (!inGallery(f)) throw new Error('사진 폴더 밖에는 올릴 수 없습니다.');
  const n = photoList(f).length + 1;
  const base = String(name || '사진').replace(/\.[^.]+$/, '').replace(/^\d{3}_/, '').slice(0, 40);
  const file = share(f.createFile(dataUrlBlob(dataUrl, ('00' + n).slice(-3) + '_' + base + '.jpg')));
  return {id: file.getId(), name: file.getName(), hidden: false};
}
function galleryFile(id) {
  const x = DriveApp.getFileById(id), p = x.getParents();
  if (!p.hasNext() || !inGallery(p.next())) throw new Error('사진 폴더의 파일이 아닙니다.');
  return x;
}
function adminPhotoOrder(ids) {
  must();
  ids.forEach((id, k) => {
    const x = galleryFile(id);
    const nm = ('00' + (k + 1)).slice(-3) + '_' + x.getName().replace(/^\d{3}_/, '');
    if (nm !== x.getName()) x.setName(nm);
  });
  return true;
}
function adminPhotoHide(id, hide) { must(); galleryFile(id).setDescription(hide ? '숨김' : ''); return true; }
function adminPhotoDelete(id) { must(); galleryFile(id).setTrashed(true); return true; }
function adminRefreshGallery() { must(); const n = rebuildGallery(); clearCache(); return n; }

/* ── 영상 ── */
function adminVideos() {
  must();
  const {v, I} = table(TAB.vid);
  return v.map(r => ({title: String(r[I('제목')] || ''), url: String(r[I('유튜브 주소')] || ''), cat: String(r[I('분류')] || ''),
    desc: String(r[I('설명')] || ''), show: !/^(숨김|아니오|n|no|false|x)$/i.test(String(r[I('표시여부')]).trim())}))
    .filter(x => x.url);
}
function adminVideoInfo(url) {
  must();
  const id = ytId(url);
  if (!id) throw new Error('유튜브 주소가 아닙니다. 영상 화면의 [공유 → 링크 복사] 주소를 붙여 넣어 주세요.');
  let title = '';
  try {
    const r = UrlFetchApp.fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id), {muteHttpExceptions: true});
    if (r.getResponseCode() === 200) title = JSON.parse(r.getContentText()).title || '';
  } catch (e) {}
  return {id, title, shorts: /\/shorts\//.test(url)};
}
function adminVideoSave(list) {
  must();
  const s = sh(TAB.vid);
  const h = HEAD[TAB.vid];
  const rows = list.map(x => [safe(x.title, 200), safe(x.url, 300), safe(x.cat, 60), safe(x.desc, 500), x.show ? '보임' : '숨김']);
  s.clearContents();
  s.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold');
  if (rows.length) s.getRange(2, 1, rows.length, h.length).setValues(rows);
  CacheService.getScriptCache().remove('gal');
  return true;
}

/* ── 기도편지 ── */
function adminLetters() {
  return readLetters().sort((a, b) => (a.id < b.id ? 1 : a.id > b.id ? -1 : 0))
    .map(l => ({id: l.id, title: l.title, status: l.status || '초안'}));
}
function adminLetter(id) {
  must();
  const L = readLetters().find(x => x.id === id);
  if (!L) throw new Error('편지를 찾지 못했습니다.');
  const {v, I} = table(TAB.let);
  const r = v[L.row - 2];
  L.topics = [1, 2, 3, 4, 5].map(n => String(r[I('기도제목' + n)] || '').trim());
  return L;
}
function cleanLetter(L) {
  const id = String(L.id || '').trim();
  if (!ID_RE.test(id)) throw new Error('편지 달을 2027-01처럼 골라 주세요.');
  if (!String(L.title || '').trim()) throw new Error('제목을 적어 주세요.');
  const oldId = String(L.oldId || '').trim();
  return {
    id, oldId: ID_RE.test(oldId) && oldId !== id ? oldId : '', title: safe(L.title, 200), body: safe(L.body, 30000), answer: safe(L.answer, 1000),
    topics: [0, 1, 2, 3, 4].map(n => safe((L.topics || [])[n] || '', 300)),
    photos: (L.photos || []).slice(0, 5).map(String)
  };
}
function writeLetter(L, status) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const {s, h, v, I} = table(TAB.let);
    const k = v.findIndex(r => normId(r[I('편지ID')]) === L.id);
    const row = k >= 0 ? v[k].slice() : h.map(() => '');
    while (row.length < h.length) row.push('');
    const set = (col, val) => { const i = I(col); if (i >= 0) row[i] = val; };
    set('편지ID', L.id); set('제목', L.title); set('본문', L.body); set('응답 소식', L.answer);
    L.topics.forEach((t, n) => set('기도제목' + (n + 1), t));
    set('사진 ID', L.photos.join(','));
    set('상태', status);
    if (status === '발행') { set('발행일시', new Date()); set('발송', '발송 중'); }
    if (k < 0) { set('아멘', 0); set('조회수', 0); }
    const at = k >= 0 ? k + 2 : s.getLastRow() + 1;
    s.getRange(at, 1).setNumberFormat('@');
    s.getRange(at, 1, 1, row.length).setValues([row]);
  } finally {
    lock.releaseLock();
  }
}
/* 편지 달 바꾸기: 같은 행의 편지ID만 바꾸고, 그 편지에 딸린 기록도 함께 옮긴다
   - 구독자 '마지막 발송 편지'(옮기지 않으면 다시 발행할 때 전원에게 메일이 또 나감)
   - 조회수 속성 v:달, 이어 보내기 대기(PENDING), 드라이브 사진 폴더 이름 */
function renameLetter(oldId, newId) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const {s, v, I} = table(TAB.let);
    if (v.some(r => normId(r[I('편지ID')]) === newId)) throw new Error(monthLabel(newId) + ' 편지가 이미 있습니다. 다른 달을 고르거나 그 편지를 먼저 정리해 주세요.');
    const k = v.findIndex(r => normId(r[I('편지ID')]) === oldId);
    if (k < 0) throw new Error('원래 편지(' + oldId + ')를 시트에서 찾지 못했습니다.');
    s.getRange(k + 2, I('편지ID') + 1).setNumberFormat('@').setValue(newId);
    const sub = table(TAB.sub), c = sub.I('마지막 발송 편지');
    if (c >= 0) sub.v.forEach((r, n) => { if (normId(r[c]) === oldId) sub.s.getRange(n + 2, c + 1).setNumberFormat('@').setValue(newId); });
    const p = PropertiesService.getScriptProperties(), views = p.getProperty('v:' + oldId);
    if (views !== null) { p.setProperty('v:' + newId, views); p.deleteProperty('v:' + oldId); }
    if (p.getProperty('PENDING') === oldId) p.setProperty('PENDING', newId);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  try {
    const fid = getSettings()['기도편지 폴더 ID'];
    if (fid) { const it = DriveApp.getFolderById(fid).getFoldersByName(oldId); if (it.hasNext()) it.next().setName(newId); }
  } catch (e) {}   // 사진은 파일 ID로 연결되어 있어 폴더 이름이 그대로여도 문제없다
}
function adminLetterSave(raw) {
  must();
  const L = cleanLetter(raw);
  if (L.oldId) renameLetter(L.oldId, L.id);
  const old = readLetters().find(x => x.id === L.id);
  writeLetter(L, old && old.status === '발행' ? '발행' : '초안');
  clearCache();
  return adminLetters();
}
function adminLetterPublish(raw) {
  must();
  const L = cleanLetter(raw);
  if (L.oldId) renameLetter(L.oldId, L.id);
  writeLetter(L, '발행');
  clearCache();
  const res = sendLetter(L.id);   // 이미 받은 분께는 다시 보내지 않는다
  return {res, kakao: kakaoText(L.id), letters: adminLetters()};
}
function adminSubCount(id, oldId) {
  must();
  id = String(id || ''); oldId = String(oldId || '');
  if (!oldId || oldId === id) return activeSubs(id);
  const {v, I} = table(TAB.sub);   // 달을 바꾸는 중이면 예전 달을 받은 분도 '이미 받음'으로 센다
  return v.filter(r => String(r[I('상태')]) === '구독' && [id, oldId].indexOf(normId(r[I('마지막 발송 편지')])) < 0).length;
}
function adminLetterPhoto(id, dataUrl, name) {
  must();
  if (!ID_RE.test(String(id))) throw new Error('편지 달을 먼저 골라 주세요.');
  const st = getSettings();
  if (!st['기도편지 폴더 ID']) throw new Error("시트 설정에 '기도편지 폴더 ID'가 없습니다.");
  const root = DriveApp.getFolderById(st['기도편지 폴더 ID']);
  const it = root.getFoldersByName(id);
  const folder = it.hasNext() ? it.next() : root.createFolder(id);
  return share(folder.createFile(dataUrlBlob(dataUrl, String(name || '사진').replace(/\.[^.]+$/, '').slice(0, 40) + '.jpg'))).getId();
}
function adminMailPreview(raw) {
  must();
  const L = cleanLetter(raw);
  return letterMail(getSettings(), L, '홍길동', 'preview').html;
}
