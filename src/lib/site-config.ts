import { siteConfig } from "@/data/site-config";
import type { SiteConfig } from "@/types/property";

export type SiteConfigData = SiteConfig;

/**
 * Front-end-only mode: returns the static site configuration. Kept async so
 * call sites (already written as `await getSiteConfig()`) don't need to
 * change if/when this is backed by a real database again.
 */
export async function getSiteConfig(): Promise<SiteConfig> {
  return siteConfig;
}
