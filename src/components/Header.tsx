import Link from "next/link";
import { site } from "@/lib/site";

const links = [["/", "Home"], ["/games", "Games"], ["/about", "About"], ["/contact", "Contact"]];

export default function Header() {
  return (
    <header className="border-b-4 border-coral">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="font-pixel text-xl font-bold text-marquee">{site.name}</Link>
        <nav aria-label="Main" className="flex gap-1">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="rounded px-2 py-2 hover:text-cyan">{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
