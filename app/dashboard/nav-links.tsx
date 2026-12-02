"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
    aria-hidden
  >
    <path d={d} />
  </svg>
);

const links = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: icon("M3 12l9-9 9 9M5 10v10h5v-6h4v6h5V10"),
  },
  {
    name: "Invoices",
    href: "/dashboard/invoices",
    icon: icon("M7 3h10v18l-2.5-2-2.5 2-2.5-2L7 21V3zM10 8h4M10 12h4"),
  },
  {
    name: "Customers",
    href: "/dashboard/customers",
    icon: icon(
      "M16 20v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1M10 11a4 4 0 100-8 4 4 0 000 8zM20 20v-1a4 4 0 00-3-3.9",
    ),
  },
];

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col md:gap-1">
      {links.map((l) => {
        const active = pathname === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-sm transition ${
              active
                ? "bg-blue-50 font-medium text-blue-700 shadow-[inset_3px_0_0_0_#2563eb]"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {l.icon}
            {l.name}
          </Link>
        );
      })}
    </nav>
  );
}
