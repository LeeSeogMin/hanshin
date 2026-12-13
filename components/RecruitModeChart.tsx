import { fmtGap, recruitTrend } from "@/lib/gyeyeolTrendData";

const W = 900;
const H = 440;
const LEFT = 84;
const RIGHT = 720;
const TOP = 60;
const BOTTOM = 392;
const Y_MAX = 10;

const x = (year: number) => LEFT + ((year - 2022) / 5) * (RIGHT - LEFT);
const y = (v: number) => BOTTOM - (v / Y_MAX) * (BOTTOM - TOP);
const path = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${x(2022 + i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");

export function RecruitModeChart() {
  const g = recruitTrend.map((r) => r.gyeyeol);
  const m = recruitTrend.map((r) => r.jeongong);
  const last = recruitTrend[recruitTrend.length - 1];
  return (
    <>
    <p className="rm-legend" aria-hidden="true"><span><i />계열 단위 전형</span><span><i className="dash" />전공 단위 전형</span></p>
    <div className="summary-chart-wrap">
      <svg
        className="summary-chart rm-chart"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="2022~2027학년도 한신대 수시 경쟁률. 계열 단위 전형 7.70, 4.85, 4.66, 5.73, 5.07, 5.33. 전공 단위 전형 5.52, 5.96, 5.85, 6.19, 6.34, 8.41."
      >
        <rect x={x(2022) - 30} y={TOP} width={60} height={BOTTOM - TOP} className="sc-base" />
        <text x={x(2022)} y={TOP - 22} textAnchor="middle" className="sc-note">계열 전환 전</text>
        <line x1={(x(2022) + x(2023)) / 2} x2={(x(2022) + x(2023)) / 2} y1={TOP} y2={BOTTOM} className="sc-mark sc-mark-hs" />
        <text x={(x(2022) + x(2023)) / 2 + 8} y={TOP + 18} className="sc-mark-text sc-mark-text-hs">2023 수시 4개 전형 계열 모집</text>
        {[0, 2, 4, 6, 8, 10].map((v) => (
          <g key={v}>
            <line x1={LEFT} x2={RIGHT} y1={y(v)} y2={y(v)} className="sc-grid" />
            <text x={LEFT - 8} y={y(v) + 5} textAnchor="end" className="sc-axis">{v}</text>
          </g>
        ))}
        {recruitTrend.map((r) => (
          <text key={r.year} x={x(r.year)} y={BOTTOM + 26} textAnchor="middle" className="sc-axis">{r.year}</text>
        ))}
        <path d={path(m)} className="rm-line-jeongong" />
        <path d={path(g)} className="sc-line-hs" />
        {recruitTrend.map((r) => (
          <g key={r.year}>
            <circle cx={x(r.year)} cy={y(r.jeongong)} r={5} className="rm-dot-jeongong">
              <title>{`${r.year}학년도 전공 단위 전형 ${r.jeongong.toFixed(2)} (지원 ${r.ja.toLocaleString()}건 ÷ 모집 ${r.jq}명)`}</title>
            </circle>
            <circle cx={x(r.year)} cy={y(r.gyeyeol)} r={5} className="sc-dot-hs">
              <title>{`${r.year}학년도 계열 단위 전형 ${r.gyeyeol.toFixed(2)} (지원 ${r.ga.toLocaleString()}건 ÷ 모집 ${r.gq}명) · 차이 ${fmtGap(r.gyeyeol - r.jeongong)}`}</title>
            </circle>
            <text x={x(r.year)} y={y(r.jeongong) + (r.jeongong >= r.gyeyeol ? -12 : 24)} textAnchor="middle" className="rm-val rm-val-jeongong">{r.jeongong.toFixed(2)}</text>
            <text x={x(r.year) + (r.year === 2022 ? 12 : 0)} y={y(r.gyeyeol) + (r.gyeyeol > r.jeongong ? -12 : 24)} textAnchor={r.year === 2022 ? "start" : "middle"} className="rm-val rm-val-gyeyeol">{r.gyeyeol.toFixed(2)}</text>
          </g>
        ))}
        <text x={RIGHT + 16} y={y(last.jeongong) + 5} className="sc-end rm-end-jeongong">전공 단위 전형</text>
        <text x={RIGHT + 16} y={y(last.gyeyeol) + 5} className="sc-end sc-end-hs">계열 단위 전형</text>
      </svg>
    </div>
    </>
  );
}

export function RecruitModeTable() {
  return (
    <div className="sim-table-wrap">
      <table className="sim-table reform-table rm-table">
        <caption className="sr-only">계열 단위 전형과 전공 단위 전형의 수시 경쟁률, 2022~2027학년도</caption>
        <thead>
          <tr><th scope="col">학년도</th><th scope="col">계열 단위 전형</th><th scope="col">전공 단위 전형</th><th scope="col">차이(계열 − 전공)</th></tr>
        </thead>
        <tbody>
          {recruitTrend.map((r) => (
            <tr key={r.year}>
              <th scope="row">{r.label}</th>
              <td>{r.gyeyeol.toFixed(2)} <small>({r.ga.toLocaleString()} ÷ {r.gq})</small></td>
              <td>{r.jeongong.toFixed(2)} <small>({r.ja.toLocaleString()} ÷ {r.jq})</small></td>
              <td>{fmtGap(r.gyeyeol - r.jeongong)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
