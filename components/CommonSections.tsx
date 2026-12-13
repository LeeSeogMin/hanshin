import { Prose } from "@/components/Prose";
import { MessageSquareText } from "lucide-react";
import { processSteps } from "@/lib/content";

export function ProcessSection() {
  return (
    <section className="process-section">
      <div className="section-heading">
        <span className="kicker">진행 구조</span>
        <h2>자료 공개·의견 수렴·대안 비교</h2>
      </div>
      <div className="process-grid">
        {processSteps.map((step, index) => (
          <article className="process-card" key={step.title}>
            <span className="step-number">{index + 1}</span>
            <step.icon aria-hidden="true" size={24} />
            <h3>{step.title}</h3>
            <Prose text={step.body} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function DiscussionSection() {
  return (
    <section className="discussion-section" id="participation">
      <div>
        <span className="kicker">의견수렴</span>
        <h2>쟁점별 의견 수렴</h2>
        <p>로그인 없이 작성하고 공개 목록에서 바로 확인할 수 있습니다.</p>
      </div>
      <a className="primary-link" href="/board">
        <MessageSquareText aria-hidden="true" size={18} />
        자유게시판 열기
      </a>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <p>출처: 한신대 학사구조개편 종합 잠정평가보고서(2026년 12월)과 하위 분석(대학알리미 2016~2026 공시, 적성고사 폐지 11개 대학 비교, 경기 남부 비교 대학, 입학처 입시결과).</p>
      <p>「판독치」「확인 필요」「추정」 표시가 붙은 수치와 명제는 원자료 확인 전 값입니다.</p>
    </footer>
  );
}
