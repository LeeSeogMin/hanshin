import { SiteFooter } from "@/components/CommonSections";
import { SiteHeader } from "@/components/SiteHeader";
import { SummaryDetail } from "@/components/SummaryDetail";

export const metadata = {
  title: "계열제 요약 | 한신대 학사구조개편",
  description: "한신 경쟁률을 경기 남부 비교 대학, 가상의 비교 대학(SDID), 적성고사를 함께 폐지한 경기 남부 대학과 비교해 그림 세 장으로 요약합니다."
};

export default function SummaryPage() {
  return (
    <main>
      <SiteHeader activeKey="summary" />
      <SummaryDetail />
      <SiteFooter />
    </main>
  );
}
