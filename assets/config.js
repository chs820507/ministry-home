/* Apps Script 웹 앱 주소 (배포 후 받은 .../exec 주소를 따옴표 안에 넣는다).
   비어 있으면 화면은 예시 데이터로 미리보기만 한다. */
window.API_URL = 'https://script.google.com/macros/s/AKfycbwfAlHnAjCJKx2y6nYoV6zN94hq-HYdyALt-EBVVtlNBzcBO1W_iKohKOUWFOkHQUnI/exec';

/* 카카오톡 공유 카드 (카카오 디벨로퍼스 > 앱 > JavaScript 키).
   비워 두면 휴대폰 기본 공유·주소 복사로 대신한다.
   카카오 디벨로퍼스 > 플랫폼 > Web 사이트 도메인에 https://chs820507.github.io 를 등록해야 동작한다. */
window.KAKAO_JS_KEY = '598a98ac817555503612642e564d8a5e';

/* 공유 카드 본문(요약). 시트 '기도편지' 탭에 '요약' 칸이 있으면 그 값을 먼저 쓴다.
   둘 다 없으면 제목으로 문구를 자동으로 만든다. */
window.KAKAO_SUMMARY = {
  '2026-11': '반둥한인반석교회 부임 1년, 쉐마신학교 졸업식과 다음세대 성경캠프, 바이스 목요찬양예배 소식을 전합니다. [새 소식 보기]를 누르시면 사진과 기도제목을 보실 수 있습니다.'
};
