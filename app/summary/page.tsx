import { SiteFooter } from "@/components/CommonSections";
import { EvaluationSubnav } from "@/components/EvaluationSubnav";
import { SiteHeader } from "@/components/SiteHeader";
import { SummaryDetail } from "@/components/SummaryDetail";

export const metadata = {
  title: "계열제 요약 | 한신대 학사구조개편",
  description: "한신 경쟁률을 경기 남부 비교 대학, 가상의 비교 대학(SDID), 적성고사를 함께 폐지한 경기 남부 대학과 비교해 계열 단위·전공 단위 모집 경쟁률과 함께 그래프로 요약합니다."
};

export default function SummaryPage() {
  return (
    <main>
      <SiteHeader activeKey="evaluation" />
      <EvaluationSubnav activeKey="summary" />
      <SummaryDetail />
      <SiteFooter />
    </main>
  );
}
