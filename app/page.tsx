import { DiscussionSection, ProcessSection, SiteFooter } from "@/components/CommonSections";
import { IssueMenuGrid } from "@/components/IssueMenuGrid";
import { MainHero } from "@/components/MainHero";
import { SiteHeader } from "@/components/SiteHeader";

const homeSummary = [
  {
    label: "목적",
    title: "판단 기준",
    body:
      "학사구조개편을 찬반 구도로 단순화하지 않고, 확인된 근거·잠정 해석·미확보 데이터를 분리해 공개합니다."
  },
  {
    label: "범위",
    title: "검토 범위",
    body:
      "계열제 평가에서는 효과·적성고사 폐지 대학·과거 사례를 검토합니다. 수요조사에서는 학생과 수험생의 선호를 확인하고, 전공운영 재설계와 전공신설에서는 실행 방안을 비교합니다. AI 시대 미래전략에서는 이 분석을 종합합니다."
  }
];

const decisionFlow = [
  {
    step: "1",
    title: "먼저 진단 — 계열제 평가",
    body: "계열제 평가는 효과평가, 적성고사 폐지 11개 대학 비교, 과거사례로 나눕니다. 2026학년도 기준 한신의 회복은 11개 대학 중 가장 늦습니다. 지금까지 검토한 원인 후보 가운데 계열제가 가장 유력합니다. 다만 같은 해에 전형과 학과 통합이 함께 바뀌어 확정하지는 못했습니다."
  },
  {
    step: "2",
    title: "제도 설계 — 전공운영 재설계",
    body: "전공 쏠림은 이미 실재합니다. 시뮬레이션에서는 전공 선택 상한을 정원의 200%로 단순 확대하면 취약 전공이 비고, 미달 전공 우선 안내와 학과 보호 장치를 더하면 공동화가 감소했습니다(가정에 기반한 모의 계산). 상한 수치보다 설계가 쟁점입니다."
  },
  {
    step: "3",
    title: "대안 비교 — 전공신설",
    body: "2025학년도 정원내 신입생 충원율은 100.0%입니다(대학알리미). 신설을 확정하기 전에 신설이 경쟁률을 회복시킨다는 근거와 정부사업 필수 요건 여부를 먼저 확인해야 합니다. ‘곧 미달’ 전망은 검증할 예측이며, 수요·교육역량·정체성·차별화 부담의 네 기준으로 후보를 비교해야 합니다."
  },
  {
    step: "4",
    title: "종합 전략 — AI 시대 미래전략",
    body: "AI 시대의 교육 방향을 제시합니다. 인문사회대와 AI·SW대의 교육과정을 결합해 ‘AI 활용역량 × 전공역량’을 기릅니다."
  }
];

export default function Home() {
  return (
    <main>
      <SiteHeader activeKey="home" />
      <MainHero />
      <IssueMenuGrid />

      <section className="source-correction-notice" aria-labelledby="source-correction-title">
        <div>
          <span className="kicker">자료 정정 안내</span>
          <h2 id="source-correction-title">자료 오류·보완 의견 접수</h2>
          <p>
            이 자료는 현재 확보한 문서·공시·분석 결과를 바탕으로 작성되었습니다. 일부 값은 PDF 차트
            판독치이거나 추가 확인이 필요한 자료일 수 있습니다. 수치, 출처, 해석에 오류가 있거나
            보완할 원자료가 있다면 의견수렴에 남겨 주십시오. 확인 후 반영하겠습니다.
          </p>
        </div>
        <a className="secondary-link" href="/board">
          의견 남기기
        </a>
      </section>

      <section className="home-summary-section" aria-labelledby="home-overview-title">
        <div className="home-summary-grid">
          {homeSummary.map((item) => (
            <article className="home-summary-card" key={item.title}>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>

        <div className="home-flow-panel">
          <div>
            <span className="kicker">판단 흐름</span>
            <h2 id="home-overview-title">검토 절차와 상위 메뉴</h2>
            <p>
            계열제의 효과와 비교 대학·과거 사례를 검토한 뒤 수요조사로 학생 선호를 확인합니다. 이후 제도 보완과 전공신설을 비교하고 AI 시대의 교육 방향을 제시합니다.
              자유게시판에는 각 쟁점의 근거와 반론을 남길 수 있습니다.
            </p>
          </div>
          <div className="home-flow-list">
            {decisionFlow.map((item) => (
              <article className="home-flow-item" key={item.step}>
                <span>{item.step}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <DiscussionSection />
      <SiteFooter />
    </main>
  );
}
