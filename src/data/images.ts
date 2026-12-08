// =====================================================================
// DEMO IMAGES – every photo is a local, pre-compressed WebP file in /public/images
// (fast: no third-party requests). The stock photos in /public/images/stock are
// royalty-free Unsplash photographs used as placeholders; the hero is the
// client-supplied photo. To replace any photo, drop your file into /public/images
// and change its path here (e.g. "/images/my-project.webp").
// =====================================================================

export const FALLBACK_IMAGE = "/placeholders/blueprint.svg";

/** Stock photo names -> /public/images/stock/<name>.webp */
const stock = [
  "blueprint", // engineer reviewing plans
  "drawingDesk", // technical drawing desk
  "estimate", // documents / estimates
  "rebar", // site workers, rebar
  "siteTeam", // team on site
  "scaffoldCranes", // cranes + frame
  "craneUp", // tower crane
  "frame", // building frame
  "renovation", // renovation works
  "excavation", // earthworks
  "pipes", // pipework
  "houseDusk", // modern house
  "villa", // white villa
  "poolHouse", // two-storey residence
  "modernHouse", // contemporary house
  "whiteHouse", // white residence
  "greenHouse", // family residence
  "towers", // commercial towers
  "glass", // glass commercial
  "apartments", // multi-storey
  "darkBuilding", // office block
  "parking", // concrete structure
] as const;

type StockName = (typeof stock)[number];

// The optional width argument is kept so callers like img.blueprint(900) still work;
// Next.js picks the right delivered size from each <Image sizes>.
export const img = Object.fromEntries(
  stock.map((name) => [name, () => `/images/stock/${name}.webp`]),
) as Record<StockName, (w?: number) => string>;

export const images = {
  logo: "/images/logo.png", // brand logo (405×165, white background)
  hero: "/images/hero.webp", // client-supplied hero photo, pre-mirrored and compressed
  engineerPortrait: "/placeholders/engineer.svg", // DEMO: replace with real portrait
  ctaBackground: img.scaffoldCranes(),
  about: img.blueprint(),
  designHero: img.drawingDesk(),
  designSecondary: img.blueprint(),
  mapPlaceholder: "/placeholders/blueprint.svg",
};
