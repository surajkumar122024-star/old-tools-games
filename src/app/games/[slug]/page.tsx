import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GameGrid from "@/components/GameGrid";
import GamePlayer from "@/components/GamePlayer";
import { games } from "@/data/games";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = games.find((g) => g.slug === slug);
  return game ? { title: game.title, description: game.description } : {};
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();

  const related = games
    .filter((g) => g.slug !== slug)
    .sort((a, b) => Number(b.category === game.category) - Number(a.category === game.category))
    .slice(0, 3);

  return (
    <>
      <h1 className="font-pixel text-3xl text-cyan">{game.title}</h1>
      <p className="my-4">{game.description}</p>
      <GamePlayer game={game} />
      <h2 className="mt-8 mb-2 font-pixel text-xl text-marquee">Controls</h2>
      <ul>
        {game.controls.map((c) => <li key={c.key}><strong>{c.key}:</strong> {c.action}</li>)}
      </ul>
      <h2 className="mt-8 mb-2 font-pixel text-xl text-marquee">How to play</h2>
      <p className="max-w-prose">{game.howToPlay}</p>
      <GameGrid title="Related games" games={related} />
    </>
  );
}
