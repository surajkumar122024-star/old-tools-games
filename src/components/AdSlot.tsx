"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const enabled = process.env.NEXT_PUBLIC_ADS_ENABLED === "true";
const src = process.env.NEXT_PUBLIC_MONETAG_SCRIPT_URL;
const zone = process.env.NEXT_PUBLIC_MONETAG_ZONE_ID;

// Monetag script; game pages par kabhi nahi chalti
export default function AdSlot() {
  const path = usePathname();

  useEffect(() => {
    if (!enabled || !src || !zone) return;
    const loaded = document.getElementById("monetag");
    if (path.startsWith("/games/")) {
      if (loaded) window.location.reload(); // saaf page, bina ad script ke
      return;
    }
    if (loaded) return;
    const s = document.createElement("script");
    s.id = "monetag";
    s.src = src;
    s.dataset.zone = zone;
    s.async = true;
    document.body.appendChild(s);
  }, [path]);

  return null;
}
