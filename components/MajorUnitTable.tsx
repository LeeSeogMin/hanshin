import { majorUnitRatio as MU } from "@/lib/compositionData";

export function MajorUnitTable() {
  return (
    <div className="sim-table-wrap">
      <table className="sim-table reform-table rm-table">
        <caption className="sr-only">전공 단위 전형과 계열 단위 전형의 계열별 수시 경쟁률</caption>
        <thead>
          <tr>
            <th scope="col">계열</th>
            {MU.years.map((y) => (
              <th key={y} scope="col">{y === 2022 ? "2022 (계열제 전)" : y}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="ov-group-row"><th scope="rowgroup" colSpan={7}>전공 단위 전형 (참인재·논술)</th></tr>
          {MU.major.map((r) => (
            <tr key={`m-${r.name}`} className={r.name === "인문사회" ? "row-best" : undefined}>
              <th scope="row">{r.name}</th>
              {r.v.map((v, i) => (
                <td key={MU.years[i]}>{v}</td>
              ))}
            </tr>
          ))}
          <tr className="ov-group-row"><th scope="rowgroup" colSpan={7}>계열 단위 전형 (학생부교과 중심)</th></tr>
          {MU.gyeyeol.map((r) => (
            <tr key={`g-${r.name}`}>
              <th scope="row">{r.name}</th>
              {r.v.map((v, i) => (
                <td key={MU.years[i]}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const majorUnitNote =
  "경쟁률 = 지원 건수 ÷ 모집인원(진학어플라이 최종 경쟁률). 정원외 전형, 체육실기, 자유전공학부는 뺐습니다. 2026학년도 전공 단위 전형 모집인원은 인문사회 326명, 공학 134명, 자연과학 32명입니다. 2023·2024학년도 AI·SW는 전공 단위 전형에서도 계열 단위로 모집했습니다.";
