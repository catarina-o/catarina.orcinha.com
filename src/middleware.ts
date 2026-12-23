import { defineMiddleware } from 'astro:middleware';

/**
 * The site shows everything in lowercase (see `body` in global.css), but the
 * word "I" (and "I'm", "I've", "I'll", "I'd") should stay a capital.
 *
 * This wraps each standalone "I" in the page's text in
 * <span class="keep-case">, which the stylesheet leaves as written. It runs on
 * every HTML page, in `astro dev` and at build time, so it covers Markdown
 * posts, front matter and text written directly in components alike.
 */

// Text inside these elements is left alone.
const SKIP = new Set(['script', 'style', 'code', 'pre', 'textarea', 'title', 'svg']);

// "I" on its own: not part of a longer word, and not after "&" (an HTML entity).
const STANDALONE_I = /(?<![\p{L}\p{N}_&])I(?![\p{L}\p{N}_])/gu;

export function keepCapitalI(html: string): string {
  const bodyStart = html.search(/<body[\s>]/i);
  if (bodyStart === -1) return html;

  const head = html.slice(0, bodyStart);
  const parts = html.slice(bodyStart).split(/(<[^>]*>)/);
  const open: string[] = [];

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (part.startsWith('<')) {
      const tag = /^<(\/?)([a-zA-Z][\w-]*)/.exec(part);
      if (!tag) continue;
      const name = tag[2].toLowerCase();
      if (!SKIP.has(name) || part.endsWith('/>')) continue;
      if (tag[1]) {
        const at = open.lastIndexOf(name);
        if (at !== -1) open.length = at;
      } else {
        open.push(name);
      }
    } else if (open.length === 0 && part.includes('I')) {
      parts[i] = part.replace(STANDALONE_I, '<span class="keep-case">I</span>');
    }
  }

  return head + parts.join('');
}

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;

  const html = keepCapitalI(await response.text());
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
});
