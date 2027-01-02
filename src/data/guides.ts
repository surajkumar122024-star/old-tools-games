export type Guide = { scoring: string; tips: string[]; faq: [question: string, answer: string][] };

export const guides: Record<string, Guide> = {
  "comet-courier": {
    scoring: "Each time your ship touches the gold station you deliver one parcel, and a new station appears somewhere in the upper part of the screen. You have three lives. As your parcel count climbs, asteroids fall faster and arrive more often.",
    tips: [
      "Wait low on the screen for a clear path, then go up to the station and come back down.",
      "After a hit your ship blinks and cannot be hit for a moment. Use that time to get out of a crowded spot.",
      "On a touch screen the ship flies to a point just above your finger, so your hand does not hide it.",
    ],
    faq: [
      ["Can I move diagonally?", "Yes. Hold two arrow keys together, or drag in any direction."],
      ["Is my best score saved?", "It is kept in this browser only. Clearing site data removes it."],
    ],
  },
  "block-bakery": {
    scoring: "Every square you place is worth 1 point. A full row or column that bakes is worth 10 more, clearing several at once is worth much more, and clearing on back-to-back moves adds a combo bonus. You get three new trays only after all three have been placed.",
    tips: [
      "Keep a long straight gap free for the four-square bar.",
      "Look at all three trays before placing the first one. The order often decides whether the last one fits.",
      "Fill the edges and corners first so the open space stays in one large piece.",
    ],
    faq: [
      ["Can I rotate a tray?", "No. Each tray has to go in the way it is shown."],
      ["Is there a time limit?", "No. Take as long as you like for each move."],
    ],
  },
  "turbo-tiffin": {
    scoring: "Cover 800 metres in 50 seconds to deliver the tiffin and move to the next day. Each crash takes 3 seconds off the clock and slows you briefly. Later days are faster and have more traffic. Every fifth coin starts a three-second turbo, during which traffic cannot slow you down.",
    tips: [
      "Watch the top of the road, not your own car, so you can pick the open lane early.",
      "The middle lane is one move away from either side, which makes it a good place to wait.",
      "You can survive a couple of crashes, but a third usually means lunch is missed.",
    ],
    faq: [
      ["Is there always a way through?", "Every new row of traffic leaves at least one lane open."],
      ["How do I steer on a phone?", "Tap the left half of the game to move left and the right half to move right."],
    ],
  },
  "rooftop-hopper": {
    scoring: "You score 1 point for every building you leave behind and 2 for every coin. The run gets a little faster as you pass more buildings, and ends when you fall between buildings.",
    tips: [
      "Jump close to the edge to get the most distance.",
      "Hold the button for wide gaps and tap quickly for narrow ones.",
      "Jumping up to a higher roof needs a longer press than jumping down to a lower one.",
    ],
    faq: [
      ["Is there a double jump?", "No. You can jump again only after landing."],
      ["Why did my jump come out short?", "Letting go early cuts the jump. Keep holding until you are over the gap."],
    ],
  },
  "chai-stack": {
    scoring: "Each cup that stays on the tower is worth 1 point. A cup dropped almost exactly on the one below is a perfect drop and earns a bonus that grows with each perfect drop in a row, up to 5 extra points.",
    tips: [
      "Watch the balance bar at the top. When it turns red, place the next cup back toward the other side.",
      "The first cup can go anywhere, and it becomes the base of your tower.",
      "Follow one full swing before dropping to get the timing.",
    ],
    faq: [
      ["Why did my tower fall?", "Either the cup missed the one below, or the cups above a joint leaned too far to one side."],
      ["Does it get harder?", "Yes. The cup swings faster as the tower grows."],
    ],
  },
  "auto-parking": {
    scoring: "Each parked rickshaw is worth 100 points, plus 5 points for every second left under 40 seconds. There are five yards; after the last one they repeat with a smaller parking box.",
    tips: [
      "Go slowly near walls. A very gentle touch does not cost a life.",
      "Reversing turns the nose the opposite way, which helps in tight corners.",
      "Line up straight before you enter the box.",
    ],
    faq: [
      ["Why is my rickshaw not counted as parked?", "All of it must be inside the box and it must be standing still for a moment."],
      ["Can I play on a phone?", "Yes. Hold the arrow buttons; you can press a direction and steering together."],
    ],
  },
};
