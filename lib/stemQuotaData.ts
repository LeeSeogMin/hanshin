// 한신대 입학정원: 이공계 대 인문사회, 2018~2026학년도.
// 원천: scripts/stem_quota_2018_2026.py → docs/입시결과분석/이공계정원비율_2018-2026_결과.json
// (대학알리미 학과별 신입생 충원 현황의 입학정원수). 이공계 = 표준분류 공학·자연과학계열(2018·2019 재활학과 제외),
// 인문사회 = 표준분류 인문사회계열(+2018·2019 재활학과). 예체능(특수체육 32~35명)은 따로 둔다.
export const stemQuota = [
  { year: 2018, total: 1171, stem: 309, hss: 827, arts: 35, free: 0 },
  { year: 2019, total: 1171, stem: 309, hss: 827, arts: 35, free: 0 },
  { year: 2020, total: 1171, stem: 309, hss: 827, arts: 35, free: 0 },
  { year: 2021, total: 1171, stem: 298, hss: 841, arts: 32, free: 0 },
  { year: 2022, total: 1171, stem: 298, hss: 841, arts: 32, free: 0 },
  { year: 2023, total: 1161, stem: 298, hss: 831, arts: 32, free: 0 },
  { year: 2024, total: 1193, stem: 330, hss: 831, arts: 32, free: 0 },
  { year: 2025, total: 1193, stem: 328, hss: 733, arts: 32, free: 100 },
  { year: 2026, total: 1193, stem: 325, hss: 716, arts: 32, free: 120 }
];

// 2025학년도 자유전공학부 입학생의 전공 선택(전공 배정 그림 판독치, 확인된 84명).
// docs/입시결과분석/전공배정_2026_판독치.csv 의 자유전공유입_2025 열.
export const freeChoice2025 = { identified: 84, stem: 28, aisw: 24, hss: 54, arts: 2 };
