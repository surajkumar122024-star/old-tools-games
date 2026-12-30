import type { Metadata } from "next";
import GameFilter from "@/components/GameFilter";
import { categories } from "@/data/games";

export const metadata: Metadata = {
  title: "All games",
  description: "Search retro-style browser games and filter them by category.",
};

export default async function GamesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const initial = categories.find((c) => c.slug === category)?.slug ?? "all";
  return (
    <>
      <h1 className="mb-6 font-pixel text-3xl text-cyan">All games</h1>
      <GameFilter key={initial} initialCategory={initial} />
    </>
  );
}
