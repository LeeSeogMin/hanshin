import { SiteFooter } from "@/components/CommonSections";
import { SiteHeader } from "@/components/SiteHeader";
import { SummaryDetail } from "@/components/SummaryDetail";

export const metadata = {
  title: "종합 | 한신대 학사구조개편",
  description: "한신 경쟁률을 주변 대학, 가상의 비교 대학(SDID), 적성고사 폐지 11개 대학과 비교해 그림 네 장으로 요약합니다."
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
