const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const SITE_URL = (configuredSiteUrl || "http://localhost:3000").replace(/\/$/, "");

export function siteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

