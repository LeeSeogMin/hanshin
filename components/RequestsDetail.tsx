import { Prose } from "@/components/Prose";
import { requestsPage as Q } from "@/lib/content";

export function RequestsDetail() {
  return (
    <section className="detail-section eval-page" aria-labelledby="requests-title">
      <header className="eval-hero">
        <span className="kicker">{Q.eyebrow}</span>
        <h1 id="requests-title" className="eval-hero-h1">
          {Q.headline}
        </h1>
        {Q.lead ? <Prose className="eval-hero-sub" text={Q.lead} /> : null}
      </header>

      {Q.groups.map((g) => (
        <section className="eval-story" key={g.dept}>
          <span className="kicker">요청처</span>
          <h2>{g.dept}</h2>
          <div className="sim-table-wrap">
            <table className="sim-table aptitude-options requests-table">
              <thead>
                <tr>
                  <th>번호</th>
                  <th>자료</th>
                  <th>세부 내용</th>
                  <th>요청 이유</th>
                  <th>우선</th>
                </tr>
              </thead>
              <tbody>
                {g.items.map((it) => (
                  <tr key={it.id}>
                    <td className="row-label">{it.id}</td>
                    <td>
                      <strong>{it.name}</strong>
                    </td>
                    <td>{it.detail}</td>
                    <td>{it.why}</td>
                    <td>{it.priority}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <ul className="aptitude-notes">
        {Q.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </section>
  );
}
