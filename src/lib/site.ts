// The public address of the site. Canonical, Open Graph, structured data, robots.txt,
// sitemap.xml and llms.txt all read it from here.
// When a domain is bought: change this one line (or set NEXT_PUBLIC_SITE_URL in Vercel).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://hamitbachshelnitza.vercel.app").replace(
  /\/+$/,
  "",
);
