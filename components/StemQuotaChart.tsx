import { stemQuota } from "@/lib/stemQuotaData";

const W = 900;
const H = 440;
const LEFT = 70;
const RIGHT = 740;
const TOP = 40;
const BOTTOM = 392;
const Y_MAX = 900;

const x = (year: number) => LEFT + ((year - 2018) / 8) * (RIGHT - LEFT);
const y = (v: number) => BOTTOM - (v / Y_MAX) * (BOTTOM - TOP);
const path = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${x(2018 + i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");

const series = [
  { key: "hss" as const, name: "인문사회", cls: "sq-hss" },
  { key: "stem" as const, name: "이공계", cls: "sq-stem" },
  { key: "free" as const, name: "자유전공학부", cls: "sq-free" }
];

export function StemQuotaChart() {
  const last = stemQuota[stemQuota.length - 1];
  return (
    <>
      <p className="rm-legend" aria-hidden="true">
        <span><i className="sq-key-hss" />인문사회</span>
        <span><i className="sq-key-stem" />이공계</span>
        <span><i className="sq-key-free" />자유전공학부</span>
      </p>
      <div className="summary-chart-wrap">
        <svg
          className="summary-chart rm-chart"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="2018~2026학년도 한신대 입학정원. 인문사회 827명에서 716명, 이공계 309명에서 325명, 자유전공학부 2025학년도 100명, 2026학년도 120명."
        >
          {[0, 150, 300, 450, 600, 750, 900].map((v) => (
            <g key={v}>
              <line x1={LEFT} x2={RIGHT} y1={y(v)} y2={y(v)} className="sc-grid" />
              <text x={LEFT - 8} y={y(v) + 5} textAnchor="end" className="sc-axis">{v}</text>
            </g>
          ))}
          {stemQuota.map((r) => (
            <text key={r.year} x={x(r.year)} y={BOTTOM + 26} textAnchor="middle" className="sc-axis">{r.year}</text>
          ))}
          {series.map((s) => (
            <path key={s.key} d={path(stemQuota.map((r) => r[s.key]))} className={`${s.cls}-line`} />
          ))}
          {stemQuota.map((r) =>
            series.map((s) => (
              <circle key={`${s.key}-${r.year}`} cx={x(r.year)} cy={y(r[s.key])} r={4.5} className={`${s.cls}-dot`}>
                <title>{`${r.year}학년도 ${s.name} ${r[s.key]}명 (총 입학정원 ${r.total.toLocaleString()}명)`}</title>
              </circle>
            ))
          )}
          {[2018, 2022, 2024, 2026].map((yr) => {
            const r = stemQuota.find((q) => q.year === yr)!;
            return (
              <g key={yr}>
                <text x={x(yr)} y={y(r.hss) - 12} textAnchor="middle" className="rm-val sq-hss-val">{r.hss}</text>
                <text x={x(yr)} y={y(r.stem) - 12} textAnchor="middle" className="rm-val sq-stem-val">{r.stem}</text>
              </g>
            );
          })}
          <text x={x(2025)} y={y(100) - 12} textAnchor="middle" className="rm-val sq-free-val">100</text>
          <text x={x(2026)} y={y(120) - 12} textAnchor="middle" className="rm-val sq-free-val">120</text>
          <text x={RIGHT + 14} y={y(last.hss) + 5} className="sc-end sq-hss-end">인문사회</text>
          <text x={RIGHT + 14} y={y(last.stem) + 5} className="sc-end sq-stem-end">이공계</text>
          <text x={RIGHT + 14} y={y(last.free) + 5} className="sc-end sq-free-end">자유전공학부</text>
        </svg>
      </div>
    </>
  );
}

export function StemQuotaTable() {
  return (
    <div className="sim-table-wrap">
      <table className="sim-table reform-table rm-table">
        <caption className="sr-only">한신대 학년도별 입학정원 구성, 2018~2026학년도</caption>
        <thead>
          <tr><th scope="col">학년도</th><th scope="col">총 입학정원</th><th scope="col">인문사회</th><th scope="col">이공계</th><th scope="col">자유전공학부</th><th scope="col">예체능</th><th scope="col">이공계 비율</th></tr>
        </thead>
        <tbody>
          {stemQuota.map((r) => (
            <tr key={r.year}>
              <th scope="row">{r.year}</th>
              <td>{r.total.toLocaleString()}</td>
              <td>{r.hss}</td>
              <td>{r.stem}</td>
              <td>{r.free || "—"}</td>
              <td>{r.arts}</td>
              <td>{((r.stem / r.total) * 100).toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
