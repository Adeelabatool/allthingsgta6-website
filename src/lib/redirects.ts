/**
 * Permanent redirects for pages that were merged into a stronger guide.
 *
 * Each old URL was a short page covering a topic its target now answers in
 * full. The entries are gone from the data files, so nothing links here
 * internally; the redirect exists for Google and for old external links.
 * Keep these for good: removing one turns an old link into a 404.
 */
export const REDIRECTS: Record<string, string> = {
  // Trailer reactions and expectations
  "/news/trailer-2-expectations": "/gta-6-trailers",
  "/news/gta-6-trailer-breakdown-news": "/gta-6-trailers",
  "/news/community-reaction-report-trailer": "/gta-6-trailers",
  "/news/category/community-reactions": "/news",
  // Release date speculation
  "/news/release-delay-rumor-explained": "/gta-6-release-date",
  "/news/rockstar-confirms-gta-6-release-window": "/gta-6-release-date",
  "/analysis/release-timeline-theory": "/gta-6-release-date",
  // Map
  "/news/map-speculation-update": "/gta-6-map",
  "/analysis/map-realism-analysis": "/gta-6-map",
  "/wiki/map/key-landmarks": "/gta-6-map",
  "/wiki/map/rural-areas": "/gta-6-map",
  "/wiki/map/urban-districts": "/gta-6-map",
  "/tools/map": "/gta-6-map",
  // Gameplay
  "/news/gameplay-rumor-breakdown": "/gta-6-gameplay",
  "/analysis/physics-system-predictions": "/gta-6-gameplay",
  "/analysis/ai-behavior-improvements": "/gta-6-gameplay",
  // Vehicles
  "/wiki/vehicles/sports-cars-overview": "/gta-6-vehicles",
  "/wiki/vehicles/suvs-overview": "/gta-6-vehicles",
  "/wiki/vehicles/bikes-overview": "/gta-6-vehicles",
  "/tools/vehicle-comparator": "/gta-6-vehicles",
  // Weapons
  "/wiki/weapons/guns-overview": "/gta-6-weapons",
  "/wiki/weapons/melee-weapons": "/gta-6-weapons",
  "/gta-6-leonida": "/gta-6-map",
  // Short opinion pieces and toys retired in December 2026
  "/analysis/engine-analysis": "/gta-6-gameplay",
  "/analysis/rockstar-storytelling-style": "/gta-6-missions",
  "/analysis/marketing-strategy-breakdown": "/gta-6-trailers",
  "/news/insider-leak-analysis": "/news",
  // Same list of stories as /news, so the two were merged
  "/gta-6-news": "/news",
  "/news/category/leaks": "/news",
  "/tools/hype-calculator": "/tools",
  // Online, price, PC
  "/analysis/multiplayer-expectations": "/gta-6-online",
  "/news/pre-order-rumors": "/gta-6-price",
  "/news/pc-release-discussion": "/system-requirements",
};

/** Target path for a merged URL, or undefined. A trailing slash still matches. */
export function redirectTarget(pathname: string): string | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return Object.hasOwn(REDIRECTS, path) ? REDIRECTS[path] : undefined;
}
