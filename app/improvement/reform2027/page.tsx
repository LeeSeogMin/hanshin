import { DiscussionSection, ProcessSection, SiteFooter } from "@/components/CommonSections";
import { ImprovementSubnav } from "@/components/ImprovementSubnav";
import { Reform2027Detail } from "@/components/Reform2027Detail";
import { SiteHeader } from "@/components/SiteHeader";

export default function ImprovementReform2027Page() {
  return (
    <main>
      <SiteHeader activeKey="improvement" />
      <ImprovementSubnav activeKey="reform2027" />
      <Reform2027Detail />
      <ProcessSection />
      <DiscussionSection />
      <SiteFooter />
    </main>
  );
}
