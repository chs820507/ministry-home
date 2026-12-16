/* Apps Script 웹 앱 주소 (배포 후 받은 .../exec 주소를 따옴표 안에 넣는다).
   비어 있으면 화면은 예시 데이터로 미리보기만 한다. */
/* 절기 테마. 'christmas' = 성탄 테마(눈송이·인사 카드·레드/골드 포인트). 성탄 이후 '' 로 비우면 평상시 화면 */
window.SEASON_THEME = 'christmas';

window.API_URL = 'https://script.google.com/macros/s/AKfycbwfAlHnAjCJKx2y6nYoV6zN94hq-HYdyALt-EBVVtlNBzcBO1W_iKohKOUWFOkHQUnI/exec';

/* 카카오톡 공유 카드 (카카오 디벨로퍼스 > 앱 > JavaScript 키).
   비워 두면 휴대폰 기본 공유·주소 복사로 대신한다.
   카카오 디벨로퍼스 > 플랫폼 > Web 사이트 도메인에 https://chs820507.github.io 를 등록해야 동작한다. */
window.KAKAO_JS_KEY = '598a98ac817555503612642e564d8a5e';

/* 공유 카드 본문(요약). 시트 '기도편지' 탭에 '요약' 칸이 있으면 그 값을 먼저 쓴다.
   둘 다 없으면 제목으로 문구를 자동으로 만든다. */
window.KAKAO_SUMMARY = {
  '2026-11': '임마누엘 평강을 전합니다. [새 소식 보기]를 눌러 보세요.',
  '2027-01': '2027년 새해를 맞으며, 반둥에서의 감사와 기도제목을 전합니다.'
};

/* 카톡 공유 카드 문구. 위 SEASON_THEME 에 따라 자동으로 고른다.
   제목의 {월} 자리에는 '11월'처럼 들어간다(없어도 된다).
   본문(DESC)을 비우면 시트 '요약' 칸 → KAKAO_SUMMARY → 자동 문구 순서로 쓴다. */
window.KAKAO_CARD = {
  christmas: {
    title: '🎄 Merry Christmas! 최해성 목사 · 한현아 사모입니다',
    desc: '✨ 임마누엘 평강을 축복합니다. ❤️ [새 소식 보기]를 눌러 보세요.',
    image: 'assets/kakao-card.jpg'
  },
  normal: {
    title: '최해성 목사 · 한현아 사모',
    desc: '사역 홈 · 반둥한인반석교회 — 이번 달 기도편지와 기도제목을 나눕니다.',
    image: 'assets/kakao-card-basic.jpg'
  }
};

/* 카드 이미지를 바꾸면 이 값을 올린다(카카오톡이 옛 이미지를 기억하지 않도록). */
window.KAKAO_IMG_V = '20261216c';
