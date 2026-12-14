import { Prose } from "@/components/Prose";
import { Fold } from "@/components/Fold";
import { TriangleAlert } from "lucide-react";
import { aptitudePage as A } from "@/lib/content";

export function AptitudeDetail() {
  return (
    <section className="detail-section eval-page" aria-labelledby="aptitude-title">
      {/* 1. 히어로 */}
      <header className="eval-hero">
        <span className="kicker">{A.eyebrow}</span>
        <h1 id="aptitude-title" className="eval-hero-h1">
          {A.hero.headline}
        </h1>
        <Prose className="eval-hero-sub" text={A.hero.headlineSub} />
        <div className="eval-hero-badges">
          {A.hero.badges.map((b) => (
            <span className={`eval-badge ${b.tone}`} key={b.label}>
              <strong>{b.label}</strong>
              {b.text}
            </span>
          ))}
        </div>
        <div className="eval-hero-figure">
          <div className="eval-hero-big">
            <strong>{A.hero.big.value}</strong>
            <span>{A.hero.big.label}</span>
            <small>{A.hero.big.compare}</small>
          </div>
        </div>
      </header>

      {/* 2. 신호등 */}
      <div className="eval-signals">
        {A.signals.map((s) => (
          <span className={`bluf-signal ${s.tone}`} key={s.label}>
            <strong>{s.label}</strong>
            <small>{s.sub}</small>
          </span>
        ))}
      </div>

      {/* 3. 8개 대학 표 */}
      <section className="eval-story">
        <span className="kicker">{A.table.kicker}</span>
        <h2>{A.table.title}</h2>
        <Prose className="eval-lead" text={A.table.lead} />
        <div className="sim-table-wrap">
          <table className="sim-table">
            <thead>
              <tr>
                {A.table.columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {A.table.rows.map((r) => (
                <tr key={r.name} className={r.highlight ? "row-best" : undefined}>
                  <td className="row-label">{r.name}</td>
                  {r.cells.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Fold title="표 읽는 법과 주의 사항">
        <ul className="aptitude-notes">
          {A.table.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        </Fold>
      </section>

      {/* 4. 최근 입시 — 단계 카드 */}
      <section className="eval-logic">
        <span className="kicker">{A.latest.kicker}</span>
        <h2>{A.latest.title}</h2>
        <ol className="eval-logic-steps">
          {A.latest.steps.map((step) => (
            <li className="eval-logic-step" key={step.n}>
              <span className="eval-step-num">{step.n}</span>
              <div>
                <h3>{step.title}</h3>
                <Prose text={step.body} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. 회복한 대학이 바꾼 것 */}
      <section className="eval-story">
        <span className="kicker">{A.changes.kicker}</span>
        <h2>{A.changes.title}</h2>
        <Prose className="eval-lead" text={A.changes.lead} />
        <Fold title="대학별 전형 변화 보기">
        <div className="aptitude-cards">
          {A.changes.cards.map((c) => (
            <article className="aptitude-card" key={c.name}>
              <div className="aptitude-card-head">
                <strong>{c.name}</strong>
                <span className={`gap-tag tag-${c.grade.startsWith("강") ? "p1" : c.grade.startsWith("중") ? "p2" : "an"}`}>근거 {c.grade}</span>
              </div>
              <p>
                <b>적성 폐지 때</b> {c.replaced}
              </p>
              <p>
                <b>늘어난 곳</b> {c.grew}
              </p>
              <a href={c.href} target="_blank" rel="noreferrer">
                출처 열기
              </a>
            </article>
          ))}
        </div>
        </Fold>
      </section>

      {/* 6. 공통점 (콜아웃) */}
      <section className="eval-decisive">
        <span className="kicker">{A.common.kicker}</span>
        <h2>{A.common.title}</h2>
        {A.common.paragraphs.map((p) => (
          <Prose key={p} text={p} />
        ))}
      </section>

      {/* 7. 처방 후보 */}
      <section className="eval-story">
        <span className="kicker">{A.options.kicker}</span>
        <h2>{A.options.title}</h2>
        <div className="sim-table-wrap">
          <table className="sim-table aptitude-options">
            <thead>
              <tr>
                <th>후보</th>
                <th>근거</th>
                <th>근거 강도</th>
                <th>한계와 반대 근거</th>
              </tr>
            </thead>
            <tbody>
              {A.options.rows.map((r) => (
                <tr key={r.option}>
                  <td className="row-label">{r.option}</td>
                  <td>{r.basis}</td>
                  <td>{r.grade}</td>
                  <td>{r.counter}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. 한계 (접기) */}
      <details className="fold-block">
        <summary className="fold-summary">
          <span className="kicker gap-kicker">
            <TriangleAlert aria-hidden="true" size={15} />
            {A.limits.kicker}
          </span>
          <h3>{A.limits.title}</h3>
        </summary>
        <ul className="aptitude-notes">
          {A.limits.items.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="aptitude-sources">
          {A.limits.sources.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noreferrer">
              {s.name}
            </a>
          ))}
        </p>
      </details>
    </section>
  );
}
