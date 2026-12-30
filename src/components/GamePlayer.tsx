"use client";

import { useRef, useState } from "react";
import type { Game } from "@/data/games";

export default function GamePlayer({ game }: { game: Game }) {
  const box = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false); // iPhone fallback

  function toggle() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.current?.requestFullscreen) box.current.requestFullscreen();
    else setExpanded((v) => !v);
  }

  return (
    <div ref={box} className={`flex flex-col bg-black ${expanded ? "fixed inset-0 z-50" : "rounded-xl border-4 border-marquee"}`}>
      <div className="relative aspect-[3/4] w-full flex-1 sm:aspect-video">
        {game.status === "live" ? (
          <iframe src={`/games/${game.slug}/index.html`} title={game.title} allow="fullscreen" className="absolute inset-0 h-full w-full border-0" />
        ) : (
          <p className="absolute inset-0 grid place-items-center font-pixel text-2xl text-cyan">Coming soon</p>
        )}
      </div>
      <button type="button" onClick={toggle} className="cursor-pointer bg-marquee py-3 font-bold text-cabinet">
        Toggle fullscreen
      </button>
    </div>
  );
}
