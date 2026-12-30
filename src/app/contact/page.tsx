import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Old Tools by email." };

export default function Page() {
  return (
    <InfoPage title="Contact">
      <p>For questions, bug reports or copyright concerns, email us:</p>
      <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
    </InfoPage>
  );
}
