import { Prose } from "@/components/Prose";
import { Fold } from "@/components/Fold";
import { summaryText as S } from "@/lib/summaryData";
import { RegionalTrend, SyntheticComparison, AptitudeComparison } from "@/components/EvaluationCharts";
import { RecruitModeChart, RecruitModeTable } from "@/components/RecruitModeChart";
import { CompositionChart, CompositionMethodTable, CompositionTable, FieldRatioTable } from "@/components/CompositionChart";
import { fieldRatioPoints, majorUnitPoints } from "@/lib/compositionData";
import { MajorUnitTable, majorUnitNote } from "@/components/MajorUnitTable";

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
          <li>섞어서 전체 경쟁률을 높인다는 목적을 달성했다는 근거는 없습니다. 다만 두 묶음은 전형 방법·지원 자격이 다르고 복수지원이 허용되어, 계열 모집 때문에 경쟁률이 낮아졌다고 확정하지는 못했습니다.</li>
        </ul>
      </section>

      {/* 5부. 인문사회 전공의 경쟁력 */}
      <h2 className="summary-part-title" id="part-composition">
        <b>5</b>
        {S.parts[4].label}
      </h2>
      <p className="summary-part-lead">
        계열제는 인문사회 전공만으로는 지원자를 충분히 모으기 어렵다는 판단에서 시행됐습니다. 그래서 이 분석에서는 인문사회 전공의 경쟁력이 실제로 낮은지 검토했습니다. 먼저 계열 단위 전형을 빼고 전공 단위로 뽑는 전형만으로 한신의 인문사회·공학·자연과학 경쟁률을 비교했습니다. 이어서 한신의 계열별 경쟁률을 수도권 대학의 같은 계열과 비교하고, 학과 구성의 영향을 빼고도 한신 지원자가 기대보다 적은지 확인했습니다.
      </p>
      <section className="summary-sheet" aria-labelledby="summary-major-unit">
        <span className="kicker">표 5</span>
        <h3 id="summary-major-unit">전공 단위 전형과 계열 단위 전형의 계열별 수시 경쟁률 (2022~2027학년도)</h3>
        <p className="summary-caption">{majorUnitNote}</p>
        <MajorUnitTable />
        <ul className="summary-points">
          {majorUnitPoints.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
      <section className="summary-sheet" aria-labelledby="summary-field-ratio">
        <span className="kicker">표 6</span>
        <h3 id="summary-field-ratio">계열별 경쟁률: 한신대와 수도권 대학 (2022·2026학년도)</h3>
        <p className="summary-caption">
          경쟁률 = 정원내 지원자 ÷ 정원내 모집인원(대학알리미 학과별 신입생 충원 현황, 수시+정시). 계열은 대학알리미 표준분류를 따랐고, 자유전공은 표준분류의 광역계열입니다. 괄호 안은 한신의 모집인원입니다. 모집인원 32명인 예체능계열은 표에 넣지 않았습니다.
        </p>
        <FieldRatioTable />
        <ul className="summary-points">
          {fieldRatioPoints.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
      <section className="summary-sheet" aria-labelledby="summary-composition">
        <span className="kicker">그림 5</span>
        <h3 id="summary-composition">학과 구성을 감안한 기대 지원자 대비 2026학년도 실제 지원자 (적성고사 폐지 8개 대학, 경쟁률 변화율 방식)</h3>
        <div className="prose-outline summary-caption">
          <p className="po-head">통제 방법: 같은 학과 구성의 대학이 수도권 평균만큼 움직였다면 지원자가 몇 명일지 계산해 실제와 비교합니다.</p>
          <ul>
            <li className="po-sub">2022학년도 각 대학 지원자를 계열(대학알리미 표준분류)별로 나눕니다.</li>
            <li className="po-sub">수도권 대학 전체에서 같은 계열의 경쟁률이 2022→2026학년도에 변한 비율을 곱해 더하고, 대학의 모집인원 변화를 반영합니다.</li>
            <li className="po-sub">그 값이 2026학년도 기대 지원자이고, 막대는 (실제 ÷ 기대 − 1)입니다.</li>
          </ul>
        </div>
        <CompositionChart />
        <Fold title="표로 보기 (2022 지원자 · 기대 · 실제)">
          <CompositionTable />
        </Fold>
        <Fold title="두 계산 방식 비교 (기대 대비 실제)">
          <CompositionMethodTable />
        </Fold>
        <ul className="summary-points">
          <li>경쟁률 변화로 계산하면 한신의 2026학년도 기대 지원자는 10,179명이고 실제는 8,529명으로, 기대보다 16.2% 적습니다. 8개 대학 중 둘째로 낮고, 중앙값은 +11.6%입니다.</li>
          <li>다만 수도권 인문사회 경쟁률 상승에는 정원 감축(2022→2026학년도 모집 −15.4%, 지원자 +4.2%)의 몫이 큽니다. 지원자 수 변화로 다시 계산하면 한신은 기대(8,398명)보다 1.6% 많고 8개 대학 중 셋째로 낮습니다. 어느 방식에서도 한신은 하위권이지만, 계열 구성으로 설명되지 않는 부진의 크기는 방식에 따라 −16.2%에서 +1.6%까지 달라집니다.</li>
          <li>다만 계열 평균 변화를 쓰므로 같은 계열 안의 학과별 수요 차이는 반영하지 못했습니다. 이 계산으로는 남은 차이의 크기만 확인했고, 원인을 정하려면 학과 단위 지원 자료를 따로 확인해야 합니다.</li>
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
