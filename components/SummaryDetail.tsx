import { Prose } from "@/components/Prose";
import { Fold } from "@/components/Fold";
import { summaryText as S } from "@/lib/summaryData";
import { RegionalTrend, SyntheticComparison, AptitudeComparison } from "@/components/EvaluationCharts";
import { RecruitModeChart, RecruitModeTable } from "@/components/RecruitModeChart";

export function SummaryDetail() {
  return (
    <section className="detail-section eval-page summary-page" aria-labelledby="summary-title">
      <header className="summary-head">
        <span className="kicker">{S.eyebrow}</span>
        <h1 id="summary-title" className="eval-hero-h1">
          {S.title}
        </h1>
        <Prose className="eval-lead" text={S.lead} />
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
      <RegionalTrend />

      {/* 2부. 가상의 비교 대학과 비교 */}
      <h2 className="summary-part-title" id="part-sdid">
        <b>2</b>
        {S.parts[1].label}
      </h2>
      <SyntheticComparison />

      {/* 3부. 적성고사를 함께 폐지한 경기 남부 6개 대학과 비교 */}
      <h2 className="summary-part-title" id="part-aptitude">
        <b>3</b>
        {S.parts[2].label}
      </h2>
      <AptitudeComparison />

      {/* 4부. 한신 안에서 계열 단위 모집과 전공 단위 모집 비교 */}
      <h2 className="summary-part-title" id="part-recruit">
        <b>4</b>
        {S.parts[3].label}
      </h2>
      <p className="summary-part-lead">
        계열제의 목적은 인기 전공과 비인기 전공을 한 모집 단위에 섞어 전체 경쟁률을 높이는 것입니다. 한신은 2023학년도부터 수시 일부 전형만 계열 단위로 뽑았습니다.
      </p>
      <section className="summary-sheet" aria-labelledby="summary-recruit">
        <span className="kicker">그림 4</span>
        <h3 id="summary-recruit">계열 단위 전형과 전공 단위 전형의 수시 경쟁률 (2022~2027학년도)</h3>
        <p className="summary-caption">
          경쟁률 = 지원 건수 ÷ 모집인원(진학어플라이 최종 경쟁률, 정원외 3종 제외, 전공 단위 쪽에 체육실기 포함). 2022학년도 계열 단위 값은 2023학년도에 계열 단위로 바뀐 4개 전형의 전환 전 값입니다.
        </p>
        <RecruitModeChart />
        <Fold title="표로 보기 (지원 건수 ÷ 모집인원)">
          <RecruitModeTable />
        </Fold>
        <ul className="summary-points">
          <li>같은 4개 전형을 계열 단위로 바꾼 2023학년도에 경쟁률이 7.70에서 4.85로 내려갔고, 같은 해 전공 단위 전형은 5.52에서 5.96으로 올랐습니다.</li>
          <li>2023~2027학년도 5년 동안 해마다 계열 단위 전형의 경쟁률이 전공 단위 전형보다 낮았습니다(차이 −0.46 ~ −3.08).</li>
          <li>섞어서 전체 경쟁률을 높인다는 목적을 달성했다는 근거는 없습니다. 다만 두 묶음은 전형 방법·지원 자격이 다르고 복수지원이 허용되어, 계열 모집이 경쟁률을 낮췄다는 인과는 판정하지 않습니다.</li>
        </ul>
      </section>

      <section className="eval-decisive summary-verdict">
        <span className="kicker">{S.verdict.kicker}</span>
        <h2>{S.verdict.title}</h2>
        {S.verdict.paragraphs.map((p) => (
          <Prose key={p} text={p} />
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
