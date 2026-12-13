import { Prose } from "@/components/Prose";
import { Fold } from "@/components/Fold";
import { RegionalTrend, SyntheticComparison, AptitudeComparison } from "@/components/EvaluationCharts";
import Image from "next/image";
import { FileSearch, FlaskConical, TriangleAlert } from "lucide-react";
import { cardEvidenceByMenu, evaluationPage as E, sections } from "@/lib/content";

export function EvaluationDetail() {
  const detail = sections.evaluation;
  const detailEvidence = cardEvidenceByMenu.evaluation;
  const detailCaption =
    "대학알리미 전국 자료로 SDID(19개 대학의 경쟁률을 가중 결합한 ‘합성 비교군’)를 추정한 결과입니다. 비교군보다 더 떨어진 방향은 일치하지만(점추정 −1.4~−2.2, 2016~2026학년도·본교 값 기준), 2022학년도 차이(−0.94)는 계열제 이전 변동 범위(−1.10 ~ +0.89) 안이고 2023~2026학년도 차이(−2.14 ~ −3.35)는 그 범위 밖입니다. 2023년 이후 한신의 상대적 회복 부진에서는 지금까지 검토한 원인 후보 가운데 계열제가 가장 유력합니다. 다만 같은 해에 전형과 학과 통합이 함께 바뀌어 확정하지는 못했고, 이 그래프의 차이를 계열제 효과의 크기로 쓸 수 없습니다.";

  return (
    <section className="detail-section eval-page" aria-labelledby="evaluation-title">
      {/* 1. 히어로 — 한눈에 */}
      <header className="eval-hero">
        <span className="kicker">{E.eyebrow}</span>
        <h1 id="evaluation-title" className="eval-hero-h1">
          {E.hero.headline}
        </h1>
        <Prose className="eval-hero-sub" text={E.hero.headlineSub} />
        <div className="eval-hero-badges">
          {E.hero.badges.map((b) => (
            <span className={`eval-badge ${b.tone}`} key={b.label}>
              <strong>{b.label}</strong>
              {b.text}
            </span>
          ))}
        </div>
        <div className="eval-hero-figure">
          <div className="eval-hero-big">
            <strong>{E.hero.big.value}</strong>
            <span>{E.hero.big.label}</span>
            <small>{E.hero.big.compare}</small>
          </div>
        </div>
      </header>

      {/* 2. 세 줄 신호등 */}
      <div className="eval-signals">
        {E.signals.map((s) => (
          <span className={`bluf-signal ${s.tone}`} key={s.label}>
            <strong>{s.label}</strong>
            <small>{s.sub}</small>
          </span>
        ))}
      </div>

      {/* 2-1. 경기 남부·유사 규모 대학 비교 (2026-12-11) */}
      <section className="eval-story eval-detail-main" aria-labelledby="eval-peers-title">
        <span className="kicker">{E.peers.kicker}</span>
        <h2 id="eval-peers-title">{E.peers.title}</h2>
        <Prose className="eval-lead" text={E.peers.lead} />
        <Fold title="2016~2026학년도 경쟁률 추이와 경기·전국 평균">
          <RegionalTrend />
        </Fold>
        <div className="sim-table-wrap">
          <table className="sim-table">
            <thead>
              <tr>
                {E.peers.columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {E.peers.rows.map((r) => (
                <tr className={r.hanshin ? "row-best" : undefined} key={r.cells[0]}>
                  {r.cells.map((cell, ci) => (
                    <td className={ci === 0 ? "row-label" : undefined} key={ci}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Fold title={`${E.peers.findingsTitle} · 주의 사항`}>
          <p>입지와 모집 규모만으로는 한신의 낮은 경쟁률을 설명하기 어렵습니다. 대학별 학령인구 변화와 재정 여건은 비교하지 못했습니다.</p>
        <ol className="eval-logic-steps">
          {E.peers.findings.map((f, fi) => (
            <li className="eval-logic-step" key={fi}>
              <span className="eval-step-num">{fi + 1}</span>
              <div>
                <h3>{f.label}</h3>
                <Prose text={f.text} />
              </div>
            </li>
          ))}
        </ol>
        <ul className="aptitude-notes">
          {E.peers.cautions.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        </Fold>
      </section>

      {/* 3. 핵심 분석 — SDID (메인·펼침) */}
      <section className="eval-story eval-detail-main">
        <span className="kicker">
          <FlaskConical aria-hidden="true" size={15} />
          핵심 분석 · 비슷한 대학과 비교(SDID)
        </span>
        <h2>한신대와 합성 비교군의 경쟁률 변화(합성 이중차분)</h2>
        <Prose className="eval-lead" text={detail.lead} />

        <figure className="analysis-figure">
          <div className="analysis-figure-heading">
            <span className="kicker">분석 그래프</span>
            <h3>한신대와 합성 비교군의 경쟁률 변화(합성 이중차분)</h3>
          </div>
          <div className="analysis-figure-scroll">
            <Image
              src="/images/evaluation-competition-analysis.svg"
              alt="한신대와 합성 비교군(SDID)의 2016~2026 경쟁률 추이, 사양별 효과 추정치와 신뢰구간, 가짜 도입 연도별 추정값을 보여주는 그래프"
              width={1600}
              height={1040}
              priority
              unoptimized
            />
          </div>
          <figcaption>{detailCaption}</figcaption>
        </figure>

        <div className="metric-row">
          {detail.metrics.map((m) => (
            <article className="metric-card" key={m.label}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
              <small>{m.note}</small>
            </article>
          ))}
        </div>

        <Fold title="연도별 경쟁률과 도입 연도를 달리 가정한 결과">
          <SyntheticComparison />
        </Fold>
        <Fold title="해석 카드와 근거">
        <div className="content-grid">
          {detail.cards.map((card, ci) => {
            const evidence = detailEvidence[ci] ?? [];
            return (
              <article className="info-card" key={card.title}>
                <span className="info-icon">
                  <card.icon aria-hidden="true" size={22} />
                </span>
                <h3>{card.title}</h3>
                <Prose text={card.body} />
                {evidence.length > 0 ? (
                  <details className="card-evidence">
                    <summary>근거 보기</summary>
                    <div className="card-evidence-list">
                      {evidence.map((item, ei) => (
                        <div className={`card-evidence-item ${item.tone}`} key={ei}>
                          <span className="card-evidence-grade">{item.grade}</span>
                          <Prose text={item.detail} />
                          <small>
                            출처: {item.source}
                            {item.url ? (
                              <>
                                {" · "}
                                <a href={item.url} target="_blank" rel="noopener noreferrer">
                                  원문 링크
                                </a>
                              </>
                            ) : null}
                          </small>
                        </div>
                      ))}
                    </div>
                  </details>
                ) : null}
              </article>
            );
          })}
        </div>
        </Fold>
      </section>

      <Fold title="적성고사를 함께 폐지한 경기 남부 6개 대학의 지원자 변화">
        <AptitudeComparison />
      </Fold>

      {/* 4. 한신·평택 쉬운 비교 (접기) — 아래 3단 논리의 그림 근거 */}
      <details className="fold-block eval-story-fold">
        <summary className="fold-summary">
          <span className="kicker">{E.story.kicker}</span>
          <h3>한신대·평택대 경쟁률 비교</h3>
        </summary>
        <Prose className="eval-lead" text={E.story.lead} />
        <figure className="eval-figure">
          <div className="eval-figure-scroll">
            <Image src={E.story.image} alt={E.story.imageAlt} width={1180} height={720} unoptimized />
          </div>
        </figure>
        <div className="eval-bars">
          <p className="eval-bars-title">{E.story.barsTitle}</p>
          {E.story.bars.map((bar) => (
            <div className={`eval-bar-row ${bar.tone}`} key={bar.label}>
              <span className="eval-bar-label">{bar.label}</span>
              <span className="eval-bar-track">
                <span className="eval-bar-fill" style={{ width: `${bar.pct}%` }}>
                  <b>{bar.pct}%</b>
                </span>
              </span>
              <span className="eval-bar-caption">{bar.caption}</span>
            </div>
          ))}
        </div>
        <Prose className="eval-figure-note" text={E.story.note} />

        {/* 3단 논리 — 펼치기 안(한신·평택 비교를 단계로 정리) */}
        <div className="eval-logic eval-logic-nested">
          <span className="kicker">{E.logic.kicker}</span>
          <h2>{E.logic.title}</h2>
          <ol className="eval-logic-steps">
            {E.logic.steps.map((step) => (
              <li className="eval-logic-step" key={step.n}>
                <span className="eval-step-num">{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <Prose text={step.body} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </details>

      {/* 6. 함께 봐야 할 사실 (접기) */}
      <details className="fold-block eval-fold">
        <summary className="fold-summary">
          <span className="kicker">{E.supporting.kicker}</span>
          <h3>{E.supporting.title}</h3>
        </summary>
        <div className="eval-support-grid">
          {E.supporting.cards.map((card) => (
            <article className="eval-support-card" key={card.title}>
              <h4>{card.title}</h4>
              <Prose text={card.body} />
            </article>
          ))}
        </div>
      </details>

      {/* 8. 근거자료 폴더 (접기) */}
      <details className="fold-block eval-evidence">
        <summary className="fold-summary">
          <span className="kicker">
            <FileSearch aria-hidden="true" size={15} />
            {E.evidence.kicker}
          </span>
          <h3>{E.evidence.title}</h3>
        </summary>
        <p className="gap-lead">{E.evidence.intro}</p>
        <div className="eval-evidence-tiers">
          {E.evidence.tiers.map((tier) => (
            <div className="eval-evidence-tier" key={tier.grade}>
              <span className="eval-evidence-grade">{tier.grade}</span>
              <ul>
                {tier.items.map((item) => (
                  <li key={item.name}>
                    {"href" in item && item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.name}
                      </a>
                    ) : (
                      <span className="eval-evidence-name">{item.name}</span>
                    )}
                    <small>{item.desc}</small>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="eval-evidence-safety">
          <TriangleAlert aria-hidden="true" size={14} />
          {E.evidence.safety}
        </p>
      </details>
    </section>
  );
}
