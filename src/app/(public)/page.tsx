import Link from "next/link";
import { heroContent, projectCallout, stats } from "@/content/home";
import { getClients } from "@/features/clients/server";
import { getServices } from "@/features/services/server";
import { getTestimonials } from "@/features/testimonials/server";
import { getWorks } from "@/features/works/server";
import { buildMetadata } from "@/lib/seo";
import { ClientMarquee } from "./_components/ClientMarquee";
import { HeroScene } from "./_components/HeroScene";
import { WorkGrid } from "./_components/WorkGrid";

export const revalidate = 60;
export const metadata = buildMetadata();

export default async function HomePage() {
  const [clients, works, services, testimonials] = await Promise.all([
    getClients(),
    getWorks(),
    getServices(),
    getTestimonials(),
  ]);

  return (
    <>
      <section className="agency-container agency-section grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-muted-foreground mb-6 text-sm tracking-[0.15em] uppercase">
            {heroContent.eyebrow}
          </p>
          <h1 className="agency-heading text-[clamp(4rem,9vw,8.5rem)]">{heroContent.title}</h1>
          <p className="text-muted-foreground my-7 max-w-md text-lg">{heroContent.description}</p>
          <Link className="agency-action inline-flex" href="/work">
            {heroContent.action}
          </Link>
        </div>
        <HeroScene />
      </section>
      <ClientMarquee clients={clients} />
      <section className="agency-container agency-section">
        <h2 className="agency-heading mb-9">Featured work</h2>
        <WorkGrid works={works.filter((work) => work.featured).slice(0, 4)} />
      </section>
      <section className="bg-card">
        <div className="agency-container agency-section">
          <h2 className="agency-heading mb-9">Services</h2>
          <ul className="divide-border grid gap-x-8 gap-y-6 md:grid-cols-3">
            {services.map(({ id, title, description }) => (
              <li key={id} className="border-border border-t pt-4">
                <h3 className="font-serif text-2xl">{title}</h3>
                <p className="text-muted-foreground mt-2">{description}</p>
              </li>
            ))}
          </ul>
          <Link href="/services" className="mt-8 inline-block underline underline-offset-4">
            Explore services
          </Link>
        </div>
      </section>
      <section className="agency-container agency-section" aria-label="Agency stats">
        <dl className="grid gap-6 sm:grid-cols-3">
          {stats.map(({ value, label }) => (
            <div key={label} className="border-border flex flex-col-reverse border-t pt-4">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-serif text-6xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      {testimonials.length > 0 && (
        <section className="bg-card">
          <div className="agency-container agency-section">
            {/* DRAFT */}
            <h2 className="agency-heading mb-9">Sample testimonials</h2>
            <div className="grid gap-7 md:grid-cols-2">
              {testimonials.map(({ id, quote, name, role, company }) => (
                <figure key={id} className="border-border rounded-sm border p-6">
                  <blockquote className="font-serif text-2xl">“{quote}”</blockquote>
                  <figcaption className="text-muted-foreground mt-4 text-sm">
                    {name}, {role} · {company}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="agency-container agency-section">
        <h2 className="agency-heading mb-7">{projectCallout}</h2>
        <Link className="agency-action inline-flex" href="/contact">
          Start a Project
        </Link>
      </section>
    </>
  );
}
