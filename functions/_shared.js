export const SITE = 'https://www.pawstudio.store';
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const url = path => `${SITE}/${path}`;
export const isLive = p => !p.hidden && !p.image.endsWith('.svg');
// Reads "const NAME = [...];" (strict JSON) from a site file.
export async function loadList(request, env, file, name) {
  const res = await env.ASSETS.fetch(new URL(file, request.url));
  const match = (await res.text()).match(new RegExp(`const ${name} = (\\[[\\s\\S]*\\]);`));
  if (!res.ok || !match) throw new Error(`Could not read ${file}`);
  return JSON.parse(match[1]);
}
