import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "DMCA / Copyright", description: "How to report a copyright concern." };

export default function Page() {
  return (
    <InfoPage title="DMCA / Copyright">
      <p>We respect the rights of creators. If you believe something here infringes your copyright, email <a href={`mailto:${site.email}`}>{site.email}</a> with:</p>
      <p>Your name and contact details; the work you own; the link to the material on this site; a statement that you believe in good faith the use is not authorised; a statement that your notice is accurate and, under penalty of perjury, that you are the owner or authorised to act for the owner; and your signature (a typed name is fine).</p>
      <p>We will review the notice and remove material where appropriate.</p>
    </InfoPage>
  );
}
