/** Use the public production origin for canonical and social-image URLs. */
export function getSiteUrl(): URL {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelHostname = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

  if (process.env.VERCEL === "1" && !configuredUrl && !vercelHostname) {
    throw new Error("Set NEXT_PUBLIC_SITE_URL or enable Vercel system environment variables before building.");
  }

  const url = new URL(configuredUrl || (vercelHostname ? `https://${vercelHostname}` : "http://localhost:3000"));
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {
    throw new Error("The public site URL must be an HTTP(S) URL without credentials.");
  }
  return new URL(url.origin);
}
