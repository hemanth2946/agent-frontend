export const siteSettings = {
  // DRAFT
  email: "hello@agency.example",
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  projectLabel: "Start a Project",
  // DRAFT
  footerLine: "Good work starts with a good brief.",
} as const;

export type SiteSettings = typeof siteSettings;
