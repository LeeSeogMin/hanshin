import {
  sdidPlacebos,
  sdidSeries,
  summaryEventLabels,
  summaryIndex,
  summaryMedian,
  summaryText as S,
  summaryUnivs,
  summaryYears,
  trendSeries,
  trendYears,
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
    { name: "6개 대학 중앙값", value: median[10], kind: "median" }
  ]
    .map((it) => ({ ...it, y: yOf(it.value), labelY: yOf(it.value) }))
    .sort((a, b) => a.y - b.y);
  for (let i = 1; i < items.length; i += 1) {
    if (items[i].labelY - items[i - 1].labelY < 15) items[i].labelY = items[i - 1].labelY + 15;
  }
  return items;
})();

const marks: { year: number; row: number; text: string; tone: string; end?: boolean }[] = [
  { year: 2022, row: 0, text: "2022 적성고사 폐지(6개 대학 공통)", tone: "muted", end: true },
  { year: 2023, row: 1, text: "2023 한신: 수시 448명 계열 모집", tone: "hs" },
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

// 그림 1·2 공용 눈금 (가로 2016~2026학년도)
function makeScale(yMin: number, yMax: number) {
  const x = (year: number) => LEFT + ((year - 2016) / 10) * (RIGHT - LEFT);
  const y = (v: number) => BOTTOM - ((v - yMin) / (yMax - yMin)) * (BOTTOM - TOP);
  const path = (values: number[]) =>
    values.map((v, i) => `${i === 0 ? "M" : "L"}${x(trendYears[i]).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return { x, y, path };
}

// 오른쪽 끝 이름표를 값 순서대로 놓고 15px 간격을 확보한다.
function spreadLabels<T extends { value: number }>(items: T[], y: (v: number) => number) {
  const out = items.map((it) => ({ ...it, y: y(it.value), labelY: y(it.value) })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < out.length; i += 1) {
    if (out[i].labelY - out[i - 1].labelY < 15) out[i].labelY = out[i - 1].labelY + 15;
  }
  const over = out.length ? out[out.length - 1].labelY - (BOTTOM + 6) : 0;
  if (over > 0) out.forEach((it) => (it.labelY -= over));
  return out;
}

const trendScale = makeScale(0, 22);
const trendLabels = spreadLabels(
  trendSeries.map((t) => ({ name: t.name, kind: t.kind, value: t.values[10] })),
  trendScale.y
);
const trendMarks = [
  { year: 2022, row: 0, text: "2022 적성고사 전형 폐지", tone: "muted", end: true },
  { year: 2023, row: 1, text: "2023 한신: 계열 모집 도입", tone: "hs", end: false }
];

const sdidScale = makeScale(4, 11);
const sdidLabels = spreadLabels(
  [
    { name: "한신대", kind: "hs", value: sdidSeries.hanshin[10] },
    { name: "가상의 비교 대학", kind: "median", value: sdidSeries.synth[10] }
  ],
  sdidScale.y
);
const placeboMax = 2.5;

export function SummaryDetail() {
  return (
    <section className="detail-section eval-page summary-page" aria-labelledby="summary-title">
      <header className="summary-head">
        <span className="kicker">{S.eyebrow}</span>
        <h1 id="summary-title" className="eval-hero-h1">
          {S.title}
        </h1>
        <p className="eval-lead">{S.lead}</p>
        <nav className="summary-parts" aria-label="종합 페이지 구성">
          {S.parts.map((part) => (
            <a key={part.id} href={`#${part.id}`}>
              <b>{part.n}</b>
              <span>{part.label}</span>
              <small>{part.sub}</small>
            </a>
          ))}
        </nav>
      </header>

      {/* 1부. 주변 대학과 비교 */}
      <h2 className="summary-part-title" id="part-trend">
        <b>1</b>
        {S.parts[0].label}
      </h2>
      <section className="summary-sheet" aria-labelledby="summary-trend">
        <span className="kicker">{S.trend.kicker}</span>
        <h3 id="summary-trend">{S.trend.title}</h3>
        <p className="summary-caption">{S.trend.caption}</p>
        <div className="summary-chart-wrap">
          <svg
            className="summary-chart"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="2016~2026학년도 한신대, 경기도 대학 평균, 전체 대학 평균, 경기 남부 비교 대학 8곳의 경쟁률. 2026학년도 한신대 7.1, 경기도 대학 평균 10.09, 전체 대학 평균 8.19."
          >
            {[0, 5, 10, 15, 20].map((v) => (
              <g key={v}>
                <line x1={LEFT} x2={RIGHT} y1={trendScale.y(v)} y2={trendScale.y(v)} className="sc-grid" />
                <text x={LEFT - 8} y={trendScale.y(v) + 4} textAnchor="end" className="sc-axis">
                  {v}
                </text>
              </g>
            ))}
            {trendYears.map((y) => (
              <text key={y} x={trendScale.x(y)} y={BOTTOM + 22} textAnchor="middle" className="sc-axis">
                {y}
              </text>
            ))}
            {trendMarks.map((m) => (
              <g key={m.year}>
                <line
                  x1={trendScale.x(m.year)}
                  x2={trendScale.x(m.year)}
                  y1={22 + m.row * 22}
                  y2={BOTTOM}
                  className={`sc-mark sc-mark-${m.tone}`}
                />
                <text
                  x={trendScale.x(m.year) + (m.end ? -6 : 6)}
                  y={30 + m.row * 22}
                  textAnchor={m.end ? "end" : "start"}
                  className={`sc-mark-text sc-mark-text-${m.tone}`}
                >
                  {m.text}
                </text>
              </g>
            ))}
            {trendSeries
              .filter((t) => t.kind === "other")
              .map((t) => (
                <path key={t.name} d={trendScale.path(t.values)} className="sc-line" />
              ))}
            {trendSeries
              .filter((t) => t.kind === "all" || t.kind === "gyeonggi")
              .map((t) => (
                <path key={t.name} d={trendScale.path(t.values)} className={`sc-line-${t.kind}`} />
              ))}
            <path d={trendScale.path(trendSeries[0].values)} className="sc-line-hs" />
            {trendSeries[0].values.map((v, i) => (
              <circle key={trendYears[i]} cx={trendScale.x(trendYears[i])} cy={trendScale.y(v)} r={4} className="sc-dot-hs" />
            ))}
            {trendLabels.map((l) => (
              <g key={l.name}>
                <line x1={RIGHT + 4} x2={RIGHT + 18} y1={l.y} y2={l.labelY} className="sc-leader" />
                <text x={RIGHT + 22} y={l.labelY + 4} className={`sc-end sc-end-${l.kind}`}>
                  {l.name} {l.value.toFixed(1)}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <ul className="summary-points">
          {S.trend.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      {/* 2부. 가상의 비교 대학과 비교 */}
      <h2 className="summary-part-title" id="part-sdid">
        <b>2</b>
        {S.parts[1].label}
      </h2>
      <section className="summary-sheet" aria-labelledby="summary-sdid">
        <span className="kicker">{S.sdid.kicker}</span>
        <h3 id="summary-sdid">{S.sdid.title}</h3>
        <p className="summary-caption">{S.sdid.caption}</p>
        <div className="summary-chart-wrap">
          <svg
            className="summary-chart"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="2016~2026학년도 한신대와 가상의 비교 대학 경쟁률. 2026학년도 한신대 7.1, 가상의 비교 대학 10.51."
          >
            <rect
              x={sdidScale.x(2023) - 14}
              y={TOP}
              width={sdidScale.x(2026) - sdidScale.x(2023) + 28}
              height={BOTTOM - TOP}
              className="sc-base"
            />
            <text x={sdidScale.x(2024.5)} y={BOTTOM - 8} textAnchor="middle" className="sc-note">
              계열 모집 기간
            </text>
            {[4, 5, 6, 7, 8, 9, 10, 11].map((v) => (
              <g key={v}>
                <line x1={LEFT} x2={RIGHT} y1={sdidScale.y(v)} y2={sdidScale.y(v)} className="sc-grid" />
                <text x={LEFT - 8} y={sdidScale.y(v) + 4} textAnchor="end" className="sc-axis">
                  {v}
                </text>
              </g>
            ))}
            {trendYears.map((y) => (
              <text key={y} x={sdidScale.x(y)} y={BOTTOM + 22} textAnchor="middle" className="sc-axis">
                {y}
              </text>
            ))}
            {trendMarks.map((m) => (
              <g key={m.year}>
                <line
                  x1={sdidScale.x(m.year)}
                  x2={sdidScale.x(m.year)}
                  y1={22 + m.row * 22}
                  y2={BOTTOM}
                  className={`sc-mark sc-mark-${m.tone}`}
                />
                <text
                  x={sdidScale.x(m.year) + (m.end ? -6 : 6)}
                  y={30 + m.row * 22}
                  textAnchor={m.end ? "end" : "start"}
                  className={`sc-mark-text sc-mark-text-${m.tone}`}
                >
                  {m.text}
                </text>
              </g>
            ))}
            <path d={sdidScale.path(sdidSeries.synth)} className="sc-line-median" />
            <path d={sdidScale.path(sdidSeries.hanshin)} className="sc-line-hs" />
            {sdidSeries.hanshin.map((v, i) => (
              <circle key={trendYears[i]} cx={sdidScale.x(trendYears[i])} cy={sdidScale.y(v)} r={4} className="sc-dot-hs" />
            ))}
            {[6, 7, 8, 9, 10].map((i) => (
              <g key={i}>
                <text x={sdidScale.x(trendYears[i]) + (i < 8 ? 18 : 0)} y={sdidScale.y(sdidSeries.synth[i]) - 10} textAnchor="middle" className="sc-end sc-end-median">
                  {sdidSeries.synth[i].toFixed(1)}
                </text>
                <text x={sdidScale.x(trendYears[i]) + (i === 6 ? -20 : i === 7 ? 18 : 0)} y={sdidScale.y(sdidSeries.hanshin[i]) + 20} textAnchor="middle" className="sc-end sc-end-hs">
                  {sdidSeries.hanshin[i].toFixed(1)}
                </text>
              </g>
            ))}
            {sdidLabels.map((l) => (
              <text key={l.name} x={RIGHT + 14} y={l.labelY + 4} className={`sc-end sc-end-${l.kind}`}>
                {l.name}
              </text>
            ))}
          </svg>
        </div>
        <div className="summary-placebo">
          <h4>{S.sdid.placeboTitle}</h4>
          {sdidPlacebos.map((b) => (
            <div key={b.year} className={`placebo-row${b.actual ? " actual" : ""}${b.star ? " star" : ""}`}>
              <span>{b.year}</span>
              <div className="placebo-track">
                <i
                  className={b.value < 0 ? "neg" : "pos"}
                  style={{ width: `${(Math.abs(b.value) / placeboMax) * 50}%`, [b.value < 0 ? "right" : "left"]: "50%" }}
                />
              </div>
              <strong>{b.value > 0 ? "+" : "−"}{Math.abs(b.value).toFixed(2)}</strong>
            </div>
          ))}
          <p>{S.sdid.placeboNote}</p>
        </div>
        <ul className="summary-points">
          {S.sdid.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      {/* 3부. 적성고사를 함께 폐지한 경기 남부 6개 대학과 비교 */}
      <h2 className="summary-part-title" id="part-aptitude">
        <b>3</b>
        {S.parts[2].label}
      </h2>
      <p className="summary-part-lead">{S.aptitudeLead}</p>

      {/* 그림 3 */}
      <section className="summary-sheet" aria-labelledby="summary-chart1">
        <span className="kicker">{S.chart1.kicker}</span>
        <h3 id="summary-chart1">{S.chart1.title}</h3>
        <p className="summary-caption">{S.chart1.caption}</p>
        <div className="summary-chart-wrap">
          <svg
            className="summary-chart"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="2016~2026학년도 경기 남부 6개 대학 지원자 수 지수. 2026학년도 한신대 74, 6개 대학 중앙값 102."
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

      {/* 그림 4 */}
      <section className="summary-sheet" aria-labelledby="summary-chart2">
        <span className="kicker">{S.chart2.kicker}</span>
        <h3 id="summary-chart2">{S.chart2.title}</h3>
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
