/**
 * Inline links inside article paragraphs, written as `[words](/blog/slug/)`.
 *
 * Plain JS because `scripts/postbuild.mjs` imports it in Node to prerender the
 * no-JS fallback, and the React article body uses the same parser, so the two
 * can never disagree about where a link is.
 */
const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Split a paragraph into `{ text }` and `{ text, href }` segments. */
export function parseInlineLinks(text) {
    const segments = [];
    let last = 0;
    for (const match of text.matchAll(INLINE_LINK)) {
        if (match.index > last) segments.push({ text: text.slice(last, match.index) });
        segments.push({ text: match[1], href: match[2] });
        last = match.index + match[0].length;
    }
    if (last < text.length) segments.push({ text: text.slice(last) });
    return segments;
}

/** The paragraph as a reader sees it, without the link syntax. */
export function stripInlineLinks(text) {
    return text.replace(INLINE_LINK, "$1");
}
