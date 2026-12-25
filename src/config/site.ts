export const ALLOW_SEARCH_INDEXING = true;
export const NO_INDEX_HEADER_VALUE =
  "noindex, nofollow, noarchive, nosnippet, noimageindex";

export const MAIN_SITE_URL = "https://hadala.com.ng";
export const ADMIN_HOST = "admin.hadala.com.ng";
export const ADMIN_SITE_URL = "https://admin.hadala.com.ng";

export function getSiteUrl(): string {
  const configured = process.env.APP_URL?.trim();
  if (configured) {
    return configured.replace(/\/$/, "");
  }
  return MAIN_SITE_URL;
}
