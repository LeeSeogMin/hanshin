// 긴 설명 문단을 □(핵심 문장) · ○(세부) · –(단서) 개요로 나눠 보여 준다.
// 짧은 문단(170자 미만이거나 문장 3개 미만)은 그대로 <p>로 둔다. 문장 내용은 바꾸지 않는다.
const NOTE = /^(다만|단,|단 |그러나|하지만|※|출처|이 수치|이 표|이 그림|이 관찰|이 차이|이 판정)/;
const OPEN = "(「‘“[『";
const CLOSE = ")」’”]』";

function splitSentences(t: string) {
  const out: string[] = [];
  let depth = 0;
  let cur = "";
  for (let i = 0; i < t.length; i += 1) {
    const c = t[i];
    cur += c;
    if (OPEN.includes(c)) depth += 1;
    else if (CLOSE.includes(c)) depth = Math.max(0, depth - 1);
    else if (c === "." && depth === 0 && /[다요음함임됨]$/.test(cur.slice(0, -1)) && (i === t.length - 1 || t[i + 1] === " ")) {
      out.push(cur.trim());
      cur = "";
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

export function Prose({ text, className }: { text: string; className?: string }) {
  const sentences = splitSentences(text);
  if (text.length < 170 || sentences.length < 3) return <p className={className}>{text}</p>;
  const [head, ...rest] = sentences;
  return (
    <div className={className ? `prose-outline ${className}` : "prose-outline"}>
      <p className="po-head">{head}</p>
      <ul>
        {rest.map((s, i) => (
          <li key={i} className={NOTE.test(s) ? "po-note" : "po-sub"}>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
