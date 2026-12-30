import Link from "next/link";
import { categories, type Game } from "@/data/games";

export default function GameCard({ game }: { game: Game }) {
  const category = categories.find((c) => c.slug === game.category)?.name;
  return (
    <Link href={`/games/${game.slug}`} className="block overflow-hidden rounded-t-2xl rounded-b-md border-4 border-paper bg-paper text-cabinet hover:border-marquee">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={game.thumbnail} alt="" width={320} height={180} loading="lazy" className="aspect-video w-full object-cover" />
      <div className="p-3">
        <h3 className="font-bold">{game.title}</h3>
        <p className="text-sm">{category}{game.status === "coming-soon" && ", coming soon"}</p>
      </div>
    </Link>
  );
}
