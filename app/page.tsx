import { DiscussionSection, ProcessSection, SiteFooter } from "@/components/CommonSections";
import { IssueMenuGrid } from "@/components/IssueMenuGrid";
import { MainHero } from "@/components/MainHero";
import { SiteHeader } from "@/components/SiteHeader";

const homeSummary = [
  {
    label: "목적",
    title: "결론보다 판단 기준을 먼저 세웁니다.",
    body:
      "학사구조개편을 찬반 구도로 단순화하지 않고, 확정 근거·잠정 해석·미확보 데이터를 분리해 공개합니다."
  },
  {
    label: "범위",
    title: "평가·보완·신설에 AI 시대 전략까지 한 묶음으로 봅니다.",
    body:
      "계열제 평가는 효과평가·적성고사 폐지 대학 비교·과거사례를 포함한 진단이고, 수요조사는 학생과 수험생이 무엇을 원하는지 확인하는 단계이며, 전공운영 재설계는 실행 설계, 전공신설은 포트폴리오 선택지이며, AI 시대 미래전략은 이들을 관통하는 큰 방향입니다. 상위 메뉴는 줄이되 같은 기준으로 봅니다."
  }
];

const decisionFlow = [
  {
    step: "1",
    title: "먼저 진단 — 계열제 평가",
    body: "계열제 평가는 효과평가, 적성고사 폐지 11개 대학 비교, 과거사례로 나눕니다. 2026학년도 기준 한신의 회복은 11개 대학 중 가장 늦고, 계열제는 1순위 원인 후보이나 원인인지와 영향의 크기는 판정하지 못했습니다."
  },
  {
    step: "2",
    title: "그 다음 설계 — 전공운영 재설계",
    body: "전공 쏠림은 이미 실재합니다. 시뮬레이션에서는 200% 단순 확대가 취약 전공을 비우고, 넛지와 학과 보호 장치를 더하면 공동화가 줄었습니다(가정에 기반한 모의 계산). 상한 수치보다 설계가 쟁점입니다."
  },
  {
    step: "3",
    title: "그 다음 비교 — 전공신설",
    body: "신입생 충원율은 2025학년도 100.0%, 2026학년도 99.9%입니다(대학알리미). 신설이 경쟁률을 회복시킨다는 근거와 정부사업 필수 요건 여부는 아직 확인되지 않았습니다. ‘곧 미달’ 전망은 검증할 예측이며, 정체성을 포함한 6기준으로 후보를 비교해야 합니다."
  },
  {
    step: "4",
    title: "그리고 큰 방향 — AI 시대 미래전략",
    body: "개별 쟁점을 넘어, AI 시대에 한신이 어디로 갈지의 큰 그림입니다. AI·SW 일변도도 전공신설도 아닌, 인문사회대와 AI·SW대의 깊은 융합으로 ‘AI 활용역량 × 전공역량’을 기릅니다."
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
          <h2 id="source-correction-title">분석에 사용된 자료의 오류나 보완 자료를 알려주십시오.</h2>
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
            <h2 id="home-overview-title">홈은 다섯 상위 메뉴의 지도입니다.</h2>
            <p>
              이 프로젝트는 계열제 평가 안에서 효과·적성고사 폐지 대학 비교·과거사례를 먼저 진단하고, 수요조사로 학생 수요를 확인하며, 제도 보완과 전공신설을 비교한 뒤 AI 시대 미래전략으로 큰 방향을 잡습니다.
              자유게시판은 이 흐름에 대한 근거와 반론을 남기는 공간입니다.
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
