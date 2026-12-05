import siteRaw from "./site.json";
import winnersRaw from "./winners.json";
import galleryRaw from "./gallery.json";
import legalRaw from "./legal.json";

export type CategoryId = "speed" | "waves" | "leisure" | "people" | "adventure" | "wildcard";

export interface Sponsor {
  name: string;
  logoWhite: string;
  logoDark: string;
}

export interface CategoryInfo {
  id: CategoryId;
  label: string;
  description: string;
  sponsorName: string;
  sponsorLogoWhite: string;
  sponsorLogoDark: string;
  images: string[];
}

export interface CompetitionDate {
  date: string;
  title: string;
  description: string;
  image: string;
}

export interface Judge {
  category: CategoryId;
  name: string;
  role: string;
  image: string;
  instagram: string | null;
  website: string | null;
}

export interface MarqueeRow {
  direction: "left" | "right";
  images: string[];
}

export interface WinnerEntry {
  slug: string;
  rank: string;
  category: CategoryId;
  categoryLabel: string;
  title: string;
  story: string;
  photographer: string;
  country: string;
  bio: string;
  instagram: string | null;
  image: string;
}

export interface GalleryEntry {
  slug: string;
  category: CategoryId;
  categoryLabel: string;
  finalist: boolean;
  title: string;
  photographer: string;
  image: string;
}

export type LegalBlock =
  | { type: "ul" | "ol"; items: string[] }
  | { type: "p" | "strong-p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"; text: string };

export interface SiteData {
  assets: {
    logoSvg: string;
    emailSignupBg: string;
    prizesBacking: string;
    trophyIcon: string;
    negativeFilm: string;
    photographerDivider: string;
    footerBg: string;
  };
  sponsors: Sponsor[];
  categories: CategoryInfo[];
  dates: CompetitionDate[];
  judges: Judge[];
  marqueeRows: MarqueeRow[];
  inspiration: string[];
}

export const siteData = siteRaw as SiteData;
export const winnersData = winnersRaw as WinnerEntry[];
export const galleryData = galleryRaw as GalleryEntry[];
export const legalData = legalRaw as Record<
  "rules" | "terms" | "privacy" | "accessibility",
  LegalBlock[]
>;

export function getCategoryById(id: string): CategoryInfo {
  return siteData.categories.find((c) => c.id === id) ?? siteData.categories[0]!;
}