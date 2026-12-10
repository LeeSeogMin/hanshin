import {
  summaryEventLabels,
  summaryIndex,
  summaryMedian,
  summaryText as S,
  summaryUnivs,
  summaryYears,
  type SummaryEventKind
} from "@/lib/summaryData";

const W = 1010;
const H = 540;
const LEFT = 56;
const RIGHT = 800;
const TOP = 96;
const BOTTOM = 492;
const Y_MIN = 40;
const Y_MAX = 160;

const xOf = (year: number) => LEFT + ((year - 2016) / 10) * (RIGHT - LEFT);
const yOf = (v: number) => BOTTOM - ((v - Y_MIN) / (Y_MAX - Y_MIN)) * (BOTTOM - TOP);
const pathOf = (values: number[]) =>
  values.map((v, i) => `${i === 0 ? "M" : "L"}${xOf(summaryYears[i]).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");

const series = summaryUnivs.map((u) => ({ ...u, index: summaryIndex(u.applicants) }));
const median = summaryYears.map((_, i) => summaryMedian(series.map((s) => s.index[i])));
const hanshin = series[0];

// 오른쪽 끝 이름표가 겹치지 않게 위에서부터 15px 간격을 확보한다.
const endLabels = (() => {
  const items = [
    ...series.map((s) => ({ name: s.name, value: s.index[10], kind: s.name === "한신대" ? "hs" : "other" })),
    { name: "11개 대학 중앙값", value: median[10], kind: "median" }
  ]
    .map((it) => ({ ...it, y: yOf(it.value), labelY: yOf(it.value) }))
    .sort((a, b) => a.y - b.y);
  for (let i = 1; i < items.length; i += 1) {
    if (items[i].labelY - items[i - 1].labelY < 15) items[i].labelY = items[i - 1].labelY + 15;
  }
  return items;
})();

const marks: { year: number; row: number; text: string; tone: string; end?: boolean }[] = [
  { year: 2022, row: 0, text: "2022 적성고사 폐지(11개 대학 공통)", tone: "muted", end: true },
  { year: 2023, row: 1, text: "2023 한신: 모든 전형을 계열 모집으로", tone: "hs" },
  { year: 2025, row: 0, text: "2024~2026 다른 대학: 자율전공 추가", tone: "muted" }
];

const gridYears = [2022, 2023, 2024, 2025, 2026];
const gridRows = [...series].sort((a, b) => a.index[10] - b.index[10]);

function toneOf(v: number) {
  if (v < 70) return "t1";
  if (v < 85) return "t2";
  if (v < 100) return "t3";
  if (v < 115) return "t4";
  return "t5";
}

const kinds: SummaryEventKind[] = ["full", "reorg", "add", "essay"];

export function SummaryDetail() {
  return (
    <section className="detail-section eval-page summary-page" aria-labelledby="summary-title">
      <header className="summary-head">
        <span className="kicker">{S.eyebrow}</span>
        <h1 id="summary-title" className="eval-hero-h1">
          {S.title}
        </h1>
        <p className="eval-lead">{S.lead}</p>
      </header>

      {/* 그림 1 */}
      <section className="summary-sheet" aria-labelledby="summary-chart1">
        <span className="kicker">{S.chart1.kicker}</span>
        <h2 id="summary-chart1">{S.chart1.title}</h2>
        <p className="summary-caption">{S.chart1.caption}</p>
        <div className="summary-chart-wrap">
          <svg
            className="summary-chart"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="2016~2026학년도 11개 대학 지원자 수 지수. 2026학년도 한신대 74, 11개 대학 중앙값 105."
          >
            <rect x={xOf(2019) - 16} y={TOP} width={xOf(2020) - xOf(2019) + 32} height={BOTTOM - TOP} className="sc-base" />
            <text x={(xOf(2019) + xOf(2020)) / 2} y={BOTTOM - 8} textAnchor="middle" className="sc-note">
              기준(평균 = 100)
            </text>
            {[40, 60, 80, 100, 120, 140, 160].map((v) => (
              <g key={v}>
                <line x1={LEFT} x2={RIGHT} y1={yOf(v)} y2={yOf(v)} className={v === 100 ? "sc-grid sc-grid-100" : "sc-grid"} />
                <text x={LEFT - 8} y={yOf(v) + 4} textAnchor="end" className="sc-axis">
                  {v}
                </text>
              </g>
            ))}
            {summaryYears.map((y) => (
              <text key={y} x={xOf(y)} y={BOTTOM + 22} textAnchor="middle" className="sc-axis">
                {y}
              </text>
            ))}
            {marks.map((m) => (
              <g key={m.year}>
                <line x1={xOf(m.year)} x2={xOf(m.year)} y1={22 + m.row * 22} y2={BOTTOM} className={`sc-mark sc-mark-${m.tone}`} />
                <text
                  x={xOf(m.year) + (m.end ? -6 : 6)}
                  y={30 + m.row * 22}
                  textAnchor={m.end ? "end" : "start"}
                  className={`sc-mark-text sc-mark-text-${m.tone}`}
                >
                  {m.text}
                </text>
              </g>
            ))}
            {series
              .filter((s) => s.name !== "한신대")
              .map((s) => (
                <path key={s.name} d={pathOf(s.index)} className="sc-line" />
              ))}
            <path d={pathOf(median)} className="sc-line-median" />
            <path d={pathOf(hanshin.index)} className="sc-line-hs" />
            {hanshin.index.map((v, i) => (
              <circle key={summaryYears[i]} cx={xOf(summaryYears[i])} cy={yOf(v)} r={4} className="sc-dot-hs" />
            ))}
            {endLabels.map((l) => (
              <g key={l.name}>
                <line x1={RIGHT + 4} x2={RIGHT + 18} y1={l.y} y2={l.labelY} className="sc-leader" />
                <text x={RIGHT + 22} y={l.labelY + 4} className={`sc-end sc-end-${l.kind}`}>
                  {l.name} {Math.round(l.value)}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <ul className="summary-points">
          {S.chart1.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      {/* 그림 2 */}
      <section className="summary-sheet" aria-labelledby="summary-chart2">
        <span className="kicker">{S.chart2.kicker}</span>
        <h2 id="summary-chart2">{S.chart2.title}</h2>
        <p className="summary-caption">{S.chart2.caption}</p>
        <div className="summary-legend">
          {kinds.map((k) => (
            <span key={k} className={`summary-chip chip-${k}`}>
              {summaryEventLabels[k]}
            </span>
          ))}
          <span className="summary-scale">
            지수
            <i className="summary-cell-t1">70 미만</i>
            <i className="summary-cell-t2">70~84</i>
            <i className="summary-cell-t3">85~99</i>
            <i className="summary-cell-t4">100~114</i>
            <i className="summary-cell-t5">115 이상</i>
          </span>
        </div>
        <div className="sim-table-wrap">
          <table className="summary-grid">
            <thead>
              <tr>
                <th>대학</th>
                {gridYears.map((y) => (
                  <th key={y}>
                    {y}
                    {y === 2022 ? <small>적성고사 폐지</small> : null}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {gridRows.map((u) => (
                <tr key={u.name} className={u.name === "한신대" ? "summary-row-hs" : undefined}>
                  <th scope="row">
                    {u.name}
                    {u.note ? <small>{u.note}</small> : null}
                  </th>
                  {gridYears.map((y) => {
                    const v = u.index[y - 2016];
                    return (
                      <td key={y} className={`summary-cell-${toneOf(v)}`}>
                        <strong>{Math.round(v)}</strong>
                        {u.events
                          .filter((e) => e.year === y)
                          .map((e) => (
                            <span key={e.text} className={`summary-chip chip-${e.kind}`}>
                              {e.text}
                            </span>
                          ))}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="summary-points">
          {S.chart2.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="summary-gaps">{S.chart2.gaps}</p>
      </section>

      <section className="eval-decisive summary-verdict">
        <span className="kicker">{S.verdict.kicker}</span>
        <h2>{S.verdict.title}</h2>
        {S.verdict.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="summary-links">
          {S.verdict.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </p>
      </section>
    </section>
  );
}
