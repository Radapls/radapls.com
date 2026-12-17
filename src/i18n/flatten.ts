// Locale JSONs are nested for readability ({ slider: { wibx: { landing } } });
// every consumer reads them flat by dotted path ('slider.wibx.landing').
// No astro imports: also used by the client swapper and scripts/check-i18n.mjs.
type Tree = { [k: string]: string | Tree };

export function flatten(tree: Tree, prefix = ''): Record<string, string> {
	const out: Record<string, string> = {};
	for (const [k, v] of Object.entries(tree)) {
		const key = prefix + k;
		if (typeof v === 'string') out[key] = v;
		else Object.assign(out, flatten(v, key + '.'));
	}
	return out;
}
