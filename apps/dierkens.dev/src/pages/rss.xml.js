import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { isPublishedBlog } from '../components/blog.lib';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

export async function GET(context) {
	const posts = await getCollection('blog');
	const now = new Date();
	const publishedPosts = posts
		.filter((post) => isPublishedBlog(post, now))
		.sort((a, b) => {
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
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: publishedPosts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.published,
			link: `/blog/${post.slug}/`,
		})),
	});
}
