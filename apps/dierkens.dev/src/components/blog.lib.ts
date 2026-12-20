import type { CollectionEntry } from "astro:content";

export type Blog = CollectionEntry<"blog">;

export type PublishedBlog = Blog & {
  data: Blog["data"] & Required<Pick<Blog["data"], "published">>;
};

export function isPublishedBlog(blog: Blog, now: Date): blog is PublishedBlog {
  const published = blog.data.published;

  return (
    typeof published !== "undefined" && now.getTime() > published.getTime()
  );
}

export function getPublishedBlogs(blogs: Blog[], now: Date): PublishedBlog[] {
  return blogs
    .filter((blog) => isPublishedBlog(blog, now))
    .sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
}

export function uniqueTagsInOrder(publishedBlogs: PublishedBlog[]): string[] {
  const seen = new Set<string>();
  const tags: string[] = [];

  for (const blog of publishedBlogs) {
    for (const tag of blog.data.tags) {
      if (!seen.has(tag)) {
        seen.add(tag);
        tags.push(tag);
      }
    }
  }

  return tags;
}
