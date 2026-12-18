export interface ImageMeta {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition: string;
}

export const contentImages: Record<string, ImageMeta> = {
  // DRAFT
  commercial: {
    src: "/images/placeholders/commercial-photography.jpg",
    alt: "Commercial photography sample",
    width: 3629,
    height: 4380,
    objectPosition: "center",
  },
  // DRAFT
  interview: {
    src: "/images/placeholders/interview-studio.jpg",
    alt: "Interview production sample",
    width: 6000,
    height: 4000,
    objectPosition: "center",
  },
  // DRAFT
  portrait: {
    src: "/images/placeholders/interview-studio1.jpg",
    alt: "Studio portrait sample",
    width: 4000,
    height: 6000,
    objectPosition: "center top",
  },
  // DRAFT
  studio: {
    src: "/images/placeholders/studio-rental.jpg",
    alt: "Production studio sample",
    width: 4000,
    height: 6000,
    objectPosition: "center",
  },
};
