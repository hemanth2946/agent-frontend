import Link from "next/link";
import { notFound } from "next/navigation";
import { getWork, getWorks } from "@/features/works/server";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const work = await getWork(slug);
  return buildMetadata({
    title: work?.title ?? "Work",
    description: work?.challenge,
    path: `/work/${slug}`,
  });
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const [work, works] = await Promise.all([getWork(slug), getWorks()]);
  if (!work) notFound();

  const position = works.findIndex((entry) => entry.slug === slug);
  const next = works.length > 1 ? works[(position + 1) % works.length] : null;

  return (
    <article className="agency-container agency-section space-y-10">
      <header>
        <Link href="/work" className="text-muted-foreground text-sm underline">
          All work
        </Link>
        <h1 className="agency-heading mt-4">{work.title}</h1>
        <p className="text-muted-foreground mt-4">
          {work.client} · {work.category}
        </p>
      </header>
      <section className="max-w-2xl">
        <h2 className="font-serif text-3xl">Challenge</h2>
        <p className="text-muted-foreground mt-3">{work.challenge}</p>
      </section>
      <section className="max-w-2xl">
        <h2 className="font-serif text-3xl">Idea</h2>
        <p className="text-muted-foreground mt-3">{work.idea}</p>
      </section>
      {work.video ? (
        <video
          className="bg-muted aspect-video w-full rounded-sm object-cover"
          controls
          playsInline
          preload="none"
          poster={work.cover}
          src={work.video}
          aria-label={`${work.title} project video`}
        />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={work.cover}
          alt={`${work.title} project cover`}
          className="bg-muted max-h-[36rem] w-full rounded-sm object-cover"
        />
      )}
      <section>
        <h2 className="font-serif text-3xl">Results</h2>
        <ul className="text-muted-foreground mt-3 list-disc space-y-2 pl-5">
          {work.results.map((result, index) => (
            <li key={index}>{result}</li>
          ))}
        </ul>
      </section>
      {next && (
        <Link href={`/work/${next.slug}`} className="agency-action inline-flex">
          Next project · {next.title}
        </Link>
      )}
    </article>
  );
}
