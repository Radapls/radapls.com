// Frontmatter descriptions are placeholders ("Blog post"), so the list shows
// the opening lines of the post instead. ponytail: naive MDX strip (skips
// headings/imports/JSX, drops markdown marks), fine for prose and poems.
export const excerpt = (body = '', max = 170): string => {
	const text = body
		.split('\n')
		.filter((l) => l.trim() && !/^\s*(#|import |export |[{<]|---)/.test(l))
		.join(' ')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[*_`>\\]/g, '') // \\ = markdown line break in poems
		.replace(/\s+/g, ' ')
		.trim();
	return text.length > max ? text.slice(0, text.lastIndexOf(' ', max)) + '…' : text;
};
