export function articleForIndustry(slug: string) {
  return /^(hvac|electrical)$/i.test(slug) ? "an" : "a";
}

