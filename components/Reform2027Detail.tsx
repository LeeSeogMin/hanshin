import {
  proposalComparison, proposalOne, proposalQuota, proposalTwo, proposalTwoAdmission,
  reviewDirection, reviewExternal, reviewGyeyeolPooled, reviewGyeyeolTrend, reviewGaps, reviewQuotaDiff, reviewRisks, reviewStops, reviewTiming,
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
          1안은 단과대학별 스쿨 단위로 모두 계열 모집하는 완전 계열제이고, 일부 전공을 통합 트랙으로 묶습니다. 2안은 모집
          방식은 현행처럼 계열자유전공과 전공예약제를 병행하고, 경영경제·휴먼서비스·사회과학을 사회대학으로 묶는 등 단과대학을 재편합니다. 두 안의 기존 모집정원과 신설 가용 정원은 같습니다.
        </p>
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
        <p className="eval-lead">신학대학과 글로벌인문대학은 글로벌인문스쿨의 269명을 공동으로 사용합니다. 강조한 항목은 발표 사진에 통합 트랙으로 표시된 전공입니다.</p>
        <ProposalTable rows={proposalOne} label="개편 1안" />
        <p className="reform-note">미래교양대학의 자유전공스쿨(120명)과 국제학부(정원 외)는 별개의 모집단위입니다. 발표 사진에서 문예창작학에는 별도의 굵은 테두리가 표시됐습니다. 발표 사진의 신설A·신설B·신설C는 이름과 배분 인원이 정해지지 않아 위 표에 넣지 않았습니다(신설 가용 정원 54명).</p>
      </section>

      <section className="eval-story" aria-labelledby="reform-two-title">
        <span className="kicker">개편 2안</span>
        <h2 id="reform-two-title">현행 모집 방식 유지·단과대학 재편</h2>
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

      <section className="eval-story" aria-labelledby="reform-gyeyeol-title">
        <span className="kicker">타당성 검토 · 기초 자료</span>
        <h2 id="reform-gyeyeol-title">계열 모집은 목적을 달성했는가</h2>
        <p className="eval-lead">
          계열제의 목적은 인기 전공과 비인기 전공을 한 모집 단위에 섞어 전체 경쟁률을 높이는 것입니다. 1안은 이 방식을
          전 정원으로 넓히므로, 2023학년도 이후 계열 단위로 뽑은 전형과 전공 단위로 뽑은 전형의 경쟁률을 비교했습니다.
        </p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-review-table">
            <caption className="sr-only">수시 전형 묶음별 경쟁률, 2022~2027학년도</caption>
            <thead><tr><th scope="col">학년도</th><th scope="col">계열 단위 전형</th><th scope="col">전공 단위 전형</th><th scope="col">자유전공학부</th><th scope="col">차이(계열 − 전공)</th></tr></thead>
            <tbody>
              {reviewGyeyeolTrend.map(([year, g, m, f, d]) => (
                <tr key={year}><th scope="row">{year}</th><td>{g}</td><td>{m}</td><td>{f}</td><td>{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="reform-note">
          경쟁률은 진학어플라이 최종 경쟁률의 지원 건수를 모집인원으로 나눈 값입니다(수시, 정원외 3종 제외, 전공 단위 쪽에 체육실기 포함). 2022학년도
          값은 2023학년도에 계열 단위로 바뀐 4개 전형(학생부교과Ⅰ·Ⅱ, 사회배려자, 국가보훈)의 전환 전 값입니다.
        </p>
        <ul className="summary-points">
          <li>같은 4개 전형을 계열 단위로 바꾼 2023학년도에 경쟁률이 7.70에서 4.85로 내려갔습니다. 같은 해 전공 단위 전형은 5.52에서 5.96으로 올랐습니다.</li>
          <li>2023~2027학년도 5년 동안 해마다 계열 단위 전형의 경쟁률이 전공 단위 전형보다 낮았습니다.</li>
          <li>비인기 전공도 배정 단계에서 채워지지 않았습니다. 2026학년도 전공 배정에서 신학은 입학정원 45명에 14명, 독일어문화학은 26명에 16명이 배정됐습니다(그림 판독치).</li>
        </ul>
        <h3 className="reform-sub">같은 해 안의 대조: 여러 전공을 묶은 계열 대 전공 하나뿐인 단위</h3>
        <p className="eval-lead">
          2026·2027학년도에는 경영·미디어·AI·SW·AI시스템반도체가 계열모집 전형에서도 전공 하나만 담고 있습니다. 이 네 단위와
          여러 전공을 묶은 다섯 계열에서 각각 계열모집 전형 경쟁률을 전공모집 전형 경쟁률로 나눴습니다. 묶음 쪽 값이 더 작으면,
          전공을 섞은 모집 단위가 지원을 덜 받았다는 뜻입니다.
        </p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-review-table">
            <thead><tr><th scope="col">학년도</th><th scope="col">여러 전공을 묶은 5개 계열</th><th scope="col">전공 하나뿐인 4개 단위</th></tr></thead>
            <tbody>
              {reviewGyeyeolPooled.map(([year, pooled, single]) => (
                <tr key={year}><th scope="row">{year}</th><td>{pooled}</td><td>{single}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="reform-note">
          2026학년도에는 두 묶음의 값이 비슷했고, 2027학년도에는 묶은 계열의 값이 0.44로 훨씬 작았습니다. 두 해 자료이고 단위 수가 적습니다.
        </p>
        <p className="eval-lead">
          <strong>판정(잠정): 섞어서 전체 경쟁률을 높인다는 목적을 달성했다는 근거는 없습니다.</strong> 다만 두 전형 묶음은
          전형 방법과 지원 자격이 다르고 복수지원이 허용되며, 2024학년도에 신설한 논술이 전공 단위 쪽에 들어갔습니다. 그래서
          계열 모집이 경쟁률을 낮췄다는 인과는 판정하지 않습니다. 판정을 가르려면 전형 간 중복지원 교차표가 필요합니다.
        </p>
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
          개편안을 여섯 구성요소로 나누어 이 사이트의 기존 분석과 대조했습니다. 두 가지는 기존 분석과 맞고, 한
          가지는 현행과 같으며, 한 가지는 판정할 수 없고, 세 가지는 근거가 없거나 부족합니다.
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
        <h2 id="reform-review-diff-title">2025학년도 입학정원과 개편안 대조</h2>
        <p className="eval-lead">
          전공별 입학정원을 확인할 수 있는 가장 최근 값은 2025학년도 28개 전공의 정원입니다. 이 정원을 개편안의 분야별로 다시
          합산하면, 신설 가용 정원 54명은 인문 분야만이 아니라 경영경제와 AI 분야에서도 나옵니다.
        </p>
        <div className="sim-table-wrap">
          <table className="sim-table reform-table reform-review-table">
            <thead><tr><th scope="col">분야</th><th scope="col">2025학년도 전공</th><th scope="col">2025학년도</th><th scope="col">개편안</th><th scope="col">차이</th></tr></thead>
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
          2025학년도 전공별 입학정원은 전공 배정 그림에서 읽은 값이고, 계열 합계는 대학알리미 2025학년도 공시와 같습니다.
          2026학년도에는 자유전공학부가 이미 120명이고 AI 관련 정원은 325명(AI·SW계열 215, AI시스템반도체학 32, 첨단융합계열 78)입니다.
          그래서 2026학년도와 비교하면 개편안의 자유전공은 현행과 같고, AI·공학은 20명 적습니다. 2026학년도는 전공별 정원이 공시되지
          않아 나머지 분야는 대조하지 못했습니다. 개편안 표에 이름이 없는 IT경영학·글로벌비즈니스학은 경영경제에, 금융공학·빅데이터융합학은
          AI·공학에 넣었으며 이 분류는 가정입니다. IT경영학과 글로벌비즈니스학의 2025학년도 입학정원 합은 53명이고, 개편안이 두 전공을 어떻게
          처리하는지는 본부 확인이 필요합니다.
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
        <p>{reviewGaps}</p>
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
