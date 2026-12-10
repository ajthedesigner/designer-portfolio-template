import { existsSync } from "node:fs";
import path from "node:path";
import { siteConfig } from "@/data/site";

/** A configured resume is linked only when the local PDF actually exists. */
export function getResumeHref(): string | null {
  const href = siteConfig.resumePdf;
  if (!href || !href.startsWith("/") || !href.toLowerCase().endsWith(".pdf")) return null;
  const publicDirectory = path.resolve(process.cwd(), "public");
  const file = path.resolve(publicDirectory, `.${href}`);
  if (!file.startsWith(`${publicDirectory}${path.sep}`)) return null;
  return existsSync(file) ? href : null;
}
