import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Old Tools handles your data." };

export default function Page() {
  return (
    <InfoPage title="Privacy Policy">
      <p>Last updated: 30 December 2026</p>
      <h2>Information we collect</h2>
      <p>You do not need an account. If you email us, we receive your email address and message and use them to reply.</p>
      <p>Our hosting provider, Vercel, may process technical data such as IP address and browser type to deliver and protect the site.</p>
      <h2>Advertising and cookies</h2>
      <p>We may show ads from Monetag, a third-party ad network. When ads are on, Monetag and its partners may use cookies or similar technology and collect device and usage data. You can block or delete cookies in your browser settings.</p>
      <h2>Contact</h2>
      <p>Privacy questions: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </InfoPage>
  );
}
