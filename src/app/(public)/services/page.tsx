import Link from "next/link";
import { getServices } from "@/features/services/server";
import { buildMetadata } from "@/lib/seo";
import { ServiceChapters } from "../_components/ServiceChapters";

export const revalidate = 60;
export const metadata = buildMetadata({ title: "Services", path: "/services" });

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <div className="agency-container agency-section">
      <h1 className="agency-heading mb-8">Services</h1>
      <ServiceChapters services={services} />
      {!services.length && <p className="text-muted-foreground mb-8">No services available yet.</p>}
      <Link href="/contact" className="agency-action inline-flex">
        Start a Project
      </Link>
    </div>
  );
}
