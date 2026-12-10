import { SiteFooter } from "@/components/CommonSections";
import { SiteHeader } from "@/components/SiteHeader";
import { SummaryDetail } from "@/components/SummaryDetail";

export const metadata = {
  title: "종합 | 한신대 학사구조개편",
  description: "적성고사 폐지 11개 대학의 지원자 수 변화와 모집 단위 변경 시점을 그림 두 장으로 요약합니다."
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
