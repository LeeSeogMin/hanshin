import { TriangleAlert } from "lucide-react";
import { valuesPage as V } from "@/lib/content";

function SimpleTable({ columns, rows, wrap }: { columns: string[]; rows: string[][]; wrap?: boolean }) {
  return (
    <div className="sim-table-wrap">
      <table className={wrap ? "sim-table aptitude-options" : "sim-table values-table"}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <td className="row-label">{r[0]}</td>
              {r.slice(1).map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ValuesDetail() {
  return (
    <section className="detail-section eval-page" aria-labelledby="values-title">
      {/* 1. 히어로 */}
      <header className="eval-hero">
        <span className="kicker">{V.eyebrow}</span>
        <h1 id="values-title" className="eval-hero-h1">
          {V.hero.headline}
        </h1>
        <p className="eval-hero-sub">{V.hero.headlineSub}</p>
        <div className="eval-hero-badges">
          {V.hero.badges.map((b) => (
            <span className={`eval-badge ${b.tone}`} key={b.label}>
              <strong>{b.label}</strong>
              {b.text}
            </span>
          ))}
        </div>
        <div className="eval-hero-figure">
          <div className="eval-hero-big">
            <strong>{V.hero.big.value}</strong>
            <span>{V.hero.big.label}</span>
            <small>{V.hero.big.compare}</small>
          </div>
        </div>
      </header>

      {/* 2. 신호등 */}
      <div className="eval-signals">
        {V.signals.map((s) => (
          <span className={`bluf-signal ${s.tone}`} key={s.label}>
            <strong>{s.label}</strong>
            <small>{s.sub}</small>
          </span>
        ))}
      </div>

      {/* 3. 이해관계 표 */}
      <section className="eval-story">
        <span className="kicker">{V.interests.kicker}</span>
        <h2>{V.interests.title}</h2>
        <p className="eval-lead">{V.interests.lead}</p>
        <SimpleTable columns={V.interests.columns} rows={V.interests.rows} />
      </section>

      {/* 4. 양쪽 논리 */}
      <section className="eval-logic">
        <span className="kicker">{V.logic.kicker}</span>
        <h2>{V.logic.title}</h2>
        <ol className="eval-logic-steps">
          {V.logic.steps.map((step) => (
            <li className="eval-logic-step" key={step.n}>
              <span className="eval-step-num">{step.n}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. 시간 차이·양측 비교 */}
      <section className="eval-story">
        <span className="kicker">{V.horizon.kicker}</span>
        <h2>{V.horizon.title}</h2>
        <SimpleTable columns={V.horizon.columns} rows={V.horizon.rows} />
      </section>
      <section className="eval-story">
        <span className="kicker">{V.sides.kicker}</span>
        <h2>{V.sides.title}</h2>
        <SimpleTable columns={V.sides.columns} rows={V.sides.rows} />
      </section>

      {/* 6. 제3의 대안 */}
      <section className="eval-story">
        <span className="kicker">{V.alternative.kicker}</span>
        <h2>{V.alternative.title}</h2>
        <div className="aptitude-cards">
          {V.alternative.items.map((it) => (
            <article className="aptitude-card" key={it.title}>
              <div className="aptitude-card-head">
                <strong>{it.title}</strong>
              </div>
              <p>{it.body}</p>
            </article>
          ))}
        </div>
        <p className="eval-lead values-note">{V.alternative.note}</p>
      </section>

      {/* 7. 네 명제 판정 + 결론 */}
      <section className="eval-story">
        <span className="kicker">{V.propositions.kicker}</span>
        <h2>{V.propositions.title}</h2>
        <SimpleTable columns={V.propositions.columns} rows={V.propositions.rows} wrap />
        <blockquote className="values-quote">{V.propositions.quote}</blockquote>
      </section>
      <section className="eval-decisive">
        <span className="kicker">종합</span>
        <p>{V.propositions.conclusion}</p>
      </section>

      {/* 8. 의견 4개 항 검토 */}
      <section className="eval-story">
        <span className="kicker">{V.opinion.kicker}</span>
        <h2>{V.opinion.title}</h2>
        <p className="eval-lead">{V.opinion.lead}</p>
        <div className="sim-table-wrap">
          <table className="sim-table aptitude-options">
            <thead>
              <tr>
                <th>의견</th>
                <th>판정</th>
                <th>검토</th>
              </tr>
            </thead>
            <tbody>
              {V.opinion.rows.map((r) => (
                <tr key={r.claim}>
                  <td className="row-label">{r.claim}</td>
                  <td>{r.grade}</td>
                  <td>{r.review}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="eval-lead values-note">{V.opinion.conclusion}</p>
      </section>

      {/* 9. 한계 */}
      <details className="fold-block">
        <summary className="fold-summary">
          <span className="kicker gap-kicker">
            <TriangleAlert aria-hidden="true" size={15} />
            한계
          </span>
          <h3>이 페이지로 말할 수 없는 것</h3>
        </summary>
        <ul className="aptitude-notes">
          {V.limits.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}
