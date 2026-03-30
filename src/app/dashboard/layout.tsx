import Link from "next/link";

import DashboardSignOutButton from "@/components/dashboard/DashboardSignOutButton";
import { auth } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";
import { Permission } from "@/types/auth";

const dashboardLinks = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/projects", label: "Listings", permission: "project.edit" },
  { href: "/dashboard/blogs", label: "Blog", permission: "blog.edit" },
  { href: "/dashboard/news", label: "News", permission: "news.edit" },
  { href: "/dashboard/content", label: "Content Editor", permission: "content.edit" },
  { href: "/dashboard/contacts", label: "Contact Submissions", permission: "contact.view" },
  {
    href: "/dashboard/submissions",
    label: "Housing Requests",
    permission: "project.view_submissions",
  },
  { href: "/dashboard/users", label: "Users & Roles", permission: "user.manage" },
] as Array<{ href: string; label: string; permission?: Permission }>;

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();
  const visibleLinks = dashboardLinks.filter((link) => {
    if (!link.permission) {
      return true;
    }

    return hasPermission(session?.user, link.permission);
  });

  return (
    <div className="grid gap-4 pb-10 lg:grid-cols-[260px_1fr]">
      <aside className="panel h-fit p-4">
        <div className="mb-4 rounded-2xl bg-[var(--cool)] p-3">
          <p className="text-xs uppercase tracking-wide text-[var(--muted-ink)]">Signed in as</p>
          <p className="font-semibold text-[var(--ink)]">{session?.user?.name || "Unknown"}</p>
          <p className="text-xs text-[var(--muted-ink)]">{session?.user?.role || "role"}</p>
          <div className="mt-3">
            <DashboardSignOutButton />
          </div>
        </div>

        <nav className="space-y-1">
          {visibleLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-3 py-2 text-sm text-[var(--ink)] transition hover:bg-[var(--warm)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <section>{children}</section>
    </div>
  );
}
