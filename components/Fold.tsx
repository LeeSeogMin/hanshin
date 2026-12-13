import type { ReactNode } from "react";

// 긴 보조 설명(세부 근거·주의 사항·상세 표·출처)을 접어 두는 블록. 기본은 닫힘.
export function Fold({ title, kicker, children }: { title: string; kicker?: string; children: ReactNode }) {
  return (
    <details className="fold-block fold-inline">
      <summary className="fold-summary">
        {kicker ? <span className="kicker">{kicker}</span> : null}
        <h3>{title}</h3>
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}
