import { DiscussionSection, ProcessSection, SiteFooter } from "@/components/CommonSections";
import { DemandSubnav } from "@/components/DemandSubnav";
import { SiteHeader } from "@/components/SiteHeader";
import { ValuesDetail } from "@/components/ValuesDetail";

export default function DemandValuesPage() {
  return (
    <main>
      <SiteHeader activeKey="demand" />
      <DemandSubnav activeKey="values" />
      <ValuesDetail />
      <ProcessSection />
      <DiscussionSection />
      <SiteFooter />
    </main>
  );
}
