import Image from "next/image";
import { contentImages } from "@/content/images";
import type { Service } from "@/features/services";

export function ServiceChapters({ services }: { services: Service[] }) {
  const images = Object.values(contentImages);
  return (
    <div className="divide-border divide-y">
      {services.map(({ id, title, description, icon }, index) => {
        const image = images[index % images.length];
        return (
          <section
            key={id}
            className="grid items-center gap-7 py-10 md:grid-cols-2 md:gap-16 md:py-14"
          >
            <div>
              <h2 className="font-serif text-3xl md:text-5xl">{title}</h2>
              <p className="text-muted-foreground mt-4 max-w-md text-lg">{description}</p>
            </div>
            <div className="bg-muted relative mx-auto aspect-[4/3] w-full max-w-sm overflow-hidden rounded-t-[48%] rounded-b-md">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 384px, 90vw"
                className="object-cover"
                style={{ objectPosition: image.objectPosition }}
              />
              <span
                className="bg-background/90 absolute right-3 bottom-3 rounded-full px-3 py-1 text-xs"
                aria-hidden="true"
              >
                {icon}
              </span>
            </div>
          </section>
        );
      })}
    </div>
  );
}
