import type { APIRoute } from 'astro';
import { seoData } from '../data/seo';

export const GET: APIRoute = ({ site }) => {
	const baseUrl = site?.toString() ?? seoData.fallbackSiteUrl;
	const body = [
		'User-agent: *',
		'Allow: /',
		`Sitemap: ${new URL('/sitemap-index.xml', baseUrl).toString()}`,
	].join('\n');

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};
