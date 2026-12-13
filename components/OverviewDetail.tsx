import {
  overviewClaims,
  overviewConclusion,
  overviewHead as H,
  overviewLinks,
  overviewNext,
  overviewParts,
  overviewResultNote,
  overviewResults
} from "@/lib/overviewData";

export function OverviewDetail() {
  return (
    <section className="detail-section eval-page summary-page" aria-labelledby="overview-title">
      <header className="summary-head">
        <span className="kicker">{H.eyebrow}</span>
        <h1 id="overview-title" className="eval-hero-h1">
          {H.title}
        </h1>
        <p className="eval-lead">{H.lead}</p>
      </header>

      <section className="eval-decisive summary-verdict" aria-labelledby="overview-conclusion">
        <span className="kicker">전체 결론</span>
        <h2 id="overview-conclusion">계열제 평가가 개편보다 먼저입니다</h2>
        <ol className="ov-conclusion">
          {overviewConclusion.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      </section>

      <nav className="summary-parts" aria-label="종합(요약) 페이지 구성">
        {overviewParts.map((part) => (
          <a key={part.id} href={`#${part.id}`}>
            <b>{part.n}</b>
            <span>{part.label}</span>
            <small>{part.sub}</small>
          </a>
        ))}
      </nav>

      {/* 1부. 계열제 시행 뒤의 입시 결과 */}
      <h2 className="summary-part-title" id="ov-result">
        <b>1</b>
        {overviewParts[0].label}
      </h2>
      <section className="summary-sheet" aria-label="비교 기준별 결과">
        <div className="sim-table-wrap">
          <table className="sim-table reform-table">
            <caption className="sr-only">비교 기준별 한신대 입시 결과와 한계</caption>
            <thead>
              <tr><th scope="col">비교 기준</th><th scope="col">결과</th><th scope="col">한계</th></tr>
            </thead>
            <tbody>
              {overviewResults.map(([name, result, limit]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{result}</td>
                  <td>{limit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="summary-caption">{overviewResultNote}</p>
      </section>

      {/* 2부. 본부 주장과 자료 대조 */}
      <h2 className="summary-part-title" id="ov-claims">
        <b>2</b>
        {overviewParts[1].label}
      </h2>
      <p className="summary-part-lead">
        주장마다 이 사이트가 확인한 자료, 본부 주장을 뒷받침하는 사실과 분석의 한계, 판정을 차례로 적었습니다.
      </p>
      {overviewClaims.map((c, i) => (
        <section key={c.id} className="summary-sheet ov-claim" aria-labelledby={c.id}>
          <span className="kicker">본부 주장 {i + 1}</span>
          <h3 id={c.id}>「{c.claim}」</h3>
          <p className="ov-verdict">
            <b>판정</b>
            {c.verdict}
          </p>
          <div className="ov-cols">
            <div>
              <h4>확인한 자료</h4>
              <ul>
                {c.facts.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>본부 주장을 뒷받침하는 사실과 한계</h4>
              <ul>
                {c.counter.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="summary-links">
            <a href={c.href}>{c.linkLabel}</a>
          </p>
        </section>
      ))}

      {/* 3부. 향후 방향 */}
      <h2 className="summary-part-title" id="ov-next">
        <b>3</b>
        {overviewParts[2].label}
      </h2>
      <section className="summary-sheet" aria-label="향후 방향">
        <ol className="ov-conclusion">
          {overviewNext.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
        <p className="summary-links">
          {overviewLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </p>
      </section>
    </section>
  );
}
