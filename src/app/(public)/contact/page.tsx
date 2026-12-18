import { getServices } from "@/features/services/server";
import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "../_components/ContactForm";

export const revalidate = 60;
export const metadata = buildMetadata({ title: "Contact", path: "/contact" });

export default async function ContactPage() {
  const services = await getServices();
  return (
    <div className="agency-container agency-section">
      <h1 className="agency-heading mb-4">Start a project</h1>
      {/* DRAFT */}
      <p className="text-muted-foreground mb-10 max-w-md text-lg">
        Tell us a little about the brief. We&apos;ll follow up to set up a call.
      </p>
      <ContactForm services={services} />
    </div>
  );
}
