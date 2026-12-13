import { RecruitModeChart, RecruitModeTable } from "@/components/RecruitModeChart";
import { recruitPooled } from "@/lib/gyeyeolTrendData";

export function RecruitModeDetail() {
  return (
    <section className="detail-section eval-page" aria-labelledby="recruit-mode-title">
      <header className="eval-hero">
        <span className="kicker">계열제 평가 · 모집 방식별 경쟁률</span>
        <h1 id="recruit-mode-title" className="eval-hero-h1">계열 단위 모집과 전공 단위 모집의 경쟁률</h1>
        <p className="eval-hero-sub">
          계열제의 목적은 인기 전공과 비인기 전공을 한 모집 단위에 섞어 전체 경쟁률을 높이는 것입니다. 한신은 2023학년도부터
          수시 일부 전형만 계열 단위로 뽑고 나머지 전형은 전공 단위로 뽑아 왔습니다. 두 묶음의 경쟁률을 2022~2027학년도에 걸쳐 비교했습니다.
        </p>
      </header>

      <section className="summary-sheet" aria-labelledby="recruit-mode-chart">
        <span className="kicker">그래프</span>
        <h3 id="recruit-mode-chart">수시 전형 묶음별 경쟁률 (2022~2027학년도)</h3>
        <p className="summary-caption">
          경쟁률 = 지원 건수 ÷ 모집인원(진학어플라이 최종 경쟁률). 정원외 3종(기회균형·농어촌·특성화고)은 뺐고, 전공 단위 쪽에 체육실기를 넣었습니다.
          2022학년도 계열 단위 값은 2023학년도에 계열 단위로 바뀐 4개 전형(학생부교과Ⅰ·Ⅱ, 사회배려자, 국가보훈)의 전환 전 값입니다.
        </p>
        <RecruitModeChart />
      </section>

      <section className="summary-sheet" aria-labelledby="recruit-mode-table">
        <span className="kicker">표</span>
        <h3 id="recruit-mode-table">경쟁률과 산출 근거</h3>
        <p className="summary-caption">괄호 안은 지원 건수 ÷ 모집인원입니다.</p>
        <RecruitModeTable />
        <ul className="summary-points">
          <li>같은 4개 전형을 계열 단위로 바꾼 2023학년도에 경쟁률이 7.70에서 4.85로 내려갔습니다. 같은 해 전공 단위 전형은 5.52에서 5.96으로 올랐습니다.</li>
          <li>2023~2027학년도 5년 동안 해마다 계열 단위 전형의 경쟁률이 전공 단위 전형보다 낮았습니다. 차이는 2025학년도에 −0.46까지 줄었다가 2027학년도에 −3.08로 커졌습니다.</li>
          <li>비인기 전공은 배정 단계에서도 채워지지 않았습니다. 2025학년도 입학생 전공 배정에서 27개 전공 중 13개가 입학정원에 못 미쳤고, 가장 적은 전공은 입학정원의 31%였습니다(그림 판독치).</li>
        </ul>
      </section>

      <section className="summary-sheet" aria-labelledby="recruit-mode-pooled">
        <span className="kicker">같은 해 안의 대조</span>
        <h3 id="recruit-mode-pooled">여러 전공을 묶은 계열 대 전공 하나뿐인 단위</h3>
        <p className="summary-caption">
          2026·2027학년도에는 경영·미디어·AI·SW·AI시스템반도체가 계열모집 전형에서도 전공 하나만 담고 있습니다. 이 네 단위와 여러 전공을 묶은
          다섯 계열에서 각각 계열모집 전형 경쟁률을 전공모집 전형 경쟁률로 나눴습니다. 묶은 쪽 값이 더 작으면, 전공을 섞은 모집 단위가 지원을 덜 받았다는 뜻입니다.
        </p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table rm-table">
            <thead><tr><th scope="col">학년도</th><th scope="col">여러 전공을 묶은 5개 계열</th><th scope="col">전공 하나뿐인 4개 단위</th></tr></thead>
            <tbody>
              {recruitPooled.map((r) => (
                <tr key={r.year}><th scope="row">{r.year}</th><td>{r.pooled}</td><td>{r.single}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="summary-caption">2026학년도에는 두 값이 비슷했고, 2027학년도에는 묶은 계열의 값이 0.44로 훨씬 작았습니다. 다만 두 해 자료이고 단위 수가 적어, 전공을 섞으면 지원이 줄어든다고 확정하지는 못했습니다.</p>
      </section>

      <section className="eval-decisive summary-verdict">
        <span className="kicker">검토 결과 (잠정)</span>
        <h2>섞어서 전체 경쟁률을 높인다는 목적을 달성했다는 근거는 없습니다</h2>
        <p>
          계열 단위 전형의 경쟁률은 전환 직후 떨어졌고 5년 내내 전공 단위 전형보다 낮았습니다. 같은 해 안의 대조에서는 2026학년도에 두 값이 비슷했고 2027학년도에 묶은 계열이 더 낮았으며,
          비인기 전공은 배정 단계에서 채워지지 않았습니다.
        </p>
        <p>
          다만 두 전형 묶음은 전형 방법과 지원 자격이 다르고, 한 수험생이 여러 전형에 지원할 수 있으며, 2024학년도에 신설한 논술이 전공 단위 쪽에 들어갔습니다.
          그래서 계열 모집 때문에 경쟁률이 낮아졌다고 확정하지는 못했습니다. 확정하려면 전형 간 중복지원 교차표가 필요합니다.
        </p>
        <p className="summary-links">
          <a href="/evaluation">계열제효과평가</a>
          <a href="/improvement/reform2027">2027 개편안</a>
        </p>
      </section>
    </section>
  );
}
