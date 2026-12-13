import { TriangleAlert } from "lucide-react";
import { valuesPage as V } from "@/lib/content";

type Block = { head: string; subs: string[]; notes: string[] };

function Outline({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b) => (
        <div className="prose-outline eval-lead values-outline" key={b.head}>
          <p className="po-head">{b.head}</p>
          <ul>
            {b.subs.map((t) => (
              <li className="po-sub" key={t}>{t}</li>
            ))}
            {b.notes.map((t) => (
              <li className="po-note" key={t}>{t}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

function SimpleTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="sim-table-wrap">
      <table className="sim-table values-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <td className="row-label">{r[0]}</td>
              {r.slice(1).map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ValuesDetail() {
  return (
    <section className="detail-section eval-page" aria-labelledby="values-title">
      <header className="eval-hero">
        <span className="kicker">{V.eyebrow}</span>
        <h1 id="values-title" className="eval-hero-h1">
          {V.hero.headline}
        </h1>
        <p className="eval-hero-sub">{V.hero.headlineSub}</p>
        <div className="eval-hero-badges">
          {V.hero.badges.map((b) => (
            <span className={`eval-badge ${b.tone}`} key={b.label}>
              <strong>{b.label}</strong>
              {b.text}
            </span>
          ))}
        </div>
      </header>

      {V.sections.map((s) => (
        <section className="eval-story" aria-labelledby={`values-${s.id}`} key={s.id}>
          <span className="kicker">{s.kicker}</span>
          <h2 id={`values-${s.id}`}>{s.title}</h2>
          <Outline blocks={s.blocks} />
          {"table" in s && s.table ? <SimpleTable columns={s.table.columns} rows={s.table.rows} /> : null}
          {"after" in s && s.after ? <Outline blocks={s.after} /> : null}
          {"links" in s && s.links ? (
            <p className="reform-note">
              출처:{" "}
              {s.links.map((l, i) => (
                <span key={l.href}>
                  {i > 0 ? " · " : null}
                  <a href={l.href} target="_blank" rel="noopener noreferrer">{l.name}</a>
                </span>
              ))}
            </p>
          ) : null}
        </section>
      ))}

      <section className="eval-decisive">
        <span className="kicker">정리</span>
        <ul className="summary-points">
          {V.conclusion.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <p className="eval-lead values-note">
        융합 교육과정의 설계 조건과 「AI 시대 한신대학교의 학제개편 방향에 대한 의견」 검토는 <a href="/future">AI 시대 미래전략</a>, 전공 신설의 조건은{" "}
        <a href="/majors">전공신설</a>, 수요가 낮은 전공의 최소 정원을 보장하는 설계안은{" "}
        <a href="/improvement/balance">전공운영 재설계 › 쏠림을 막는 설계</a> 메뉴에 있습니다.
      </p>

      <details className="fold-block">
        <summary className="fold-summary">
          <span className="kicker gap-kicker">
            <TriangleAlert aria-hidden="true" size={15} />
            한계
          </span>
          <h3>판단의 한계</h3>
        </summary>
        <ul className="aptitude-notes">
          {V.limits.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}
