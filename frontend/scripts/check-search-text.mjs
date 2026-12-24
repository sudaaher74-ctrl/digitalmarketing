// Checks every address in the sitemap of a running site: one title and one
// description that fit in Google's results, its own canonical, one h1, and a
// page that isn't needlessly heavy.
//   node scripts/check-search-text.mjs http://localhost:3000
const origin = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const width = (t, size) => [...t].reduce((px, c) => px + ('ijlI1.,!|:\'"` '.includes(c) ? 4.8 : 'ftkr()[]{}'.includes(c) ? 6.2 : 'mwMW@#%&'.includes(c) ? 13.5 : c >= 'A' && c <= 'Z' ? 11 : 9.2), 0) * size / 20;
const plain = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
const xml = await (await fetch(`${origin}/sitemap.xml`)).text();
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const titles = new Map();
let failures = 0;
const queue = [...paths];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let path; (path = queue.shift()); ) {
    const res = await fetch(origin + path);
    const html = await res.text();
    const all = (re) => [...html.matchAll(re)].map((m) => plain(m[1]));
    const t = all(/<title[^>]*>(.*?)<\/title>/g);
    const d = all(/<meta name="description" content="(.*?)"/g);
    const c = all(/<link rel="canonical" href="(.*?)"/g);
    const problems = [];
    if (res.status !== 200) problems.push(`status ${res.status}`);
    if (t.length !== 1 || width(t[0], 20) > 580 || t[0].length < 20) problems.push(`title: ${t}`);
    if (d.length !== 1 || width(d[0], 14) > 920 || d[0].length < 70) problems.push(`description: ${d}`);
    if (c.length !== 1 || new URL(c[0]).pathname !== path) problems.push(`canonical: ${c}`);
    if ((html.match(/<h1\b/g) || []).length !== 1) problems.push('needs exactly one h1');
    const kb = Buffer.byteLength(html) / 1024;
    if (kb > 150) problems.push(`${kb.toFixed(0)} KB of HTML`);
    if (titles.has(t[0])) problems.push(`same title as ${titles.get(t[0])}`);
    titles.set(t[0], path);
    if (problems.length) { failures += 1; console.log(`✖ ${path}\n   ${problems.join('\n   ')}`); }
  }
}));
console.log(`${paths.length} pages checked, ${failures} with problems`);
process.exit(failures ? 1 : 0);
