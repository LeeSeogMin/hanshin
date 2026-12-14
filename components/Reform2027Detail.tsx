import { Fold } from "@/components/Fold";
import { RecruitModeChart } from "@/components/RecruitModeChart";
import { StemQuotaChart } from "@/components/StemQuotaChart";
import { freeChoice2025 } from "@/lib/stemQuotaData";
import {
  proposalComparison, proposalOne, proposalTwo, proposalTwoAdmission,
  reviewDirection, reviewExternal, reviewProblems, reviewGaps, reviewQuotaDiff, reviewRisks, reviewStops, reviewTiming,
  type ReformRow
} from "@/lib/reform2027Data";

function ProposalTable({ rows, label }: { rows: ReformRow[]; label: string }) {
  return (
    <div className="sim-table-wrap">
      <table className="sim-table reform-table">
        <caption className="sr-only">{label}의 단과대학·모집단위·정원·전공</caption>
        <thead>
          <tr>
            <th scope="col">단과대학</th>
            <th scope="col">모집단위</th>
            <th scope="col">계열</th>
            <th scope="col">입학정원</th>
            <th scope="col">전공·트랙</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.college}-${row.unit}`}>
              <th scope="row">{row.college}</th>
              <td>{row.unit}</td>
              <td>{row.field}</td>
              <td>{row.quota}</td>
              <td>
                {row.majors.length ? (
                  <div className="reform-majors">
                    {row.majors.map((major) => (
                      <span className={row.integrated?.includes(major) ? "reform-major integrated" : "reform-major"} key={major}>
                        {major}
                      </span>
                    ))}
                  </div>
                ) : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Reform2027Detail() {
  return (
    <section className="detail-section eval-page reform-page" aria-labelledby="reform2027-title">
      <header className="eval-hero">
        <span className="kicker">전공운영 재설계 · 교육혁신포럼</span>
        <h1 id="reform2027-title" className="eval-hero-h1">2027 개편안: 검토용 1안·2안</h1>
        <p className="eval-hero-sub">
          2026년 12월 3일 교육혁신포럼에서 발표한 학제개편 초안입니다. 두 안 모두 기존 모집정원 1,139명을 배분하고 신설 가용 정원
          54명을 남겨 총 입학정원 1,193명을 제시합니다. 1안은 완전 계열제, 2안은 현행 모집 방식을 유지하면서 단과대학을 재편하는 안입니다.
        </p>
      </header>

      <section className="eval-story" aria-labelledby="reform-problems-title">
        <span className="kicker">잠정</span>
        <h2 id="reform-problems-title">1안·2안의 문제</h2>
        <p className="eval-lead">
          개편안 원문은 배포되지 않아, 발표 내용을 옮긴 자료로 검토했습니다. 근거는 아래 구성요소별 평가와 근거 ①~③에 있습니다.
        </p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table">
            <caption className="sr-only">2027 개편안 1안·2안의 문제</caption>
            <thead><tr><th scope="col">안</th><th scope="col">문제</th></tr></thead>
            <tbody>
              {reviewProblems.map((p) => (
                <tr key={p.plan}>
                  <th scope="row">{p.plan}</th>
                  <td><b>{p.title}</b><br />{p.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="eval-story" aria-labelledby="reform-review-direction-title">
        <span className="kicker">잠정</span>
        <h2 id="reform-review-direction-title">구성요소별 평가</h2>
        <p className="eval-lead">
          개편안을 여덟 구성요소로 나누어 계열제 평가 등 기존 분석과 대조했습니다. 근거가 없거나 부족한 구성요소가 넷, 기존 분석과 맞거나
          충돌하지 않는 구성요소가 둘, 현행과 같은 구성요소가 하나, 확인할 수 없는 구성요소가 하나입니다. 근거는 아래 그래프와 표에 있습니다.
        </p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-review-table">
            <thead><tr><th scope="col">구성요소</th><th scope="col">평가</th><th scope="col">근거</th></tr></thead>
            <tbody>
              {reviewDirection.map(([item, verdict, reason]) => (
                <tr key={item}><th scope="row">{item}</th><td>{verdict}</td><td>{reason}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="eval-story" aria-labelledby="reform-compare-title">
        <span className="kicker">개편안 내용</span>
        <h2 id="reform-compare-title">1안·2안 비교</h2>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-compare-table">
            <thead><tr><th scope="col">구분</th><th scope="col">1안: 완전 계열제</th><th scope="col">2안: 현행 모집 유지·단과대학 재편</th></tr></thead>
            <tbody>
              {proposalComparison.map(([item, first, second]) => (
                <tr key={item}><th scope="row">{item}</th><td>{first}</td><td>{second}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="eval-story" aria-labelledby="reform-one-title">
        <span className="kicker">개편 1안</span>
        <h2 id="reform-one-title">완전 계열제(스쿨 단위 모집)</h2>
        <Fold title="1안 단과대학·모집단위·전공 표">
          <ProposalTable rows={proposalOne} label="개편 1안" />
        </Fold>
        <p className="reform-note">강조한 항목은 발표 사진에 통합 트랙으로 표시된 전공입니다. 신학대학과 글로벌인문대학은 269명을 공동으로 씁니다. 발표 사진의 신설A·B·C는 이름과 인원이 정해지지 않아 표에 넣지 않았습니다.</p>
      </section>

      <section className="eval-story" aria-labelledby="reform-two-title">
        <span className="kicker">개편 2안</span>
        <h2 id="reform-two-title">현행 모집 방식 유지·단과대학 재편</h2>
        <Fold title="2안 단과대학·모집단위·전공 표">
          <ProposalTable rows={proposalTwo} label="개편 2안" />
        </Fold>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-admission-table">
            <caption className="sr-only">개편 2안 계열별 계열자유전공 및 전공예약제 모집정원</caption>
            <thead><tr><th scope="col">모집 계열</th><th scope="col">전공 수</th><th scope="col">계열자유전공</th><th scope="col">전공예약제</th><th scope="col">합계</th></tr></thead>
            <tbody>
              {proposalTwoAdmission.map((row) => (
                <tr key={row.unit}><th scope="row">{row.unit}</th><td>{row.majors}개</td><td>{row.open}명</td><td>{row.reserved}명</td><td>{row.total}명</td></tr>
              ))}
              <tr className="reform-total"><th scope="row">여섯 계열 소계</th><td>25개</td><td>492명</td><td>527명</td><td>1,019명</td></tr>
              <tr><th scope="row">광역 자유전공 · 신설 가용</th><td>—</td><td>120명</td><td>—</td><td>120명 + 54명</td></tr>
            </tbody>
          </table>
        </div>
        <p className="reform-note">각 정원의 앞 숫자는 계열자유전공, 뒤 숫자는 전공예약제로 해석했습니다. 전공별 최소 예약 정원은 14명입니다(예: 사회과학계열 전공예약 70명 = 네 전공 × 14명 + 추가 14명). 14명은 모집정원 기준이며 실제 배정 인원을 보장하지 않습니다.</p>
      </section>

      <section className="eval-story" aria-labelledby="reform-gyeyeol-title">
        <span className="kicker">근거 ① · 1안 검토</span>
        <h2 id="reform-gyeyeol-title">계열 모집은 목적을 달성했는가</h2>
        <p className="eval-lead">
          계열제의 목적은 인기·비인기 전공을 한 모집 단위에 섞어 전체 경쟁률을 높이는 것입니다. 2023학년도 이후 계열 단위 전형의 경쟁률은
          해마다 전공 단위 전형보다 낮았습니다. 비인기 전공도 배정 단계에서 채워지지 않았습니다(2025학년도 입학생 전공 배정에서 27개 전공 중 13개가 입학정원에 못 미침).
        </p>
        <RecruitModeChart />
        <p className="reform-note">
          수시, 진학어플라이 최종 경쟁률(지원 건수 ÷ 모집인원), 정원외 3종 제외. 다만 두 전형 묶음은 전형 방법·지원 자격이 달라 계열 모집 때문에 경쟁률이
          낮아졌다고 확정하지는 못했습니다. 표와 같은 해 안의 대조는 <a href="/evaluation/recruit-mode">계열제 평가 › 계열·전공 모집 경쟁률</a>에 있습니다.
        </p>
      </section>

      <section className="eval-story" aria-labelledby="reform-stem-title">
        <span className="kicker">근거 ② · AI 정원 검토</span>
        <h2 id="reform-stem-title">이공계·인문사회 입학정원의 변화와 개편안</h2>
        <p className="eval-lead">
          2018학년도 이후 이공계 정원은 298~330명에서 움직였고, 인문사회 정원은 827명에서 716명으로 111명 줄었습니다. 인문사회 정원이 줄어든
          2025학년도부터 자유전공학부(100명 → 120명)가 생겼습니다. 개편안의 AI·공학 305명은 2026학년도 이공계 325명보다 20명 적습니다.
        </p>
        <StemQuotaChart />
        <p className="reform-note">
          대학알리미 학과별 입학정원. 이공계 = 표준분류 공학·자연과학계열(2018·2019 재활학과는 인문사회로 분류). 2025학년도 자유전공 입학생 중
          확인되는 84명 가운데 이공계를 고른 학생은 28명(AI·SW계열 24명, 금융공학 4명), 인문사회를 고른 학생은 54명, 특수체육학을 고른 학생은 2명입니다(전공 배정 그림 판독치).
        </p>
        <Fold title="2025학년도 입학정원과 개편안의 분야별 대조표">
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-review-table">
            <thead><tr><th scope="col">분야</th><th scope="col">2025학년도 전공</th><th scope="col">2025학년도</th><th scope="col">개편안 (비율)</th><th scope="col">차이</th></tr></thead>
            <tbody>
              {reviewQuotaDiff.map(([field, majors, now, plan]) => (
                <tr key={field}>
                  <th scope="row">{field}</th><td>{majors}</td><td>{now}명</td><td>{plan}명 ({((plan / 1193) * 100).toFixed(1)}%)</td>
                  <td>{plan - now > 0 ? `+${plan - now}` : `−${now - plan}`}</td>
                </tr>
              ))}
              <tr className="reform-total"><th scope="row">합계</th><td>—</td><td>1,193명</td><td>1,193명 (100%)</td><td>0</td></tr>
            </tbody>
          </table>
        </div>
        <p className="reform-note">
          전공별 정원은 2025학년도 전공 배정 그림의 판독치입니다(2026학년도는 전공별 정원 미공시). 2026학년도와 비교하면 자유전공은 개편안과 같은
          120명입니다. 개편안 표에 이름이 없는 IT경영학·글로벌비즈니스학(2025학년도 합 53명)은 경영경제에, 금융공학·빅데이터융합학은 AI·공학에
          넣었으며 이 분류는 가정입니다.
        </p>
        </Fold>
      </section>

      <section className="eval-story" aria-labelledby="reform-review-timing-title">
        <span className="kicker">근거 ③ · 시기 검토</span>
        <h2 id="reform-review-timing-title">지금 전면 개편을 확정할 근거가 부족합니다</h2>
        <ul className="summary-points">
          {reviewTiming.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="eval-story" aria-labelledby="reform-review-ext-title">
        <span className="kicker">시행 조건</span>
        <h2 id="reform-review-ext-title">실패 경로와 중단 지표</h2>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-review-table">
            <thead><tr><th scope="col">개편안대로 시행할 때의 실패 경로</th><th scope="col">시행 전에 합의할 중단 지표(제안)</th></tr></thead>
            <tbody>
              {reviewRisks.map((risk, i) => (
                <tr key={risk}><td>{risk}</td><td>{reviewStops[i]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <Fold title="외부 사례">
        <ul className="summary-points">
          {reviewExternal.map((item) => (
            <li key={item.text}>
              {item.text}
              {item.href ? <> (<a href={item.href} target="_blank" rel="noreferrer">{item.name}</a>)</> : null}
            </li>
          ))}
        </ul>
        </Fold>
        <p className="reform-note">
          {reviewGaps} 개편안 원문이 공개되지 않아 교육혁신포럼 발표 내용을 바탕으로 정리했으며, 이 검토는 잠정입니다. 개편안 원문, 정부 사업
          공고문, 전공별 재학 지속 자료가 확보되면 다시 검토합니다.
        </p>
      </section>
    </section>
  );
}
