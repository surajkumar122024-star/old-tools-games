"use client";

import { useState } from "react";
import GameCard from "./GameCard";
import { categories, games } from "@/data/games";

export default function GameFilter({ initialCategory }: { initialCategory: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const q = query.trim().toLowerCase();
  const results = games.filter(
    (g) => (category === "all" || g.category === category) && g.title.toLowerCase().includes(q),
  );

  return (
    <>
      <label htmlFor="search" className="mb-2 block font-bold">Search games</label>
      <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
        placeholder="Type a game name" className="w-full rounded-lg bg-paper px-4 py-3 text-cabinet" />
      <div className="my-4 flex flex-wrap gap-2">
        {[{ slug: "all", name: "All" }, ...categories].map((c) => (
          <button key={c.slug} type="button" aria-pressed={category === c.slug} onClick={() => setCategory(c.slug)}
            className="cursor-pointer rounded-lg border-2 border-cyan px-4 py-2 aria-pressed:bg-cyan aria-pressed:text-cabinet">
            {c.name}
          </button>
        ))}
      </div>
      {results.length ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {results.map((g) => <GameCard key={g.slug} game={g} />)}
        </div>
      ) : (
        <p role="status">No games found. Try another name or choose All.</p>
      )}
    </>
  );
}
