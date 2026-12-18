import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Admin Dashboard" });

const sections = [
  { href: "/admin/works", title: "Works", description: "Manage case studies and projects" },
  { href: "/admin/services", title: "Services", description: "Manage the services offered" },
  { href: "/admin/clients", title: "Clients", description: "Manage the client logo marquee" },
  { href: "/admin/testimonials", title: "Testimonials", description: "Manage client quotes" },
  { href: "/admin/team", title: "Team", description: "Manage team member profiles" },
  { href: "/admin/leads", title: "Leads", description: "Review contact form submissions" },
];

export default function AdminDashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-h1 mb-6 font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="border-border hover:border-primary rounded-lg border p-6 transition-colors"
          >
            <h2 className="font-semibold">{section.title}</h2>
            <p className="text-muted-foreground mt-1 text-sm">{section.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
