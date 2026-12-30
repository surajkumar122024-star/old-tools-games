import GameCard from "./GameCard";
import type { Game } from "@/data/games";

export default function GameGrid({ title, games }: { title: string; games: Game[] }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 font-pixel text-xl text-marquee">{title}</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {games.map((g) => <GameCard key={g.slug} game={g} />)}
      </div>
    </section>
  );
}
