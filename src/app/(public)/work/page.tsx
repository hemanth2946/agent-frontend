import { getWorks } from "@/features/works/server";
import { buildMetadata } from "@/lib/seo";
import { WorkGrid } from "../_components/WorkGrid";

export const revalidate = 60;
export const metadata = buildMetadata({ title: "Work", path: "/work" });

export default async function WorkPage() {
  const works = await getWorks();
  return (
    <section className="agency-container agency-section">
      <h1 className="agency-heading mb-8">Work</h1>
      <WorkGrid works={works} filter />
    </section>
  );
}
