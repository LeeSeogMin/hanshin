import { SiteFooter } from "@/components/CommonSections";
import { RequestsDetail } from "@/components/RequestsDetail";
import { SiteHeader } from "@/components/SiteHeader";

export default function RequestsPage() {
  return (
    <main>
      <SiteHeader requestsActive />
      <RequestsDetail />
      <SiteFooter />
    </main>
  );
}
