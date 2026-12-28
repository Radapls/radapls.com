// Validates src/i18n/locales/*.json against the source tree.
// Usage: pnpm check:i18n — exits 1 on missing/empty keys or keys used but not defined.
import fs from 'node:fs';
import path from 'node:path';
import { flatten } from '../src/i18n/flatten.ts';

const dir = 'src/i18n/locales';
const L = Object.fromEntries(
	fs
		.readdirSync(dir)
		.map((f) => [
			f.replace('.json', ''),
			flatten(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))),
		]),
);
const keys = new Set(Object.values(L).flatMap(Object.keys));

const walk = (d) =>
	fs
		.readdirSync(d, { withFileTypes: true })
		.flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk('src').filter(
	(f) => /\.(astro|ts|mdx)$/.test(f) && !f.startsWith(`src${path.sep}i18n${path.sep}`),
);

// A key counts as used if it appears as a quoted literal anywhere (t('k'), data
// files, props) or matches a template like `case-studies.${slug}.summary`.
const literals = new Set();
const patterns = [];
const inline = [];
const tCalls = new Map();
for (const f of files) {
	const s = fs.readFileSync(f, 'utf8');
	for (const m of s.matchAll(/['"]([a-z0-9-]+(?:\.[a-z0-9-]+)+)['"]/g)) literals.add(m[1]);
	for (const m of s.matchAll(/`([a-z0-9-]+\.[^`]*\$\{[^`]*)`/g))
		patterns.push(
			new RegExp(
				'^' +
					m[1]
						.split(/\$\{[^}]+\}/)
						.map((p) => p.replace(/[.*+?^()|[\]\\]/g, '\\$&'))
						.join('[^.]+') +
					'$',
			),
		);
	for (const m of s.matchAll(/\bt\(\s*'([^']+)'\s*\)/g)) tCalls.set(m[1], f);
	for (const m of s.matchAll(/\bt\(\s*\{/g))
		inline.push(`${f}:${s.slice(0, m.index).split('\n').length}`);
}
const isUsed = (k) => literals.has(k) || patterns.some((r) => r.test(k));

let errors = 0;
const err = (msg) => (errors++, console.log(`✖ ${msg}`));
for (const [l, t] of Object.entries(L)) {
	for (const k of keys) if (!(k in t)) err(`missing in ${l}.json: ${k}`);
	for (const [k, v] of Object.entries(t)) if (!String(v).trim()) err(`empty in ${l}.json: ${k}`);
}
for (const [k, f] of tCalls) if (!keys.has(k)) err(`t('${k}') in ${f} is not in the JSON`);

for (const k of keys) if (!isUsed(k)) console.log(`• unused key: ${k}`);
for (const l of Object.keys(L))
	if (l !== 'en')
		for (const [k, v] of Object.entries(L[l]))
			if (v === L.en[k] && /[a-z]{4}/i.test(v))
				console.log(`• same as en in ${l}.json: ${k} = ${JSON.stringify(v)}`);
for (const x of inline) console.log(`• inline t({...}) instead of a JSON key: ${x}`);

console.log(
	errors
		? `\n${errors} error(s)`
		: `\nOK: ${keys.size} keys, identical across ${Object.keys(L).join(', ')}`,
);
process.exit(errors ? 1 : 0);
