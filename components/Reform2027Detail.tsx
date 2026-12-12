import { proposalComparison, proposalOne, proposalQuota, proposalTwo, type ReformRow } from "@/lib/reform2027Data";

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
          1,139명을 배분하고 신설 가용 정원 54명을 남겨 총 입학정원 1,193명을 제시합니다.
        </p>
      </header>

      <section className="eval-story" aria-labelledby="reform-compare-title">
        <span className="kicker">안별 차이</span>
        <h2 id="reform-compare-title">1안·2안 비교</h2>
        <p className="eval-lead">
          1안은 단과대학별 스쿨과 일부 통합 트랙을 두고, 2안은 사회대학으로 세 분야를 통합한 뒤
          계열자유전공 단위로 모집합니다. 두 안의 기존 모집정원과 신설 가용 정원은 같습니다.
        </p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-compare-table">
            <thead><tr><th scope="col">구분</th><th scope="col">1안: 단과대 트랙제</th><th scope="col">2안: 계열자유전공</th></tr></thead>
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
        <h2 id="reform-two-title">계열자유전공</h2>
        <p className="eval-lead">신학대학과 인문대학은 글로벌인문계열자유전공의 269명을 공동으로 사용합니다. 경영경제·휴먼서비스·사회과학은 사회대학에 속하며, 세 모집단위 정원의 합은 383명입니다.</p>
        <ProposalTable rows={proposalTwo} label="개편 2안" />
        <p className="reform-note">‘미융기교’와 ‘미영광홍’은 복원 텍스트의 약칭입니다. 자유전공의 ‘예체능계열’ 표기와 사회계열 뒤 별표(*)의 의미는 원본 사진으로 확인해야 합니다. 국제학부는 정원 외로 표시됐습니다.</p>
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
        <p>출처: 사용자가 제공한 2026년 12월 3일 교육혁신포럼 발표사진 복원 텍스트. 원본 사진을 확인하지 못해 표기와 배치를 대조하지 못했습니다. 비교표와 분야별 비율은 복원 텍스트를 바탕으로 추가 작성된 내용입니다.</p>
        <p>복원 텍스트는 1안을 ‘20개 트랙’으로 설명하지만, 자유전공스쿨을 트랙 수에 포함하는지 확인되지 않았습니다. 따라서 트랙 개수는 이 페이지에서 확정하지 않습니다.</p>
      </section>
    </section>
  );
}
