import { SiteFooter } from "@/components/CommonSections";
import { OverviewDetail } from "@/components/OverviewDetail";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = {
  title: "종합(요약) | 한신대 학사구조개편",
  description: "계열제 시행 뒤의 입시 결과, 본부 주장과 자료 대조, 2027 개편안에 따른 정원 변화, 향후 방향을 한 화면으로 요약합니다."
};

export default function OverviewPage() {
  return (
    <main>
      <SiteHeader activeKey="overview" />
      <OverviewDetail />
      <SiteFooter />
    </main>
  );
}
