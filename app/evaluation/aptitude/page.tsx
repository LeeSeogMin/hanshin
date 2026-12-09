import { AptitudeDetail } from "@/components/AptitudeDetail";
import { DiscussionSection, ProcessSection, SiteFooter } from "@/components/CommonSections";
import { EvaluationSubnav } from "@/components/EvaluationSubnav";
import { SiteHeader } from "@/components/SiteHeader";

export default function EvaluationAptitudePage() {
  return (
    <main>
      <SiteHeader activeKey="evaluation" />
      <EvaluationSubnav activeKey="aptitude" />
      <AptitudeDetail />
      <ProcessSection />
      <DiscussionSection />
      <SiteFooter />
    </main>
  );
}
