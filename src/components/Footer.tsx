import Link from "next/link";
import { site } from "@/lib/site";

const links = [["/privacy", "Privacy Policy"], ["/terms", "Terms"], ["/dmca", "DMCA / Copyright"]];

export default function Footer() {
  return (
    <footer className="border-t-4 border-cyan">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-3">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="underline hover:text-marquee">{label}</Link>
          ))}
        </nav>
        <p className="mt-4 text-sm">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
