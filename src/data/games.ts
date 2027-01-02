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
  { ...soon, status: "live", thumbnail: "/thumbnails/rooftop-hopper.svg", controls: [{ key: "Space, up arrow or tap", action: "Jump (hold to jump farther)" }], title: "Rooftop Hopper", slug: "rooftop-hopper", category: "action", added: "2026-12-31", description: "Jump across city rooftops without missing a ledge.", howToPlay: "Your courier runs automatically. Jump the gaps between buildings; a short tap makes a small jump and holding makes a long one." },
  { ...soon, status: "live", thumbnail: "/thumbnails/chai-stack.svg", controls: [{ key: "Space, down arrow or tap", action: "Drop the cup" }], title: "Chai Stack", slug: "chai-stack", category: "action", featured: true, added: "2027-01-02", description: "Stack cups of chai into a tall tower without spilling.", howToPlay: "A cup swings above the tower. Drop it onto the top cup. Miss it, or lean the tower too far, and the chai spills." },
  { ...soon, status: "live", thumbnail: "/thumbnails/auto-parking.svg", controls: [{ key: "Arrow keys or on-screen buttons", action: "Drive, reverse and steer" }], title: "Auto Parking", slug: "auto-parking", category: "racing", featured: true, added: "2027-01-02", description: "Park an auto rickshaw in tight spots without bumping anything.", howToPlay: "Drive into the yellow box and stop with the whole rickshaw inside. Each bump costs one of your three lives." },
];
