import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const entry = new URL('index.html', root);
const html = await readFile(entry, 'utf8');
const scripts = Array.from(html.matchAll(/<script[^>]+src="([^"]+)"/g), match => match[1]);
await mkdir(output, { recursive: true });
for (const path of ['styles.css', 'placements.css', 'assets', 'labs', ...scripts]) {
  await cp(new URL(path, root), new URL(path, output), { recursive: true });
}
await writeFile(new URL('index.html', output), html.replace('</head>',
  '<meta name="learn-start-route" content="library"></head>'));
await writeFile(new URL('robots.txt', output), 'User-agent: *\nDisallow: /\n');
