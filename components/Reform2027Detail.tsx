import {
  proposalComparison, proposalOne, proposalQuota, proposalTwo, proposalTwoAdmission,
  reviewDirection, reviewExternal, reviewGaps, reviewQuotaDiff, reviewRisks, reviewStops, reviewTiming,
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
        <p className="eval-lead">신학대학과 글로벌인문대학은 글로벌인문스쿨의 269명을 공동으로 사용합니다. 강조한 항목은 발표 사진에 통합 트랙으로 표시된 전공입니다.</p>
        <ProposalTable rows={proposalOne} label="개편 1안" />
        <p className="reform-note">미래교양대학의 자유전공스쿨(120명)과 국제학부(정원 외)는 별개의 모집단위입니다. 발표 사진에서 문예창작학에는 별도의 굵은 테두리가 표시됐습니다. 발표 사진의 신설A·신설B·신설C는 이름과 배분 인원이 정해지지 않아 위 표에 넣지 않았습니다(신설 가용 정원 54명).</p>
      </section>

      <section className="eval-story" aria-labelledby="reform-two-title">
        <span className="kicker">개편 2안</span>
        <h2 id="reform-two-title">계열자유전공·전공예약제 병행</h2>
        <p className="eval-lead">신학대학과 인문대학은 글로벌인문계열자유전공의 269명을 공동으로 사용합니다. 경영경제·휴먼서비스·사회과학은 사회대학에 속하며, 세 모집단위 정원의 합은 383명입니다.</p>
        <ProposalTable rows={proposalTwo} label="개편 2안" />
        <p className="reform-note">각 정원에서 앞의 숫자는 계열자유전공, 뒤의 숫자는 전공예약제로 해석했습니다. ‘미융기교’와 ‘미영광홍’은 발표 사진의 약칭입니다. 자유전공의 ‘예체능계열’ 표기와 사회계열 뒤 별표(*)의 의미는 본부 자료로 확인해야 합니다. 국제학부는 정원 외로 표시됐습니다.</p>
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
        <p className="reform-note">여섯 계열에서 전공예약제 비율은 527÷1,019=51.7%입니다. 전체 입학정원에서는 계열자유전공 492명(41.2%), 전공예약제 527명(44.2%), 광역 자유전공 120명(10.1%), 신설 가용 정원 54명(4.5%)입니다. 전공별 평균은 계열 예약 정원을 발표 사진에 나열된 전공 수로 나눈 값이며, 개별 전공의 예약 정원을 뜻하지 않습니다.</p>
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

      <section className="eval-story" aria-labelledby="reform-review-timing-title">
        <span className="kicker">타당성 검토 ① · 잠정</span>
        <h2 id="reform-review-timing-title">시기: 지금 전면 개편을 확정할 근거가 부족합니다</h2>
        <p className="eval-lead">
          개편안 원문이 배포되지 않아 발표 사진만으로 검토했습니다. 2029학년도 반영 기한(2027년 4월 말) 안에
          정할 수 있는 대상은 전면 개편이 아니라 근거가 확인된 구성요소입니다.
        </p>
        <ul className="summary-points">
          {reviewTiming.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="eval-story" aria-labelledby="reform-review-direction-title">
        <span className="kicker">타당성 검토 ② · 잠정</span>
        <h2 id="reform-review-direction-title">방향: 구성요소별 판정</h2>
        <p className="eval-lead">
          개편안을 여섯 구성요소로 나누어 이 사이트의 기존 분석과 대조했습니다. 두 가지는 기존 분석과 맞고,
          한 가지는 판정할 수 없으며, 세 가지는 근거가 부족합니다.
        </p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-review-table">
            <thead><tr><th scope="col">구성요소</th><th scope="col">판정</th><th scope="col">근거</th></tr></thead>
            <tbody>
              {reviewDirection.map(([item, verdict, reason]) => (
                <tr key={item}><th scope="row">{item}</th><td>{verdict}</td><td>{reason}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="eval-story" aria-labelledby="reform-review-diff-title">
        <span className="kicker">타당성 검토 ③ · 잠정</span>
        <h2 id="reform-review-diff-title">현행 입학정원과 개편안 대조</h2>
        <p className="eval-lead">
          현행 28개 전공의 입학정원을 개편안의 분야별로 다시 합산했습니다. 이 합산대로면 신설 가용 정원 54명과
          자유전공 증원 20명은 인문 분야만이 아니라 경영경제와 AI 분야에서도 나옵니다.
        </p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-review-table">
            <thead><tr><th scope="col">분야</th><th scope="col">현행 전공</th><th scope="col">현행</th><th scope="col">개편안</th><th scope="col">차이</th></tr></thead>
            <tbody>
              {reviewQuotaDiff.map(([field, majors, now, plan]) => (
                <tr key={field}>
                  <th scope="row">{field}</th><td>{majors}</td><td>{now}명</td><td>{plan}명</td>
                  <td>{plan - now > 0 ? `+${plan - now}` : `−${now - plan}`}</td>
                </tr>
              ))}
              <tr className="reform-total"><th scope="row">합계</th><td>—</td><td>1,193명</td><td>1,193명</td><td>0</td></tr>
            </tbody>
          </table>
        </div>
        <p className="reform-note">
          현행 입학정원은 2026학년도 전공 배정 그림에서 읽은 값입니다. 개편안 표에 이름이 없는 IT경영학·글로벌비즈니스학은
          경영경제에, 금융공학·빅데이터융합학은 AI·공학에 넣었으며 이 분류는 가정입니다. IT경영학과 글로벌비즈니스학의
          현행 입학정원 합은 53명이고, 개편안이 두 전공을 어떻게 처리하는지는 본부 확인이 필요합니다.
        </p>
      </section>

      <section className="eval-story" aria-labelledby="reform-review-ext-title">
        <span className="kicker">타당성 검토 ④ · 잠정</span>
        <h2 id="reform-review-ext-title">외부 사례와 남은 질문</h2>
        <ul className="summary-points">
          {reviewExternal.map((item) => (
            <li key={item.text}>
              {item.text}
              {item.href ? <> (<a href={item.href} target="_blank" rel="noreferrer">{item.name}</a>)</> : null}
            </li>
          ))}
        </ul>
        <h3 className="reform-sub">개편안대로 시행할 때의 실패 경로 세 가지</h3>
        <ul className="summary-points">
          {reviewRisks.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h3 className="reform-sub">시행 전에 합의할 중단 지표(제안)</h3>
        <ul className="summary-points">
          {reviewStops.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h3 className="reform-sub">양쪽 주장에 남은 공백</h3>
        <ul className="summary-points">
          {reviewGaps.map(([who, gap]) => <li key={who}><strong>{who}</strong>: {gap}</li>)}
        </ul>
        <p className="reform-note">
          이 검토는 잠정입니다. 개편안 원문, 정부 사업 공고문, 전공별 재학 지속 자료가 확보되면 다시 판정합니다.
        </p>
      </section>

      <section className="eval-story reform-source" aria-labelledby="reform-source-title">
        <span className="kicker">자료 범위</span>
        <h2 id="reform-source-title">출처와 확인 사항</h2>
        <p>본부에서 관련 자료를 배포하지 않아 2026년 12월 3일 교육혁신포럼 발표 사진을 바탕으로 정리했습니다. 모집 방식과 세부 정원은 본부 자료로 추가 확인이 필요합니다.</p>
      </section>
    </section>
  );
}
