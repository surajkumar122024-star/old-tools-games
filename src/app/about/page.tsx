import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "What Old Tools is and what you can play here." };

export default function Page() {
  return (
    <InfoPage title="About">
      <p>{site.name} is a small collection of retro-style browser games. They run on phones and computers with no download and no account.</p>
      <h2>The games</h2>
      <p><Link href="/games/comet-courier">Comet Courier</Link> is a space delivery run through falling asteroids. <Link href="/games/block-bakery">Block Bakery</Link> is an untimed puzzle about fitting trays into an oven.</p>
      <p><Link href="/games/turbo-tiffin">Turbo Tiffin</Link> is a three-lane race against the lunch clock. <Link href="/games/rooftop-hopper">Rooftop Hopper</Link> is a one-button jumping game across a night city. <Link href="/games/chai-stack">Chai Stack</Link> is a cup-balancing tower game, and <Link href="/games/auto-parking">Auto Parking</Link> tests careful driving in tight yards.</p>
      <h2>How they are made</h2>
      <p>The games are drawn with simple shapes and bright colours in the spirit of 1980s arcade screens. They use the browser’s canvas, so they load quickly.</p>
      <h2>Feedback</h2>
      <p>Found a bug or have an idea for a game? <Link href="/contact">Write to us</Link>.</p>
    </InfoPage>
  );
}
