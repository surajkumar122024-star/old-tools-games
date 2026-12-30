import Link from "next/link";
import GameGrid from "@/components/GameGrid";
import { categories, games } from "@/data/games";

export default function Home() {
  const newest = [...games].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 4);
  return (
    <>
      <section className="rounded-3xl border-8 border-marquee bg-black px-5 py-12 text-center">
        <h1 className="font-pixel text-3xl font-bold text-cyan sm:text-5xl">Press start</h1>
        <p className="mt-4">Play retro-style games right in your browser.</p>
        <Link href="/games" className="mt-6 inline-block rounded-lg bg-marquee px-6 py-3 font-bold text-cabinet">Browse games</Link>
      </section>

      <GameGrid title="Featured games" games={games.filter((g) => g.featured)} />

      <section className="mt-10">
        <h2 className="mb-4 font-pixel text-xl text-marquee">Categories</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <Link key={c.slug} href={`/games?category=${c.slug}`} className="rounded-lg border-2 border-cyan px-5 py-3 hover:bg-cyan hover:text-cabinet">{c.name}</Link>
          ))}
        </div>
      </section>

      <GameGrid title="New games" games={newest} />
    </>
  );
}
