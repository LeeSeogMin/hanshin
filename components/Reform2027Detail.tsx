import { proposalComparison, proposalOne, proposalQuota, proposalTwo, proposalTwoAdmission, type ReformRow } from "@/lib/reform2027Data";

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
        <h1 id="reform2027-title" className="eval-hero-h1">2027개편안: 검토용 1안·2안</h1>
        <p className="eval-hero-sub">
          2026년 12월 3일 교육혁신포럼에서 발표한 학제개편 초안입니다. 두 안 모두 기존 모집정원
          1,139명을 배분하고 신설 가용 정원 54명을 미배분 정원으로 두고 총 입학정원 1,193명을 제시합니다.
        </p>
      </header>

      <section className="eval-story" aria-labelledby="reform-compare-title">
        <span className="kicker">안별 차이</span>
        <h2 id="reform-compare-title">1안·2안 비교</h2>
        <p className="eval-lead">
          1안은 단과대학별 스쿨과 일부 통합 트랙을 두고, 2안은 사회대학으로 세 분야를 통합한 뒤
          계열자유전공과 전공예약제를 병행합니다. 두 안의 기존 모집정원과 신설 가용 정원은 같습니다.
        </p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-compare-table">
            <thead><tr><th scope="col">구분</th><th scope="col">1안: 단과대 트랙제</th><th scope="col">2안: 혼합형 모집</th></tr></thead>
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
        <h2 id="reform-one-title">단과대 트랙제</h2>
        <p className="eval-lead">신학대학과 글로벌인문대학은 글로벌인문스쿨의 269명을 공동으로 사용합니다. 강조한 항목은 복원 텍스트에서 통합 트랙으로 표시한 전공 묶음입니다.</p>
        <ProposalTable rows={proposalOne} label="개편 1안" />
        <p className="reform-note">미래교양대학의 자유전공스쿨(120명)과 국제학부(정원 외)는 별개의 모집단위입니다. 문예창작학은 복원 텍스트에 별도 굵은 테두리로 표시됐습니다. 신설A·신설B·신설C는 이름과 배분 인원이 정해지지 않은 표시입니다.</p>
      </section>

      <section className="eval-story" aria-labelledby="reform-two-title">
        <span className="kicker">개편 2안</span>
        <h2 id="reform-two-title">계열자유전공·전공예약제 병행</h2>
        <p className="eval-lead">신학대학과 인문대학은 글로벌인문계열자유전공의 269명을 공동으로 사용합니다. 경영경제·휴먼서비스·사회과학은 사회대학에 속하며, 세 모집단위 정원의 합은 383명입니다.</p>
        <ProposalTable rows={proposalTwo} label="개편 2안" />
        <p className="reform-note">각 정원에서 앞의 숫자는 계열자유전공, 뒤의 숫자는 전공예약제로 해석했습니다. ‘미융기교’와 ‘미영광홍’은 복원 텍스트의 약칭입니다. 자유전공의 ‘예체능계열’ 표기와 사회계열 뒤 별표(*)의 의미는 원본 사진으로 확인해야 합니다. 국제학부는 정원 외로 표시됐습니다.</p>
      </section>

      <section className="eval-story" aria-labelledby="reform-two-admission-title">
        <span className="kicker">개편 2안 · 모집 방식</span>
        <h2 id="reform-two-admission-title">계열별 모집정원 구성</h2>
        <p className="eval-lead">여섯 계열은 계열자유전공 492명과 전공예약제 527명으로 나누어 1,019명을 모집합니다. 별도의 광역 자유전공 120명과 신설 가용 정원 54명을 합하면 전체 입학정원은 1,193명입니다.</p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-admission-table">
            <caption className="sr-only">개편 2안 계열별 계열자유전공 및 전공예약제 모집정원</caption>
            <thead><tr><th scope="col">모집 계열</th><th scope="col">전공 수</th><th scope="col">계열자유전공</th><th scope="col">전공예약제</th><th scope="col">합계</th><th scope="col">전공별 평균 예약 정원</th></tr></thead>
            <tbody>
              {proposalTwoAdmission.map((row) => (
                <tr key={row.unit}><th scope="row">{row.unit}</th><td>{row.majors}개</td><td>{row.open}명</td><td>{row.reserved}명</td><td>{row.total}명</td><td>{(row.reserved / row.majors).toFixed(1)}명</td></tr>
              ))}
              <tr className="reform-total"><th scope="row">여섯 계열 소계</th><td>25개</td><td>492명</td><td>527명</td><td>1,019명</td><td>21.1명</td></tr>
              <tr><th scope="row">광역 자유전공</th><td>—</td><td>120명</td><td>—</td><td>120명</td><td>—</td></tr>
              <tr><th scope="row">신설 가용 정원</th><td>—</td><td>배분 미정</td><td>배분 미정</td><td>54명</td><td>—</td></tr>
              <tr className="reform-total"><th scope="row">전체 입학정원</th><td>—</td><td>612명 배분</td><td>527명 배분</td><td>1,193명</td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <p className="reform-note">여섯 계열에서 전공예약제 비율은 527÷1,019=51.7%입니다. 전체 입학정원에서는 계열자유전공 492명(41.2%), 전공예약제 527명(44.2%), 광역 자유전공 120명(10.1%), 신설 가용 정원 54명(4.5%)입니다. 전공별 평균은 계열 예약 정원을 복원 텍스트의 전공 수로 나눈 값이며, 개별 전공의 예약 정원을 뜻하지 않습니다.</p>
      </section>

      <section className="eval-story" aria-labelledby="reform-two-social-title">
        <span className="kicker">개편 2안 · 사회과학계열</span>
        <h2 id="reform-two-social-title">사회과학계열 145명의 모집 구조</h2>
        <p className="eval-lead">사회과학계열은 계열자유전공 75명과 전공예약제 70명으로 구성됩니다. 전공예약제는 네 전공에 최소 14명씩 배정하고, 남은 14명을 기존 전공 규모에 따라 추가 배정하는 방식으로 해석했습니다.</p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-quota-table">
            <thead><tr><th scope="col">전공</th><th scope="col">최소 예약 정원</th></tr></thead>
            <tbody>
              {["미디어영상광고홍보", "국제관계", "공공인재빅데이터융합", "사회학"].map((major) => <tr key={major}><th scope="row">{major}</th><td>14명 이상 · 개별 정원 미확인</td></tr>)}
              <tr><th scope="row">네 전공 최소 정원</th><td>56명</td></tr>
              <tr><th scope="row">규모에 따른 추가 배정</th><td>14명 · 전공별 배분 미확인</td></tr>
              <tr className="reform-total"><th scope="row">전공예약제 합계</th><td>70명</td></tr>
            </tbody>
          </table>
        </div>
        <p className="reform-note">공공인재빅데이터융합은 1안에서 국제관계학과 통합 트랙으로 표시됐지만, 2안에서는 별도 전공으로 표시됐습니다. 최소 14명은 모집정원 기준이며 실제 등록 인원을 보장하지 않습니다. 미충원 정원 처리와 입학 후 전공 변경 기준도 확인해야 합니다.</p>
      </section>

      <section className="eval-story" aria-labelledby="reform-quota-title">
        <span className="kicker">두 안 공통</span>
        <h2 id="reform-quota-title">분야별 정원</h2>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-quota-table">
            <thead><tr><th scope="col">분야</th><th scope="col">인원</th><th scope="col">총정원 대비</th></tr></thead>
            <tbody>
              {proposalQuota.map(([field, quota, share]) => (
                <tr key={field}><th scope="row">{field}</th><td>{quota}</td><td>{share}</td></tr>
              ))}
              <tr className="reform-total"><th scope="row">합계</th><td>1,193명</td><td>100.0%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="reform-note">비율은 총 입학정원 1,193명을 분모로 계산한 뒤 소수 첫째 자리에서 반올림한 값입니다. 공동 정원 269명은 한 번만 합산했습니다.</p>
      </section>

      <section className="eval-story reform-source" aria-labelledby="reform-source-title">
        <span className="kicker">자료 범위</span>
        <h2 id="reform-source-title">출처와 확인 사항</h2>
        <p>출처: 사용자가 제공한 2026년 12월 3일 교육혁신포럼 발표사진 복원 텍스트와 모집 방식·전공별 최소 예약 정원에 관한 추가 설명. 원본 사진을 확인하지 못해 표기와 배치를 대조하지 못했습니다. 모집 방식별 표와 비율은 제공된 수치를 바탕으로 계산했습니다.</p>
        <p>복원 텍스트는 1안을 ‘20개 트랙’으로 설명하지만, 자유전공스쿨을 트랙 수에 포함하는지 확인되지 않았습니다. 따라서 트랙 개수는 제시하지 않습니다.</p>
      </section>
    </section>
  );
}
