// ponytail: structural Env typing — no @cloudflare/workers-types dependency
interface Env {
	ASSETS: { fetch: (request: Request) => Promise<Response> };
}

const BLOG_HOST = 'blog.radapls.com';
const APEX = 'radapls.com';

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		// Match on the Host header (not url.hostname): wrangler dev normalizes
		// request.url to the custom domain, hiding the real host
		const host = (request.headers.get('host') ?? url.hostname).replace(/:\d+$/, '');

		// the blog lives at radapls.com/blog; the old subdomain only forwards there
		if (host === BLOG_HOST) {
			if (!/^\/blog(\/|$)/.test(url.pathname)) url.pathname = `/blog${url.pathname}`;
			url.host = APEX;
			return Response.redirect(url.toString(), 301);
		}

		// old locale-prefixed blog URLs: /es/blog/post → /blog/post
		const legacy = url.pathname.match(/^\/(?:en|es|pt-br)(\/blog(?:\/.*)?)$/);
		if (legacy) {
			url.pathname = legacy[1];
			return Response.redirect(url.toString(), 301);
		}

		return env.ASSETS.fetch(request);
	},
};
