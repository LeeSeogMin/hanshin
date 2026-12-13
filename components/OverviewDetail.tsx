import { RegionalTrend } from "@/components/EvaluationCharts";
import { RecruitModeChart } from "@/components/RecruitModeChart";
import { FieldRatioTable } from "@/components/CompositionChart";
import {
  overviewClaims,
  overviewClaimTable,
  overviewConclusion,
  overviewHead as H,
  overviewChoiceRows,
  overviewFutureAi,
  overviewFutureAiNote,
  overviewFutureAvoid,
  overviewFutureDirections,
  overviewFutureLimit,
  overviewParts,
  overviewPopRows,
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

      <nav className="summary-parts ov-parts" aria-label="종합(요약) 페이지 구성">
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
      <RegionalTrend />
      <section className="summary-sheet" aria-labelledby="overview-results">
        <span className="kicker">표 1</span>
        <h3 id="overview-results">비교 기준별 결과와 한계</h3>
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
        <p className="ov-more">
          자세한 내용은 여기를 참조 바랍니다 → <a href="/summary">계열제 요약</a>
        </p>
      </section>

      {/* 2부. 본부 주장과 자료 대조 */}
      <h2 className="summary-part-title" id="ov-claims">
        <b>2</b>
        {overviewParts[1].label}
      </h2>
      <section className="summary-sheet" aria-labelledby="overview-claim-table">
        <span className="kicker">표 2</span>
        <h3 id="overview-claim-table">본부 주장별 판정</h3>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table">
            <caption className="sr-only">본부 주장별 판정과 핵심 수치</caption>
            <thead>
              <tr><th scope="col">본부 주장</th><th scope="col">판정</th><th scope="col">핵심 수치</th></tr>
            </thead>
            <tbody>
              {overviewClaimTable.map((r, i) => (
                <tr key={r.claim}>
                  <th scope="row">
                    <a href={`#${overviewClaims[i].id}`}>{i + 1}. {r.claim}</a>
                  </th>
                  <td><b>{r.verdict}</b></td>
                  <td>{r.key}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {overviewClaims.map((c, i) => (
        <section key={c.id} className="summary-sheet ov-claim" aria-labelledby={c.id}>
          <span className="kicker">본부 주장 {i + 1}</span>
          <h3 id={c.id}>「{c.claim}」</h3>
          <p className="ov-verdict">
            <b>판정</b>
            {c.verdict}
          </p>
          {c.visual === "recruit" && (
            <figure className="ov-figure">
              <figcaption>계열 단위 전형과 전공 단위 전형의 수시 경쟁률 (2022~2027학년도, 진학어플라이 최종 경쟁률)</figcaption>
              <RecruitModeChart />
            </figure>
          )}
          {c.visual === "field" && (
            <figure className="ov-figure">
              <figcaption>계열별 정원내 경쟁률: 한신대와 수도권 대학 (대학알리미 표준분류, 괄호 안은 한신 모집인원)</figcaption>
              <FieldRatioTable />
            </figure>
          )}
          {c.visual === "choice" && (
            <figure className="ov-figure">
              <figcaption>한신대에서 운영 중인 전공 선택·변경 제도</figcaption>
              <div className="sim-table-wrap">
                <table className="sim-table reform-table">
                  <caption className="sr-only">운영 중인 전공 선택·변경 제도</caption>
                  <thead>
                    <tr><th scope="col">제도</th><th scope="col">내용</th></tr>
                  </thead>
                  <tbody>
                    {overviewChoiceRows.map((r) => (
                      <tr key={r.name}>
                        <th scope="row">{r.name}</th>
                        <td>{r.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </figure>
          )}
          {c.visual === "pop" && (
            <figure className="ov-figure">
              <figcaption>전국 18세 인구(통계청 중위추계)와 본부 예측의 미달 시점</figcaption>
              <div className="sim-table-wrap">
                <table className="sim-table reform-table">
                  <caption className="sr-only">전국 18세 인구와 본부 예측의 미달 시점</caption>
                  <thead>
                    <tr><th scope="col">시점</th><th scope="col">18세 인구</th><th scope="col">비고</th></tr>
                  </thead>
                  <tbody>
                    {overviewPopRows.map((r) => (
                      <tr key={r.year}>
                        <th scope="row">{r.year}</th>
                        <td>{r.value}</td>
                        <td>{r.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </figure>
          )}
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
          <p className="ov-more">
            자세한 내용은 여기를 참조 바랍니다 → <a href={c.href}>{c.linkLabel}</a>
          </p>
        </section>
      ))}

      {/* 3부. AI 시대 미래전략 */}
      <h2 className="summary-part-title" id="ov-future">
        <b>3</b>
        {overviewParts[2].label}
      </h2>
      <section className="summary-sheet" aria-labelledby="overview-future">
        <span className="kicker">표 3</span>
        <h3 id="overview-future">AI 활용역량과 전공역량의 결합</h3>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table">
            <caption className="sr-only">AI 시대 미래전략의 방향</caption>
            <thead>
              <tr><th scope="col">방향</th><th scope="col">내용</th></tr>
            </thead>
            <tbody>
              {overviewFutureDirections.map((r) => (
                <tr key={r.name}>
                  <th scope="row">{r.name}</th>
                  <td>{r.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ov-verdict">
          <b>한계</b>
          {overviewFutureLimit}
        </p>
      </section>
      <section className="summary-sheet" aria-labelledby="overview-future-ai">
        <span className="kicker">표 4</span>
        <h3 id="overview-future-ai">AI 단위의 수시 경쟁률 (진학사 최종 집계)</h3>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table rm-table">
            <caption className="sr-only">AI 단위와 정원내 수시 전체의 경쟁률, 2026·2027학년도</caption>
            <thead>
              <tr><th scope="col">모집 단위</th><th scope="col">2026학년도</th><th scope="col">2027학년도</th></tr>
            </thead>
            <tbody>
              {overviewFutureAi.map((r) => (
                <tr key={r.unit} className={r.unit === "정원내 수시 전체" ? "row-best" : undefined}>
                  <th scope="row">{r.unit}</th>
                  <td>{r.y26}</td>
                  <td>{r.y27}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="summary-caption">{overviewFutureAiNote}</p>
      </section>
      <section className="summary-sheet" aria-labelledby="overview-future-avoid">
        <span className="kicker">표 5</span>
        <h3 id="overview-future-avoid">근거가 부족한 개편안</h3>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table">
            <caption className="sr-only">근거가 부족한 개편안과 이유</caption>
            <thead>
              <tr><th scope="col">개편안</th><th scope="col">근거가 부족한 이유</th></tr>
            </thead>
            <tbody>
              {overviewFutureAvoid.map((r) => (
                <tr key={r.plan}>
                  <th scope="row">{r.plan}</th>
                  <td>{r.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ov-more">
          자세한 내용은 여기를 참조 바랍니다 → <a href="/future">AI 시대 미래전략</a>
        </p>
      </section>
    </section>
  );
}
