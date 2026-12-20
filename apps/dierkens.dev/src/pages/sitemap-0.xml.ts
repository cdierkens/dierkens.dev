import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getPublishedBlogs } from "../components/blog.lib";

const CANONICAL_ORIGIN = "https://dierkens.dev";
const STATIC_ROUTES = ["/", "/about/", "/blog/", "/work/"];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async (context) => {
  const site = context.site;

  if (!site || site.origin !== CANONICAL_ORIGIN) {
    throw new Error(
      `Sitemap requires site origin ${CANONICAL_ORIGIN}; received ${site ? site.origin : "missing context.site"}.`,
    );
  }

  const blogs = await getCollection("blog");
  const publishedBlogs = getPublishedBlogs(blogs, new Date()).sort((a, b) => {
    const byPublished = b.data.published.valueOf() - a.data.published.valueOf();

    if (byPublished !== 0) {
      return byPublished;
    }

    if (a.slug < b.slug) {
      return -1;
    }

    if (a.slug > b.slug) {
      return 1;
    }

    return 0;
  });

  const staticEntries = STATIC_ROUTES.map((route) => {
    const loc = escapeXml(new URL(route, site).toString());

    return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
  });

  const postEntries = publishedBlogs.map((blog) => {
    const loc = escapeXml(new URL(`/blog/${blog.slug}/`, site).toString());
    const lastmod = blog.data.updated.toISOString().slice(0, 10);

    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...staticEntries,
    ...postEntries,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
