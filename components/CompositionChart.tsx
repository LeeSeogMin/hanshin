import { compositionMedian, compositionMethodRows, compositionRows, fieldRatioRows } from "@/lib/compositionData";

const W = 900;
const ROW = 34;
const TOP = 30;
const LEFT = 150;
const RIGHT = 820;
const MIN = -40;
const MAX = 50;
const H = TOP + compositionRows.length * ROW + 40;
const x = (v: number) => LEFT + ((v - MIN) / (MAX - MIN)) * (RIGHT - LEFT);
const fmt = (v: number) => (v > 0 ? `+${v.toFixed(1)}%` : `−${Math.abs(v).toFixed(1)}%`);

export function CompositionChart() {
  return (
    <div className="summary-chart-wrap">
      <svg
        className="summary-chart cc-chart"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="적성고사 폐지 8개 대학의 2026학년도 실제 지원자와 계열 구성으로 계산한 기대 지원자의 차이. 한신대 −16.2%로 8개 대학 중 둘째로 낮고, 중앙값은 +11.6%. 경쟁률 변화율 방식."
      >
        {[-40, -20, 0, 20, 40].map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={TOP - 8} y2={H - 30} className={v === 0 ? "cc-zero" : "sc-grid"} />
            <text x={x(v)} y={H - 10} textAnchor="middle" className="sc-axis">{v > 0 ? `+${v}%` : `${v}%`}</text>
          </g>
        ))}
        <line x1={x(compositionMedian)} x2={x(compositionMedian)} y1={TOP - 8} y2={H - 30} className="cc-median" />
        <text x={x(compositionMedian) + 6} y={TOP - 12} className="sc-note">중앙값 +{compositionMedian}%</text>
        {compositionRows.map((r, i) => {
          const y = TOP + i * ROW;
          const hs = r.name === "한신대";
          const x0 = x(Math.min(0, r.gap));
          const w = Math.abs(x(r.gap) - x(0));
          return (
            <g key={r.name}>
              <text x={LEFT - 12} y={y + ROW / 2 + 5} textAnchor="end" className={hs ? "cc-label cc-label-hs" : "cc-label"}>{r.name}</text>
              <rect x={x0} y={y + 7} width={Math.max(w, 2)} height={ROW - 14} rx={4} className={hs ? "cc-bar-hs" : r.gap < 0 ? "cc-bar-neg" : "cc-bar-pos"}>
                <title>{`${r.name}: 기대 ${r.expected.toLocaleString()}명, 실제 ${r.actual.toLocaleString()}명 (${fmt(r.gap)})`}</title>
              </rect>
              <text
                x={r.gap < 0 ? x0 - 8 : x(r.gap) + 8}
                y={y + ROW / 2 + 5}
                textAnchor={r.gap < 0 ? "end" : "start"}
                className={hs ? "cc-val cc-val-hs" : "cc-val"}
              >
                {fmt(r.gap)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function CompositionTable() {
  return (
    <div className="sim-table-wrap">
      <table className="sim-table reform-table rm-table">
        <caption className="sr-only">계열 구성 통제 후 기대 지원자와 실제 지원자, 2022→2026학년도</caption>
        <thead>
          <tr><th scope="col">대학</th><th scope="col">2022 지원자</th><th scope="col">2026 기대 지원자</th><th scope="col">2026 실제 지원자</th><th scope="col">차이</th></tr>
        </thead>
        <tbody>
          {compositionRows.map((r) => (
            <tr key={r.name} className={r.name === "한신대" ? "row-best" : undefined}>
              <th scope="row">{r.name}</th>
              <td>{r.base.toLocaleString()}</td>
              <td>{r.expected.toLocaleString()}</td>
              <td>{r.actual.toLocaleString()}</td>
              <td>{fmt(r.gap)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CompositionMethodTable() {
  return (
    <div className="sim-table-wrap">
      <table className="sim-table reform-table rm-table">
        <caption className="sr-only">계산 방식별 기대 지원자 대비 2026학년도 실제 지원자의 차이</caption>
        <thead>
          <tr><th scope="col">대학</th><th scope="col">경쟁률 변화율 방식</th><th scope="col">지원자 수 변화율 방식</th></tr>
        </thead>
        <tbody>
          {compositionMethodRows.map((r) => (
            <tr key={r.name} className={r.name === "한신대" ? "row-best" : undefined}>
              <th scope="row">{r.name}</th>
              <td>{fmt(r.byRatio)}</td>
              <td>{fmt(r.byApps)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ratio = (v: number | null, n?: number | null) => (v === null ? "—" : n ? `${v.toFixed(2)} (${n}명)` : v.toFixed(2));

export function FieldRatioTable() {
  return (
    <div className="sim-table-wrap">
      <table className="sim-table reform-table rm-table">
        <caption className="sr-only">계열별 정원내 경쟁률, 한신대와 수도권 대학, 2022·2026학년도</caption>
        <thead>
          <tr><th scope="col">계열</th><th scope="col">한신 2022</th><th scope="col">한신 2026</th><th scope="col">수도권 2022</th><th scope="col">수도권 2026</th></tr>
        </thead>
        <tbody>
          {fieldRatioRows.map((r) => (
            <tr key={r.name} className={r.name === "인문사회" ? "row-best" : undefined}>
              <th scope="row">{r.name}</th>
              <td>{ratio(r.hs22, r.hsN22)}</td>
              <td>{ratio(r.hs26, r.hsN26)}</td>
              <td>{ratio(r.cap22)}</td>
              <td>{ratio(r.cap26)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
