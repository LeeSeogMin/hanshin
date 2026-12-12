import { ChevronRight } from "lucide-react";

export function MainHero() {
  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-attribution">이 자료는 공공인재빅데이터융합학에서 관련 논의 공론화를 위해 제시하는 참고자료로서 오류가 있을 수 있습니다.</p>
          <h1>한신대 학사구조개편 근거 검토</h1>
          <p>
            2023학년도 계열제 도입 이후 입학 경쟁률이 어떻게 변했는지(계열제 평가), 학생과 수험생이
            어떤 교육과정을 선호하는지(수요조사), 전공운영 재설계·전공신설·AI 시대 미래전략 안에 어떤 근거가 있는지를
            구분해 검토합니다.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="/evaluation">
              쟁점 보기
              <ChevronRight aria-hidden="true" size={18} />
            </a>
            <a className="secondary-link" href="/board">
              의견수렴
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
