"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Hem" },
  { href: "/om-mig", label: "Om mig" },
  { href: "/projekt", label: "Projekt" },
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/30 border-b border-white/10">
      <div className="container flex items-center justify-between h-14">
        <Link href="/" className="font-semibold tracking-tight no-underline">
          Johan&nbsp;Lund
        </Link>
        <nav className="flex items-center gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`navlink no-underline ${pathname === item.href ? "opacity-100" : "opacity-80"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
