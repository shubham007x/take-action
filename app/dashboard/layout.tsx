import Link from "next/link";
import { Dumbbell, LayoutDashboard, Users, Star, Image as ImageIcon, Settings, LogOut } from "lucide-react";
import { logoutAdmin } from "@/lib/actions";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Leads", href: "/dashboard/leads", icon: Users },
  { label: "Reviews", href: "/dashboard/reviews", icon: Star },
  { label: "Gallery", href: "/dashboard/gallery", icon: ImageIcon },
  { label: "Trainers", href: "/dashboard/trainers", icon: Users },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-gray-200 bg-gray-50 md:block">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black">
            <Dumbbell className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-gray-900">
              Take Action
            </p>
            <p className="text-[9px] uppercase tracking-widest text-gray-500">
              Admin Panel
            </p>
          </div>
        </div>

        {/* Nav */}
        <nav className="mt-6 space-y-1 px-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-900"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-2 border-t border-gray-200 p-4">
          <form action={logoutAdmin}>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 py-2 text-sm text-red-600 transition-colors hover:bg-red-100 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </form>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white py-2 text-sm text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            ← Back to Website
          </Link>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-14 items-center justify-between border-b border-gray-200 bg-white px-4 md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-black">
            <Dumbbell className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase text-gray-900">
            Admin
          </span>
        </div>
        <Link href="/" className="text-xs text-gray-500 hover:text-gray-900">
          ← Site
        </Link>
      </div>

      {/* Mobile Nav */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-gray-200 bg-white md:hidden">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-1 flex-col items-center gap-1 py-2 text-gray-500 hover:text-gray-900"
          >
            <item.icon className="h-4 w-4" />
            <span className="text-[10px]">{item.label}</span>
          </Link>
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 pt-14 md:ml-64 md:pt-0">
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
