// Renders the blog list and each review from js/posts.js, with a buy button.
import { esc, url, loadList } from './_shared.js';

export async function onRequestGet({ request, env, next }) {
  const page = await next();
  const slug = new URL(request.url).searchParams.get('post');
  const posts = await loadList(request, env, '/js/posts.js', 'POSTS');
  const products = await loadList(request, env, '/js/products.js', 'PRODUCTS');
  const post = posts.find(b => b.slug === slug);
  const product = post && products.find(p => p.id === post.productId);
  const related = post ? products.filter(p => (post.related || []).includes(p.id)) : [];
  const others = posts.filter(x => x !== post).slice(0, 3);
  const links = (title, list) => list.length ? `<h2>${title}</h2><ul>${list.join('')}</ul>` : '';
  const link = url(post ? `blog?post=${post.slug}` : 'blog');
  const body = post
    ? `<article><h1>${esc(post.title)}</h1><p>${esc(post.date)}</p>
${product ? `<img src="/${esc(product.image)}" alt="${esc(product.alt || product.name)}" width="400">` : ''}
${post.body.map(t => `<p>${esc(t)}</p>`).join('')}
${product ? `<p><a class="btn" href="/product?id=${esc(product.id)}">Buy this product</a></p>` : ''}
<p><small>PAW STUDIO sells the product featured here.</small></p>
<div data-share></div>
${links('You may also like', related.map(p => `<li><a href="/product?id=${esc(p.id)}">${esc(p.name)}</a></li>`))}
${links('More stories', others.map(x => `<li><a href="/blog?post=${esc(x.slug)}">${esc(x.title)}</a></li>`))}</article>`
    : `<h1>Blog</h1>${posts.map(b => `<h2><a href="/blog?post=${esc(b.slug)}">${esc(b.title)}</a></h2><p>${esc(b.summary)}</p>`).join('') || '<p>Our first story is coming soon.</p>'}`;
  const noindex = !post && (slug || !posts.length);
  const rewriter = new HTMLRewriter()
    .on('link[rel="canonical"]', { element: e => e.setAttribute('href', link) })
    .on('#blog', { element: e => e.setInnerContent(body, { html: true }) });
  if (post) rewriter
    .on('title', { element: e => e.setInnerContent(`${post.title} | PAW STUDIO`) })
    .on('meta[name="description"]', { element: e => e.setAttribute('content', post.summary) });
  if (noindex) rewriter.on('head', { element: e => e.append('<meta name="robots" content="noindex">', { html: true }) });
  return rewriter.transform(slug && !post ? new Response(page.body, { status: 404, headers: page.headers }) : page);
}
