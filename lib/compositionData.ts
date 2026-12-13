// 계열 구성 통제 후 기대 지원자 대비 실제 지원자, 적성고사 폐지 8개교(서울 소재 3개 대학 제외), 2022→2026학년도.
// 원천: scripts/composition_control_2026.py → docs/입시결과분석/구성통제_기대지원자_2022-2026_결과.json
// (대학알리미 학과별 신입생 충원 현황, 정원내 지원자. 수도권 대학교 같은 계열의 경쟁률 변화율을 적용하고 모집인원 변화로 보정)
export const compositionRows = [
  { name: "고려대 세종", base: 17782, expected: 24874, actual: 17432, gap: -29.9 },
  { name: "한신대", base: 8332, expected: 10179, actual: 8529, gap: -16.2 },
  { name: "을지대", base: 12719, expected: 14722, actual: 14261, gap: -3.1 },
  { name: "수원대", base: 26846, expected: 31033, actual: 33020, gap: 6.4 },
  { name: "평택대", base: 5688, expected: 7090, actual: 8278, gap: 16.7 },
  { name: "한국공학대", base: 10003, expected: 11098, actual: 13971, gap: 25.9 },
  { name: "가천대", base: 62951, expected: 70941, actual: 97434, gap: 37.3 },
  { name: "성결대", base: 9945, expected: 11289, actual: 16465, gap: 45.8 }
];
// 8개교 중앙값 = (수원대 6.40 + 평택대 16.76) ÷ 2
export const compositionMedian = 11.6;
