import { DiscussionSection, ProcessSection, SiteFooter } from "@/components/CommonSections";
import { EvaluationSubnav } from "@/components/EvaluationSubnav";
import { RecruitModeDetail } from "@/components/RecruitModeDetail";
import { SiteHeader } from "@/components/SiteHeader";

export default function EvaluationRecruitModePage() {
  return (
    <main>
      <SiteHeader activeKey="evaluation" />
      <EvaluationSubnav activeKey="recruit" />
      <RecruitModeDetail />
      <ProcessSection />
      <DiscussionSection />
      <SiteFooter />
    </main>
  );
}
