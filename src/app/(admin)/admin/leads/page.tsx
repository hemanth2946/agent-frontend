import { buildMetadata } from "@/lib/seo";
import { LeadsInbox } from "@/features/leads/components/LeadsInbox";

export const metadata = buildMetadata({ title: "Leads — Admin" });

export default function AdminLeadsPage() {
  return (
    <div className="p-6">
      <LeadsInbox />
    </div>
  );
}
