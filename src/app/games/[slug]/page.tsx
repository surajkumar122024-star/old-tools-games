import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GameGrid from "@/components/GameGrid";
import GamePlayer from "@/components/GamePlayer";
import { games } from "@/data/games";
import { guides } from "@/data/guides";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = games.find((g) => g.slug === slug);
  return game ? { title: game.title, description: game.description } : {};
}

const heading = "mt-8 mb-2 font-pixel text-xl text-marquee";

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();
  const guide = guides[slug];

  const related = games
    .filter((g) => g.slug !== slug)
    .sort((a, b) => Number(b.category === game.category) - Number(a.category === game.category))
    .slice(0, 3);

  return (
    <>
      <h1 className="font-pixel text-3xl text-cyan">{game.title}</h1>
      <p className="my-4">{game.description}</p>
      <GamePlayer game={game} />
      <div className="max-w-prose leading-relaxed">
        <h2 className={heading}>Controls</h2>
        <ul>
          {game.controls.map((c) => <li key={c.key}><strong>{c.key}:</strong> {c.action}</li>)}
        </ul>
        <h2 className={heading}>How to play</h2>
        <p>{game.howToPlay}</p>
        {guide && (
          <>
            <h2 className={heading}>Scoring</h2>
            <p>{guide.scoring}</p>
            <h2 className={heading}>Tips</h2>
            <ul className="list-disc pl-5">
              {guide.tips.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <h2 className={heading}>Questions</h2>
            {guide.faq.map(([q, a]) => (
              <div key={q} className="mb-3">
                <h3 className="font-bold">{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </>
        )}
      </div>
      <GameGrid title="Related games" games={related} />
    </>
  );
}
