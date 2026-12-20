import type { APIRoute } from "astro";

const CANONICAL_ORIGIN = "https://dierkens.dev";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = (context) => {
  const site = context.site;

  if (!site || site.origin !== CANONICAL_ORIGIN) {
    throw new Error(
      `Sitemap requires site origin ${CANONICAL_ORIGIN}; received ${site ? site.origin : "missing context.site"}.`,
    );
  }

  const loc = escapeXml(new URL("/sitemap-0.xml", site).toString());
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    "  <sitemap>",
    `    <loc>${loc}</loc>`,
    "  </sitemap>",
    "</sitemapindex>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
