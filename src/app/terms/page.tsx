import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", description: "Rules for using Old Tools." };

export default function Page() {
  return (
    <InfoPage title="Terms of Use">
      <p>Last updated: 30 December 2026</p>
      <p>By using {site.name} you agree to these terms.</p>
      <h2>Use of the site</h2>
      <p>Play for personal use. Do not attack, overload or misuse the site, and do not copy its games or design without permission.</p>
      <h2>No warranty</h2>
      <p>The site is provided as it is. We do not promise that it will always be available or free of errors.</p>
      <h2>Changes</h2>
      <p>We may update the site or these terms. Continued use means you accept the changes.</p>
    </InfoPage>
  );
}
