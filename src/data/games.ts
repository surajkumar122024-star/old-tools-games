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
  { ...soon, title: "Block Bakery", slug: "block-bakery", category: "puzzle", featured: true, added: "2026-12-29", description: "Slide trays into place before the oven timer ends.", howToPlay: "Arrange the trays so every one fits in the oven before time runs out." },
  { ...soon, title: "Turbo Tiffin", slug: "turbo-tiffin", category: "racing", featured: true, added: "2026-12-28", description: "Weave through traffic and get lunch there on time.", howToPlay: "Change lanes to avoid traffic and reach the office before lunch break." },
  { ...soon, title: "Rooftop Hopper", slug: "rooftop-hopper", category: "action", added: "2026-12-27", description: "Jump across city rooftops without missing a ledge.", howToPlay: "Time each jump to land on the next rooftop." },
];
