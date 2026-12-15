/** Press and media features. Add new entries at the top (newest first). */
export type PressItem = {
  /** Stable id for React keys and schema. */
  id: string;
  title: string;
  /** Outlet name, with context in parentheses when helpful. */
  publication: string;
  /** ISO date YYYY-MM-DD. */
  date: string;
  blurb: string;
  /** External article URL. */
  href: string;
};

export const PRESS: PressItem[] = [
  {
    id: "cmo-times-lead-quality-2026-12-15",
    title: "How Marketing Teams Improve Lead Quality Without Shrinking Demand",
    publication: "CMO Times (expert Q&A via Connectively)",
    date: "2026-12-15",
    blurb:
      "Kinexis Digital's Colton Wehr shares how telling prospects who you don't work with, right next to who you do, helps marketing teams improve lead quality without shrinking demand.",
    href: "https://cmotimes.com/qa/how-marketing-teams-improve-lead-quality-without-shrinking-demand/",
  },
];

/** Display date for press entries (en-US long month). */
export function formatPressDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
