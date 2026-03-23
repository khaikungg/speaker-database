"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { href: "/admin/dashboard", label: "แดชบอร์ด" },
  { href: "/admin/upload", label: "อัปโหลด Agenda" },
  { href: "/admin/speakers", label: "จัดการวิทยากร" },
  { href: "/admin/sessions", label: "จัดการ Sessions" },
  { href: "/admin/coming-events", label: "จัดการอีเวนต์" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <aside className="w-64 bg-navy-900 border-r border-navy-700 min-h-screen p-4 flex flex-col">
      <Link href="/" className="text-xl font-bold text-white mb-8 block">
        Speaker DB Admin
      </Link>
      <nav className="flex-1 space-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`block px-4 py-2 rounded-lg transition ${
              pathname === link.href
                ? "bg-navy-600 text-white"
                : "text-navy-300 hover:bg-navy-800 hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <button
        onClick={handleLogout}
        className="mt-4 px-4 py-2 text-navy-300 hover:text-white hover:bg-navy-800 rounded-lg transition text-left"
      >
        ออกจากระบบ
      </button>
    </aside>
  );
}
