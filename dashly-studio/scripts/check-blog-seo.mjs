import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { aboutPage, articlePages, homePage, journalPage, servicesPage, SITE_URL, indexablePages, staticPages } from "../src/seo/siteMetadata.js";
import { getJournalImageSrcSet } from "../src/data/journalImages.js";
import { JOURNAL_ARTICLES, getArticlePath } from "../src/data/journal.js";
import { stripInlineLinks } from "../src/data/inlineLinks.js";
import { ABOUT_AUDIENCE, ABOUT_STORY } from "../src/data/aboutPage.js";
import { SERVICE_OFFERINGS } from "../src/data/services.js";

const scriptPath = fileURLToPath(import.meta.url);
const projectRoot = path.resolve(path.dirname(scriptPath), "..");
const decode = (text) => text.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&apos;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">");
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g)].map((m) => [m[1], decode(m[2])]));

/** What each main page must carry, beyond its own title and description. */
const MAIN_PAGES = [
    { page: homePage, schema: ["WebSite", "Organization", "FAQPage"], text: [] },
    { page: aboutPage, schema: ["WebSite", "Organization", "AboutPage", "BreadcrumbList"], text: [ABOUT_STORY, ...ABOUT_AUDIENCE.map((item) => item.text)] },
    { page: servicesPage, schema: ["WebSite", "Organization", "CollectionPage", "BreadcrumbList"], text: SERVICE_OFFERINGS.map((service) => service.label) },
];

async function checkMainPages(distDir) {
    for (const { page, schema, text } of MAIN_PAGES) {
        if (!indexablePages.includes(page)) continue;
        const html = await fs.readFile(path.join(distDir, page.path, "index.html"), "utf8");
        const visible = decode(html);
        assert.ok(page.title.length <= 60, `${page.path}: title is ${page.title.length} characters (60 max)`);
        assert.ok(page.description.length >= 70 && page.description.length <= 160, `${page.path}: description is ${page.description.length} characters (70-160 expected)`);
        assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, `${page.path}: one H1 required`);
        for (const words of text) assert.ok(visible.includes(words), `${page.path}: missing static text: ${words.slice(0, 70)}`);
        const types = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].flatMap((m) => JSON.parse(m[1])["@graph"].map((item) => item["@type"]));
        for (const type of schema) assert.ok(types.includes(type), `${page.path}: missing ${type} schema`);
    }
}

/** Validate the HTML Google receives, not just source metadata objects. */
export async function checkBlogSeo(distDir = path.join(projectRoot, "dist")) {
    const sitemap = await fs.readFile(path.join(distDir, "sitemap.xml"), "utf8");
    const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => decode(m[1]));
    assert.equal(new Set(locations).size, locations.length, "Duplicate sitemap URLs");
    assert.deepEqual(new Set(locations), new Set(indexablePages.map((p) => `${SITE_URL}${p.path}`)), "Sitemap must match indexable routes");
    const robots = await fs.readFile(path.join(distDir, "robots.txt"), "utf8");
    assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`), "Missing sitemap declaration");
    const titles = new Set();
    const descriptions = new Set();
    for (const page of [journalPage, ...articlePages]) {
        const html = await fs.readFile(path.join(distDir, page.path, "index.html"), "utf8");
        const context = page.path;
        const titleTags = [...html.matchAll(/<title>([\s\S]*?)<\/title>/gi)];
        assert.equal(titleTags.length, 1, `${context}: one title required`);
        const title = decode(titleTags[0][1]);
        assert.equal(title, page.title, `${context}: wrong title`);
        assert.ok(!titles.has(title), `${context}: duplicate title`);
        titles.add(title);
        const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => attributes(m[0]));
        const meta = (key, value) => {
            const matches = metas.filter((m) => m[key] === value);
            assert.equal(matches.length, 1, `${context}: one ${value} tag required`);
            return matches[0].content;
        };
        const description = meta("name", "description");
        assert.equal(description, page.description, `${context}: wrong description`);
        assert.ok(!descriptions.has(description), `${context}: duplicate description`);
        descriptions.add(description);
        assert.ok(description.trim(), `${context}: empty description`);
        assert.ok(description.length >= 70 && description.length <= 160, `${context}: description is ${description.length} characters (70-160 expected)`);
        assert.ok(title.length <= 70, `${context}: title is ${title.length} characters (70 max)`);
        assert.ok(!metas.some((m) => m.name === "keywords"), `${context}: obsolete meta keywords tag`);
        assert.ok(page.indexable && !/noindex|nofollow/.test(meta("name", "robots")), `${context}: indexing blocked`);
        const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => attributes(m[0])).filter((m) => m.rel === "canonical");
        assert.equal(canonical.length, 1, `${context}: one canonical required`);
        assert.equal(canonical[0].href, `${SITE_URL}${page.path}`, `${context}: wrong canonical`);
        assert.ok(locations.includes(canonical[0].href), `${context}: absent from sitemap`);
        assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, `${context}: one H1 required`);
        for (const [tag, expected] of [["og:title", page.title], ["og:description", page.description], ["og:url", canonical[0].href]]) {
            assert.equal(meta("property", tag), expected, `${context}: wrong ${tag}`);
        }
        assert.equal(meta("name", "twitter:card"), "summary_large_image");
        const schemas = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].flatMap((m) => {
            const schema = JSON.parse(m[1]);
            return schema["@graph"] ?? [schema];
        });
        assert.ok(schemas.some((s) => s["@type"] === "BreadcrumbList"), `${context}: missing breadcrumbs`);
        assert.ok(schemas.some((s) => s["@id"] === `${SITE_URL}/#organization` && s.name), `${context}: missing publisher`);
        assert.ok(schemas.some((s) => s["@type"] === "WebSite"), `${context}: missing WebSite`);
        if (page.kind === "article") {
            const article = JOURNAL_ARTICLES.find((a) => a.slug === page.slug);
            const schema = schemas.find((s) => s["@type"] === "BlogPosting");
            assert.ok(schema, `${context}: missing BlogPosting`);
            assert.equal(schema.headline, article.title);
            assert.equal(schema.datePublished, article.publishedAt);
            assert.equal(schema.dateModified, article.updatedAt);
            assert.ok(schema.author?.name, `${context}: missing author`);
            assert.equal(meta("property", "article:published_time"), article.publishedAt);
            assert.equal(meta("property", "article:modified_time"), article.updatedAt);
            assert.ok(/<article>/.test(html) && html.includes(article.intro.replaceAll("&", "&amp;").replaceAll('"', "&quot;")), `${context}: missing static content`);
            const visibleHtml = decode(html);
            const visibleText = visibleHtml.replace(/<[^>]+>/g, "");
            const checkBlock = (block) => {
                const strings = [block.text, ...(block.items ?? []).filter((item) => typeof item === "string"), ...(block.head ?? []), ...(block.rows ?? []).flat(), ...Object.values(block.children ?? {}).flat()].filter(Boolean);
                // Paragraphs may carry inline links, so compare the words a reader sees.
                for (const text of strings) assert.ok(visibleText.includes(stripInlineLinks(text)), `${context}: missing article text: ${text.slice(0, 70)}`);
            };
            for (const text of article.takeaways) assert.ok(visibleHtml.includes(text), `${context}: missing takeaway`);
            for (const block of article.lead ?? []) checkBlock(block);
            for (const section of article.sections) {
                assert.ok(visibleHtml.includes(section.heading), `${context}: missing heading`);
                section.blocks.forEach(checkBlock);
            }
            for (const item of getJournalImageSrcSet(article.cover).split(", ")) {
                await fs.access(path.join(distDir, item.split(" ")[0]));
            }
            assert.ok(html.includes(`<lastmod>${article.updatedAt}</lastmod>`) || sitemap.includes(`<loc>${canonical[0].href}</loc>\n        <lastmod>${article.updatedAt}</lastmod>`), `${context}: incorrect sitemap lastmod`);
            const image = meta("property", "og:image");
            assert.equal(image, `${SITE_URL}${page.image}`);
            assert.equal(meta("name", "twitter:image"), image);
            await fs.access(path.join(distDir, page.image));
            await fs.access(path.join(distDir, article.cover.src));
            assert.ok(html.includes('aria-label="Related articles"'), `${context}: missing related links`);
        } else {
            for (const article of JOURNAL_ARTICLES) assert.ok(html.includes(getArticlePath(article.slug)), `Blog does not link to ${article.slug}`);
        }
        for (const m of html.matchAll(/href=["'](\/blog\/[^"'#?]*)(?:#[^"']*)?["']/g)) {
            await fs.access(path.join(distDir, decode(m[1]), "index.html"));
        }
    }
    await checkMainPages(distDir);
    for (const page of staticPages.filter((page) => !page.indexable)) {
        const html = await fs.readFile(path.join(distDir, page.path, "index.html"), "utf8");
        assert.ok(/name="robots" content="noindex,follow"/.test(html), `${page.path}: private/utility page lost noindex`);
        assert.ok(!locations.includes(`${SITE_URL}${page.path}`), `${page.path}: utility page in sitemap`);
    }
    console.log(`[seo] ${articlePages.length} articles + blog + main pages: unique metadata, indexing, sitemap, canonical, schema, static content, images and links passed.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) await checkBlogSeo();
