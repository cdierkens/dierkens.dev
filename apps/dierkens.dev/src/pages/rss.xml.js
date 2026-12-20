import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { isPublishedBlog } from '../components/blog.lib';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

export async function GET(context) {
	const posts = await getCollection('blog');
	const now = new Date();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts
			.filter((post) => isPublishedBlog(post, now))
			.map((post) => ({
				...post.data,
				link: `/blog/${post.slug}/`,
			})),
	});
}
