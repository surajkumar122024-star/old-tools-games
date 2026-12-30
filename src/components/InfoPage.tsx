export default function InfoPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="max-w-prose leading-relaxed [&_a]:underline [&_h2]:mt-6 [&_h2]:mb-2 [&_h2]:font-bold [&_h2]:text-marquee [&_p]:mb-3">
      <h1 className="mb-5 font-pixel text-3xl text-cyan">{title}</h1>
      {children}
    </article>
  );
}
