import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "What Old Tools is and what you can do here." };

export default function Page() {
  return (
    <InfoPage title="About">
      <p>{site.name} is a home for retro-style browser games that work on phones and computers. No download is needed.</p>
      <p>The first games are still being built, so they are marked “coming soon”.</p>
    </InfoPage>
  );
}
