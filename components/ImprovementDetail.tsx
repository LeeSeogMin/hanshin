import { Prose } from "@/components/Prose";
import { Fold } from "@/components/Fold";
import { BookOpen, TriangleAlert } from "lucide-react";
import { gapsByMenu, improvementPage as I, menuBlockLabels, type ImprovementSubKey } from "@/lib/content";

type ExistingImprovementSubKey = Exclude<ImprovementSubKey, "reform2027">;

const titleByKey: Record<ExistingImprovementSubKey, string> = {
  incremental: I.incremental.title,
  stability: I.stability.title,
  balance: "쏠림을 막는 설계",
  multimajor: I.multiMajor.title
};

type ImprovementDetailProps = {
  activeKey: ExistingImprovementSubKey;
};

export function ImprovementDetail({ activeKey }: ImprovementDetailProps) {
  const gaps = gapsByMenu.improvement;
  const blockLabels = menuBlockLabels.improvement;

  return (
    <section className="detail-section eval-page" aria-labelledby="improvement-title">
      {/* 히어로 (축별) */}
      <header className="eval-hero">
        <span className="kicker">{I.eyebrow}</span>
        <h1 id="improvement-title" className="eval-hero-h1">
          {titleByKey[activeKey]}
        </h1>
        <Prose className="eval-hero-sub" text={I.hero.headlineSub} />
      </header>

      {/* === 축 ② 대규모 전환 → 증분형 보조 맞추기 === */}
      {activeKey === "incremental" ? (
        <section className="eval-story">
          <span className="kicker">{I.incremental.kicker}</span>
          <Prose className="eval-lead" text={I.incremental.lead} />
          <div className="eval-hero-badges pillar-points">
            {I.incremental.points.map((p) => (
              <span className={`eval-badge ${p.tone}`} key={p.label}>
                <strong>{p.label}</strong>
                {p.text}
              </span>
            ))}
          </div>
          <article className="eval-support-card pillar-framing">
            <h4>{I.incremental.framing.title}</h4>
            <Prose text={I.incremental.framing.body} />
          </article>
          <Fold title={I.incremental.how.title}>
          <div className="eval-howmodeled">
            <dl className="eval-glossary-list">
              {I.incremental.how.items.map((it) => (
                <div className="eval-glossary-item" key={it.term}>
                  <dt>{it.term}</dt>
                  <dd>{it.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
          </Fold>
        </section>
      ) : null}

      {/* === 축 ③ 잦은 전형·제도 변경 멈추기 === */}
      {activeKey === "stability" ? (
        <section className="eval-story">
          <span className="kicker">{I.stability.kicker}</span>
          <Prose className="eval-lead" text={I.stability.lead} />
          <article className="sim-card pillar-table">
            <h4>{I.stability.table.title}</h4>
            <div className="sim-table-wrap">
              <table className="sim-table">
                <thead>
                  <tr>
                    {I.stability.table.head.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {I.stability.table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, ci) => (
                        <td key={ci} className={ci === 0 ? "row-label" : undefined}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Prose className="sim-interpretation" text={I.stability.table.caption} />
          </article>
          <div className="eval-support-grid pillar-stance-grid">
            <article className="eval-support-card">
              <h4>{I.stability.contrast.title}</h4>
              <Prose text={I.stability.contrast.body} />
            </article>
            <article className="eval-support-card pillar-stance">
              <h4>{I.stability.stance.title}</h4>
              <Prose text={I.stability.stance.body} />
            </article>
          </div>
        </section>
      ) : null}

      {/* === 축 ① 쏠림을 막는 설계 === */}
      {activeKey === "balance" ? (
        <>
          {/* 지금 무슨 일이 */}
          <section className="eval-story">
            <span className="kicker">{I.intro.kicker}</span>
            <h2>{I.intro.title}</h2>
            <Prose className="eval-lead" text={I.intro.body} />
          </section>

          {/* 시뮬레이션 (쉬운 표) */}
          <section className="eval-story">
            <span className="kicker">{I.sims.kicker}</span>
            <h2>{I.sims.title}</h2>
            <Prose className="eval-lead" text={I.sims.lead} />
            <div className="sim-grid">
              {I.sims.tables.map((t) => (
                <article className="sim-card" key={t.title}>
                  <h4>{t.title}</h4>
                  <div className="sim-table-wrap">
                    <table className="sim-table">
                      <thead>
                        <tr>
                          {t.head.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {t.rows.map((row, ri) => (
                          <tr key={row[0]} className={t.highlight === ri ? "row-best" : undefined}>
                            {row.map((cell, ci) => (
                              <td key={ci} className={ci === 0 ? "row-label" : undefined}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <Prose className="sim-interpretation" text={t.note} />
                </article>
              ))}
            </div>
            {I.sims.howModeled ? (
              <Fold title={I.sims.howModeled.title}>
              <div className="eval-howmodeled">
                <dl className="eval-glossary-list">
                  {I.sims.howModeled.items.map((it) => (
                    <div className="eval-glossary-item" key={it.term}>
                      <dt>{it.term}</dt>
                      <dd>{it.desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              </Fold>
            ) : null}
            <Prose className="eval-figure-note" text={I.sims.caveat} />
          </section>

          {/* 용어 풀이 (접기) */}
          <details className="fold-block eval-glossary">
            <summary className="fold-summary">
              <span className="kicker">
                <BookOpen aria-hidden="true" size={15} />
                {I.glossary.kicker}
              </span>
              <h3>{I.glossary.title}</h3>
            </summary>
            <dl className="eval-glossary-list">
              {I.glossary.items.map((g) => (
                <div className="eval-glossary-item" key={g.term}>
                  <dt>{g.term}</dt>
                  <dd>{g.desc}</dd>
                </div>
              ))}
            </dl>
          </details>

          {/* 핵심 카드 */}
          <section className="eval-story">
            <span className="kicker">{I.cards.kicker}</span>
            <h2>{I.cards.title}</h2>
            <div className="eval-support-grid">
              {I.cards.items.map((card) => (
                <article className="eval-support-card" key={card.title}>
                  <h4>{card.title}</h4>
                  <Prose text={card.body} />
                </article>
              ))}
            </div>
          </section>
        </>
      ) : null}

      {/* === 축 ④ 다전공 의무화 === */}
      {activeKey === "multimajor" ? (
        <section className="eval-story">
          <span className="kicker">{I.multiMajor.kicker}</span>
          <Prose className="eval-lead" text={I.multiMajor.lead} />
          <div className="eval-hero-badges pillar-points">
            {I.multiMajor.points.map((p) => (
              <span className={`eval-badge ${p.tone}`} key={p.label}>
                <strong>{p.label}</strong>
                {p.text}
              </span>
            ))}
          </div>
          <div className="eval-support-grid pillar-stance-grid">
            {I.multiMajor.cards.map((card) => (
              <article className="eval-support-card" key={card.title}>
                <h4>{card.title}</h4>
                <Prose text={card.body} />
              </article>
            ))}
          </div>
          <article className="sim-card pillar-table">
            <h4>{I.multiMajor.table.title}</h4>
            <div className="sim-table-wrap">
              <table className="sim-table">
                <thead>
                  <tr>
                    {I.multiMajor.table.head.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {I.multiMajor.table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, ci) => (
                        <td key={ci} className={ci === 0 ? "row-label" : undefined}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Prose className="sim-interpretation" text={I.multiMajor.table.caption} />
          </article>
          <article className="eval-support-card pillar-stance">
            <h4>{I.multiMajor.stance.title}</h4>
            <Prose text={I.multiMajor.stance.body} />
          </article>
        </section>
      ) : null}

      {/* 공론 질문 (공통) */}
      <div className="question-panel">
        <div>
          <span className="kicker">{I.questions.kicker}</span>
          <h3>{I.questions.title}</h3>
        </div>
        <ul>
          {I.questions.items.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </div>

      {/* 데이터 공백 (접기, 공통) */}
      <details className="fold-block">
        <summary className="fold-summary">
          <span className="kicker gap-kicker">
            <TriangleAlert aria-hidden="true" size={15} />
            {blockLabels.gapKicker}
          </span>
          <h3>{blockLabels.gapTitle}</h3>
        </summary>
        <p className="gap-lead">{blockLabels.gapLead}</p>
        <div className="gap-grid">
          {gaps.map((gap) => (
            <article className="gap-card" key={gap.title}>
              <div className="gap-head">
                <strong>{gap.title}</strong>
                <span className={`gap-tag tag-${gap.tag === "1순위" ? "p1" : gap.tag === "2순위" ? "p2" : "an"}`}>
                  {gap.tag}
                </span>
              </div>
              <p className="gap-need">
                <b>필요</b>
                {gap.need}
              </p>
              <p className="gap-limit">
                <b>한계</b>
                {gap.limit}
              </p>
            </article>
          ))}
        </div>
      </details>
    </section>
  );
}
