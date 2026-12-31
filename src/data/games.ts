export const categories = [
  { slug: "action", name: "Action" },
  { slug: "puzzle", name: "Puzzle" },
  { slug: "racing", name: "Racing" },
  { slug: "space", name: "Space" },
] as const;

export type Game = {
  title: string;
  slug: string;
  category: (typeof categories)[number]["slug"];
  thumbnail: string;
  controls: { key: string; action: string }[];
  description: string;
  howToPlay: string;
  status: "coming-soon" | "live";
  featured?: boolean;
  added: string; // YYYY-MM-DD
};

const soon = {
  thumbnail: "/thumbnails/coming-soon.svg",
  status: "coming-soon" as const,
  controls: [{ key: "Arrow keys or touch", action: "Move" }],
};

// Naya game: yahan ek entry add karo, files public/games/[slug]/ mein daalo
export const games: Game[] = [
  { ...soon, status: "live", thumbnail: "/thumbnails/comet-courier.svg", title: "Comet Courier", slug: "comet-courier", category: "space", featured: true, added: "2026-12-30", description: "Deliver parcels through a drifting asteroid field.", howToPlay: "Steer to the gold station to deliver a parcel. Dodge the red asteroids; you have three lives." },
  { ...soon, status: "live", thumbnail: "/thumbnails/block-bakery.svg", controls: [{ key: "Tap or click", action: "Pick a tray, then place it in the oven" }], title: "Block Bakery", slug: "block-bakery", category: "puzzle", featured: true, added: "2026-12-30", description: "Fit trays into the oven and bake full rows.", howToPlay: "Pick one of three trays and place it on the grid. A full row or column bakes and clears. The game ends when no tray fits." },
  { ...soon, status: "live", thumbnail: "/thumbnails/turbo-tiffin.svg", controls: [{ key: "Left and right arrows, or tap either side", action: "Change lane" }], title: "Turbo Tiffin", slug: "turbo-tiffin", category: "racing", featured: true, added: "2026-12-30", description: "Weave through traffic and get lunch there on time.", howToPlay: "Reach the office before the timer ends. Each crash costs three seconds. Every delivery makes the next day faster." },
  { ...soon, title: "Rooftop Hopper", slug: "rooftop-hopper", category: "action", added: "2026-12-27", description: "Jump across city rooftops without missing a ledge.", howToPlay: "Time each jump to land on the next rooftop." },
];
