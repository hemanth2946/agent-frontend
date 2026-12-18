import { agencyStory } from "@/content/home";
import { getTeam } from "@/features/team/server";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 60;
export const metadata = buildMetadata({ title: "About", path: "/about" });

export default async function AboutPage() {
  const team = await getTeam();
  return (
    <div className="agency-container agency-section">
      <h1 className="agency-heading">{agencyStory.title}</h1>
      <p className="text-muted-foreground mt-6 max-w-2xl text-lg">{agencyStory.description}</p>
      {team.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-8 font-serif text-4xl">Team</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map(({ id, name, role, photo }) => (
              <li key={id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt=""
                  loading="lazy"
                  className="bg-muted aspect-[4/3] w-full rounded-sm object-cover"
                />
                <h3 className="mt-3 font-serif text-2xl">{name}</h3>
                <p className="text-muted-foreground">{role}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
