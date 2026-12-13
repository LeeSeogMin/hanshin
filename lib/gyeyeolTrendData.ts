// 계열 단위 모집 전형 대 전공 단위 모집 전형 수시 경쟁률(2022~2027학년도).
// 원천: scripts/gyeyeol_trend_2022_2027.py → docs/입시결과분석/계열모집_목적달성_추이_결과.json
// 진학어플라이 최종 경쟁률, 경쟁률 = 지원 건수 ÷ 모집인원. 정원외 3종 제외, 전공 단위 쪽에 체육실기 포함.
// 2022학년도 계열 값은 2023학년도에 계열 단위로 바뀐 4개 전형(학생부교과Ⅰ·Ⅱ, 사회배려자, 국가보훈)의 전환 전 값이다.

export const recruitYears = [2022, 2023, 2024, 2025, 2026, 2027];

export const recruitTrend = [
  { year: 2022, label: "2022 (계열 전환 전)", gyeyeol: 7.7, jeongong: 5.52, gq: 451, ga: 3471, jq: 545, ja: 3008 },
  { year: 2023, label: "2023", gyeyeol: 4.85, jeongong: 5.96, gq: 448, ga: 2174, jq: 541, ja: 3224 },
  { year: 2024, label: "2024", gyeyeol: 4.66, jeongong: 5.85, gq: 528, ga: 2458, jq: 488, ja: 2855 },
  { year: 2025, label: "2025", gyeyeol: 5.73, jeongong: 6.19, gq: 483, ga: 2767, jq: 505, ja: 3128 },
  { year: 2026, label: "2026", gyeyeol: 5.07, jeongong: 6.34, gq: 459, ga: 2327, jq: 514, ja: 3258 },
  { year: 2027, label: "2027", gyeyeol: 5.33, jeongong: 8.41, gq: 470, ga: 2505, jq: 503, ja: 4232 }
];

export const recruitPooled = [
  { year: 2026, pooled: "5.48 ÷ 6.35 = 0.86", single: "4.27 ÷ 5.18 = 0.82" },
  { year: 2027, pooled: "4.42 ÷ 10.02 = 0.44", single: "6.99 ÷ 6.86 = 1.02" }
];

export const fmtGap = (g: number) => (g > 0 ? `+${g.toFixed(2)}` : `−${Math.abs(g).toFixed(2)}`);
