import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
import { checkBlogSeo } from "./check-blog-seo.mjs";
import {
    ABOUT_AUDIENCE,
    ABOUT_EXPERTISE,
    ABOUT_FRICTION_POINTS,
    ABOUT_STORY,
    ABOUT_STUDIO_POINTS,
    ABOUT_VALUES,
    ABOUT_WHY_CUSTOM,
    FOUNDER,
} from "../src/data/aboutPage.js";
import { getJournalImageSrcSet, JOURNAL_ARTICLE_IMAGE_SIZES } from "../src/data/journalImages.js";
import { parseInlineLinks } from "../src/data/inlineLinks.js";
import {
    SITE_IMAGE,
    SITE_IMAGE_ALT,
    SITE_NAME,
    SITE_URL,
    getSchemaForPage,
    faqItems,
    homeContent,
    homePage,
    SITE_EMAIL,
    SOCIAL_LINKS,
    indexablePages,
    notFoundPage,
    staticPages,
} from "../src/seo/siteMetadata.js";
import { SERVICE_DETAIL_PAGES_ENABLED, SERVICE_OFFERINGS, SERVICES_PAGES_ENABLED } from "../src/data/services.js";
import { SERVICE_DETAILS } from "../src/data/serviceDetails.js";
import { SERVICE_JOURNEY, STUDIO_POINTS, TEMPLATE_POINTS } from "../src/data/servicesPage.js";
import { CASE_STUDY_PAGES_ENABLED, PROJECT_METADATA } from "../src/data/projects.js";
import { PROCESS_STAGES } from "../src/data/stages.js";
import { TESTIMONIALS } from "../src/data/testimonials.js";
import { getServicePriceLabel } from "../src/components/estimator/pricingConfig.js";
import {
    ARTICLE_REDIRECTS,
    JOURNAL_ARTICLES,
    JOURNAL_AUTHOR,
    JOURNAL_COPY,
    JOURNAL_PATH,
    formatArticleDate,
    getLatestArticles,
    getArticleBySlug,
    getArticlePath,
    getCategory,
    getSectionId,
    getRelatedArticles,
} from "../src/data/journal.js";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, "..");
const distDir = path.join(projectRoot, "dist");
const docsDir = path.resolve(projectRoot, "..", "docs");
const cnamePath = path.join(projectRoot, "CNAME");

function escapeHtml(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function upsertTag(html, pattern, tag) {
    if (pattern.test(html)) {
        return html.replace(pattern, tag);
    }

    return html.replace("</head>", `    ${tag}\n    </head>`);
}

function removeTag(html, pattern) {
    return html.replace(pattern, "");
}

function upsertMetaByName(html, name, content) {
    const tag = `<meta name="${name}" content="${escapeHtml(content)}" />`;
    const pattern = new RegExp(
        `<meta\\s+[^>]*name=["']${escapeRegex(name)}["'][^>]*>`,
        "i",
    );

    return upsertTag(html, pattern, tag);
}

function upsertMetaByProperty(html, property, content) {
    const tag = `<meta property="${property}" content="${escapeHtml(content)}" />`;
    const pattern = new RegExp(
        `<meta\\s+[^>]*property=["']${escapeRegex(property)}["'][^>]*>`,
        "i",
    );

    return upsertTag(html, pattern, tag);
}

function upsertLink(html, rel, href, extraAttributes = "") {
    const suffix = extraAttributes ? ` ${extraAttributes}` : "";
    const tag = `<link rel="${rel}" href="${escapeHtml(href)}"${suffix} />`;
    const pattern = new RegExp(
        `<link\\s+[^>]*rel=["']${escapeRegex(rel)}["'][^>]*>`,
        "i",
    );

    return upsertTag(html, pattern, tag);
}

function replaceTitle(html, title) {
    return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
}

function replaceSchemaScript(html, schema) {
    const payload = JSON.stringify(
        {
            "@context": "https://schema.org",
            "@graph": Array.isArray(schema) ? schema : [schema],
        },
        null,
        0,
    );
    const safePayload = payload.replaceAll("</script>", "<\\/script>");
    const tag = `<script type="application/ld+json" data-route-schema="true">${safePayload}</script>`;

    return upsertTag(
        html,
        /<script\s+type="application\/ld\+json"\s+data-route-schema="true">[\s\S]*?<\/script>/i,
        tag,
    );
}

function renderLink(href, label) {
    return `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
}

function renderFaqAnswer(item) {
    if (item.answer) {
        return escapeHtml(item.answer);
    }

    return `${escapeHtml(item.answerBeforeEstimator ?? "")}${renderLink(
        "/#estimator",
        item.estimatorLabel,
    )}${escapeHtml(item.answerAfterEstimator ?? "")}`;
}

function renderSiteNavigation() {
    return `<header>
    <a href="/" aria-label="Dashly Studio home">Dashly Studio</a>
    <nav aria-label="Primary">
        ${renderLink("/#work", "Work")}
        ${renderLink("/about/", "About")}
        ${SERVICES_PAGES_ENABLED ? renderLink("/services/", "Services") : ""}
        ${renderLink("/#stages", "Process")}
        ${renderLink("/#faq", "FAQ")}
        ${renderLink("/#contact", "Contact")}
    </nav>
</header>`;
}

function renderSiteFooter() {
    return `<footer>
    <p>Dashly Studio — web design and development studio based in Aberdeen, Scotland, serving businesses across the UK.</p>
    <nav aria-label="Footer navigation">
        ${renderLink("/#work", "Work")}
        ${renderLink("/about/", "About")}
        ${SERVICES_PAGES_ENABLED ? renderLink("/services/", "Services") : ""}
        ${renderLink("/#stages", "Process")}
        ${renderLink(JOURNAL_PATH, "Blog")}
        ${renderLink("/#faq", "FAQ")}
        ${renderLink("/#contact", "Contact")}
        ${renderLink("/terms/", "Terms and Conditions")}
        ${renderLink("/privacy/", "Privacy Policy")}
    </nav>
    <nav aria-label="Social links">
        ${renderLink(SOCIAL_LINKS[0], "Instagram")}
        ${renderLink(SOCIAL_LINKS[1], "Facebook")}
        ${renderLink(SOCIAL_LINKS[2], "LinkedIn")}
    </nav>
</footer>`;
}

let HOME_PROJECT_ASSETS = new Map();

function renderTestimonials() {
    return TESTIMONIALS.map((item) => {
        const quote = item.quote ? `<blockquote><p>${escapeHtml(item.quote)}</p></blockquote>` : "";
        const author = [item.name, item.role, item.source].filter(Boolean).join(" · ");

        return `<figure><p>Rated ${item.rating} out of 5</p>${quote}<figcaption>${escapeHtml(author)}</figcaption></figure>`;
    }).join("\n");
}

function renderList(points) {
    return `<ul>${points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>`;
}

function renderHomeFallback() {
    const services = SERVICE_OFFERINGS.map(
        (service) => `<li><h3>${escapeHtml(service.label)}</h3><p>${escapeHtml(getServicePriceLabel(service))}</p><p>${escapeHtml(service.description)}</p></li>`,
    ).join("\n");
    const projects = PROJECT_METADATA.map(
        (project) => {
            const imageSrc = HOME_PROJECT_ASSETS.get(project.id);
            const image = imageSrc
                ? `<img src="${escapeHtml(imageSrc)}" alt="${escapeHtml(project.imageAlt)}" width="${project.width}" height="${project.height}" loading="lazy" decoding="async" />`
                : "";

            return `<article>${image}<h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p><p>${renderLink(project.href, `View ${project.title}`)}</p></article>`;
        },
    ).join("\n");
    const stages = PROCESS_STAGES.map(
        (stage, index) =>
            `<li><article><p>Stage ${index + 1}</p><h3>${escapeHtml(stage.title)}</h3><p>${escapeHtml(stage.description)}</p></article></li>`,
    ).join("\n");
    const testimonials = renderTestimonials();
    const articles = getLatestArticles().map(
        (article) =>
            `<li><h3>${renderLink(getArticlePath(article.slug), article.title)}</h3><p>${escapeHtml(article.listingExcerpt)}</p></li>`,
    ).join("\n");
    const faq = faqItems
        .map(
            (item) => `<article><h3>${escapeHtml(item.question)}</h3><details><summary>Show answer</summary><p>${renderFaqAnswer(item)}</p></details></article>`,
        )
        .join("\n");

    return `<main id="main-content" tabindex="-1">
    <section aria-labelledby="hero-title">
        <h1 id="hero-title">${homeContent.heroTitleLines.map(escapeHtml).join(" ")}</h1>
        <p>${escapeHtml(homeContent.heroSubtitle)}</p>
        <p>Based in Aberdeen</p>
        <p>Working UK-wide</p>
        <p>${renderLink("/#contact", "Start a project conversation")}</p>
    </section>
    <section id="work" aria-labelledby="work-title">
        <h2 id="work-title">Selected work</h2>
        <p>Examples of custom websites and digital experiences created by Dashly Studio.</p>
        <div>${projects}</div>
    </section>
    <section id="packages" aria-labelledby="services-title">
        <h2 id="services-title">The websites we build</h2>
        <ul>${services}</ul>
        <p>${renderLink("/#contact", "Tell us about your project")}</p>
    </section>
    <section id="stages" aria-labelledby="stages-title">
        <h2 id="stages-title">How we make it work</h2>
        <p>From strategy to development, every step is shaped around your business and its goals.</p>
        <ol>${stages}</ol>
    </section>
    <section id="testimonials" aria-labelledby="testimonials-title">
        <h2 id="testimonials-title">Kind words from the people we build for</h2>
        ${testimonials}
    </section>
    <section aria-labelledby="home-journal-title">
        <h2 id="home-journal-title">Blog &amp; insights</h2>
        <p>Ideas and practical advice for a better business website.</p>
        <ul>${articles}</ul>
        <p>${renderLink(JOURNAL_PATH, "View all articles")}</p>
    </section>
    <section id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Frequently asked questions</h2>
        ${faq}
    </section>
    <section id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Have a project in mind?</h2>
        <p>Contact Dashly Studio at ${renderLink(`mailto:${SITE_EMAIL}`, SITE_EMAIL)}.</p>
    </section>
</main>`;
}

function renderServicesFallback() {
    const services = SERVICE_OFFERINGS.map(
        (service) =>
            `<li><h3>${SERVICE_DETAIL_PAGES_ENABLED ? renderLink(`/services/${service.slug}/`, service.label) : escapeHtml(service.label)}</h3><p>${escapeHtml(SERVICE_DETAILS[service.id].detail)}</p><p>${escapeHtml(getServicePriceLabel(service))}</p></li>`,
    ).join("\n");
    const steps = SERVICE_JOURNEY.map(
        (step) => `<li><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.description)}</p></li>`,
    ).join("\n");

    return `<main id="main-content" tabindex="-1">
    <section><p>Need a website? We got you.</p><h1>Custom websites built around your business, from a single page to a full online shop.</h1><p>${renderLink("/#contact", "Let’s make yours")}</p></section>
    <section id="services-overview"><h2>Pick your kind of website</h2><p>All custom-coded around your business.</p><ol>${services}</ol><p>Not sure which one fits? ${renderLink("/#estimator", "Take the price quiz")} or ${renderLink("/#contact", "Ask us a question")}.</p></section>
    <section id="how-we-work"><h2>From first idea to live website.</h2><p>Four clear steps, with you involved at every stage.</p><ol>${steps}</ol></section>
    <section><h2>Outgrown your template?</h2><p>A template gets you online. A custom build is shaped by your products, your customers and where you want to grow, not the other way round.</p><h3>A template or generic builder</h3>${renderList(TEMPLATE_POINTS)}<h3>Dashly Studio</h3>${renderList(STUDIO_POINTS)}${CASE_STUDY_PAGES_ENABLED ? `<p>${renderLink("/work/sowhite/", "SoWhite online store: case study")}</p>` : ""}</section>
</main>`;
}

function renderAboutFallback() {
    const cards = (items) => items
        .map((item) => `<li><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></li>`)
        .join("\n");

    return `<main id="main-content" tabindex="-1">
    <section><p>Web design studio</p><h1>The story behind Dashly Studio</h1><p>Based in Aberdeen, Scotland</p></section>
    <section><h2>The expertise behind Dashly Studio.</h2><p>${escapeHtml(ABOUT_STORY)}</p><p>${renderLink(FOUNDER.linkedin, FOUNDER.name)}, ${escapeHtml(FOUNDER.role)}</p></section>
    <section><h2>Our values</h2><ul>${cards(ABOUT_VALUES)}</ul></section>
    <section><h2>Why choose custom development?</h2><p>${escapeHtml(ABOUT_WHY_CUSTOM)}</p><h3>Common challenges</h3>${renderList(ABOUT_FRICTION_POINTS)}<h3>Working with Dashly</h3>${renderList(ABOUT_STUDIO_POINTS)}<p>${renderLink("/#contact", "Let’s talk about your website")}</p></section>
    <section><h2>Trusted by businesses like yours</h2>${renderTestimonials()}</section>
    <section><h2>Our expertise</h2><h3>Websites</h3>${renderList(SERVICE_OFFERINGS.map((service) => service.label))}<h3>Design</h3>${renderList(ABOUT_EXPERTISE.design)}<h3>Development</h3>${renderList(ABOUT_EXPERTISE.development)}<h3>Launch &amp; growth</h3>${renderList(ABOUT_EXPERTISE.launch)}${SERVICES_PAGES_ENABLED ? `<p>${renderLink("/services/", "Explore Services")}</p>` : ""}</section>
    <section><h2>Who we build for</h2><ul>${cards(ABOUT_AUDIENCE)}</ul></section>
    <section><h2>Have a project in mind?</h2><p>Contact Dashly Studio at ${renderLink(`mailto:${SITE_EMAIL}`, SITE_EMAIL)}.</p></section>
</main>`;
}

function renderServiceDetailFallback(page) {
    const service = SERVICE_OFFERINGS.find((item) => item.id === page.serviceId);
    const detail = SERVICE_DETAILS[page.serviceId];

    return `<main id="main-content" tabindex="-1">
    <p>${renderLink("/services/", "All services")}</p>
    <h1>${escapeHtml(service.label)}</h1>
    <p>${escapeHtml(detail.heading)}</p>
    <p>${escapeHtml(detail.detail)}</p>
    <h2>What’s included</h2>
    <ul>${detail.includes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    <p>${escapeHtml(detail.ideal)}</p>
    <p>${renderLink("/#contact", "Discuss your project")}</p>
</main>`;
}

function renderLegalFallback(page) {
    const isPrivacy = page.key === "privacy";
    const sections = isPrivacy
        ? `<section><h2>Privacy at Dashly Studio</h2><p>We collect the details you provide in an enquiry, such as your name, email address, project requirements, budget and timeline, to respond to you and prepare an estimate.</p><p>We use GitHub Pages for hosting, EmailJS and Zoho for enquiries and email, and Cloudflare and Telegram for our chat assistant, which also answers on Instagram. Google Analytics 4 and Microsoft Clarity load only with analytics consent, and advertising measurement by Google Ads and the Meta Pixel is allowed only with advertising consent. Some providers process information outside the United Kingdom.</p><p>We store your cookie consent choice in your browser&apos;s local storage so the website can remember it. Video and WebGL visual assets run in your browser and do not add a separate tracking provider.</p><p>Dashly Studio is the data controller for personal information processed through this website. You can contact us to ask about your information, request corrections or discuss how it is used. You can also ask us to delete it or object to its use. To complain, email ${renderLink(`mailto:${SITE_EMAIL}`, SITE_EMAIL)}; we acknowledge complaints within 30 days. You can also complain to the UK data protection regulator, the Information Commission (ICO).</p></section>`
        : `<section><h2>Using this website</h2><p>These Terms govern your use of the Dashly Studio website. Project services, scope and deliverables are agreed separately in a proposal, quotation, statement of work or contract.</p><h2>Estimates and enquiries</h2><p>Any website estimate is indicative only and does not create a contract. Final scope, pricing and timing are confirmed separately in writing.</p><h2>Privacy</h2><p>Please also review our ${renderLink("/privacy/", "Privacy Policy")}.</p><h2>Contact</h2><p>For questions about these Terms, contact ${renderLink(`mailto:${SITE_EMAIL}`, SITE_EMAIL)}.</p></section>`;

    return `<main id="main-content" tabindex="-1">
    <h1>${escapeHtml(isPrivacy ? "Privacy Policy" : "Terms and Conditions")}</h1>
    <p>Last updated: ${isPrivacy ? "19 December 2026" : "19 December 2026"}</p>
    ${sections}
    <p>${renderLink("/", "Return to the Dashly Studio homepage")}</p>
</main>`;
}

/** A paragraph with its `[words](/path/)` links as real anchors. */
function renderInlineText(text) {
    return parseInlineLinks(text)
        .map((segment) => (segment.href ? renderLink(segment.href, segment.text) : escapeHtml(segment.text)))
        .join("");
}

function renderJournalBlock(block) {
    switch (block.type) {
        case "p":
            return `<p>${renderInlineText(block.text)}</p>`;
        case "h3":
            return `<h3>${escapeHtml(block.text)}</h3>`;
        case "list": {
            const tag = block.ordered ? "ol" : "ul";
            const items = block.items
                .map((item, index) => {
                    const children = block.children?.[index];
                    const nested = children?.length
                        ? `<ul>${children.map((child) => `<li>${escapeHtml(child)}</li>`).join("")}</ul>`
                        : "";
                    return `<li>${escapeHtml(item)}${nested}</li>`;
                })
                .join("");
            return `<${tag}>${items}</${tag}>`;
        }
        case "quote":
            return `<blockquote><p>${escapeHtml(block.text)}</p></blockquote>`;
        case "image":
            return `<p>${escapeHtml(block.caption)}</p>`;
        case "links":
            return `<p>${escapeHtml(block.label)}: ${block.items
                .map((item) => renderLink(item.href, item.label))
                .join("; ")}</p>`;
        case "table": {
            const head = block.head
                .map((cell) => `<th scope="col">${escapeHtml(cell)}</th>`)
                .join("");
            const rows = block.rows
                .map(
                    (row) =>
                        `<tr>${row
                            .map((cell, index) =>
                                index === 0
                                    ? `<th scope="row">${escapeHtml(cell)}</th>`
                                    : `<td>${escapeHtml(cell)}</td>`,
                            )
                            .join("")}</tr>`,
                )
                .join("");
            return `<table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>`;
        }
        case "code":
            return `<pre><code>${escapeHtml(block.code)}</code></pre>`;
        default:
            return `<p>${escapeHtml(block.text)}</p>`;
    }
}

function renderJournalFallback() {
    const articles = JOURNAL_ARTICLES.map(
        (article) =>
            `<article><h2>${renderLink(getArticlePath(article.slug), article.title)}</h2><p>${escapeHtml(getCategory(article.category)?.label ?? "")} · ${escapeHtml(formatArticleDate(article.publishedAt))} · ${article.readingMinutes} min read</p><p>${escapeHtml(article.listingExcerpt)}</p></article>`,
    ).join("\n");

    return `<main id="main-content" tabindex="-1">
    <h1>${escapeHtml(JOURNAL_COPY.titleLines.join(" "))}</h1>
    <p>${escapeHtml(JOURNAL_COPY.intro)}</p>
    ${articles}
</main>`;
}

function renderArticleFallback(page) {
    const article = getArticleBySlug(page.slug);
    const category = getCategory(article.category)?.label ?? "";
    const sections = article.sections
        .map(
            (section) =>
                `<section id="${escapeHtml(getSectionId(section.heading))}"><h2>${escapeHtml(section.heading)}</h2>${section.blocks.map(renderJournalBlock).join("")}</section>`,
        )
        .join("\n");
    const takeaways = article.takeaways.length
        ? `<aside aria-label="Key takeaways"><p>Key takeaways</p><ul>${article.takeaways.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></aside>`
        : "";
    const lead = (article.lead ?? []).map(renderJournalBlock).join("");
    const cover = article.cover?.src
        ? `<img src="${escapeHtml(article.cover.src)}" srcset="${escapeHtml(getJournalImageSrcSet(article.cover))}" sizes="${escapeHtml(JOURNAL_ARTICLE_IMAGE_SIZES)}" alt="${escapeHtml(article.cover.alt ?? "")}" width="${article.cover.width}" height="${article.cover.height}" loading="eager" fetchpriority="high" decoding="async" />`
        : "";
    const related = getRelatedArticles(article)
        .map((item) => `<li>${renderLink(getArticlePath(item.slug), item.title)}</li>`)
        .join("");

    return `<main id="main-content" tabindex="-1">
    <nav aria-label="Breadcrumb">${renderLink("/", "Home")} / ${renderLink(JOURNAL_PATH, "Blog")} / ${escapeHtml(category)}</nav>
    <article>
        <header>
            <p>${escapeHtml(category)}</p>
            <h1>${escapeHtml(article.title)}</h1>
            <p>Published <time datetime="${article.publishedAt}">${escapeHtml(formatArticleDate(article.publishedAt))}</time> · Updated <time datetime="${article.updatedAt}">${escapeHtml(formatArticleDate(article.updatedAt))}</time> · ${article.readingMinutes} min read</p>
        </header>
        ${cover}
        ${takeaways}
        <p>${escapeHtml(article.intro)}</p>
        ${lead}
        ${sections}
    </article>
    <section aria-label="Related articles"><h2>Related articles</h2><ul>${related}</ul></section>
    <nav aria-label="Website services and next steps">${SERVICES_PAGES_ENABLED ? '<a href="/services/">Website design and development services</a> · ' : ""}<a href="/#work">Explore our work</a> · <a href="/#estimator">Price Estimator</a> · <a href="/#contact">Get a free website review</a></nav>
    <p>${renderLink(JOURNAL_PATH, "Back to the blog")}</p>
</main>`;
}

function renderThankYouFallback() {
    return `<main id="main-content" tabindex="-1">
    <h1>Thank you!</h1>
    <p>Your enquiry is on its way. We will reply within one working day with the best next step for your project.</p>
    <p>${renderLink("/#work", "See our work")}</p>
    <p>${renderLink("/", "Back to homepage")}</p>
</main>`;
}

function renderNotFoundFallback() {
    return `<main class="not-found-page" id="main-content" tabindex="-1">
    <div class="not-found-page__inner">
        <div class="not-found-page__copy">
            <p class="not-found-page__eyebrow">404</p>
            <h1>Page not found</h1>
            <p>This page took a wrong turn. Let’s get you back to the studio.</p>
            <a class="not-found-page__action" href="/">Back to homepage <span aria-hidden="true">↗</span></a>
        </div>
    </div>
</main>`;
}

function renderStaticFallback(page) {
    const content = page.key === "home"
        ? renderHomeFallback()
        : page.kind === "services"
            ? renderServicesFallback()
        : page.kind === "service-detail"
            ? renderServiceDetailFallback(page)
        : page.kind === "case-study"
            ? `<main id="main-content"><h1>SoWhite — More Than an Online Store</h1><p>${escapeHtml(page.description)}</p>
                <img width="1200" height="630" src="${page.image}" alt="${escapeHtml(page.imageAlt)}">
                <p>${renderLink("/#contact", "Discuss your project")}</p></main>`
        : page.kind === "about"
            ? renderAboutFallback()
        : page.kind === "journal"
            ? renderJournalFallback()
        : page.kind === "article"
            ? renderArticleFallback(page)
        : page.key === "privacy" || page.key === "terms"
            ? renderLegalFallback(page)
            : page.key === "thankYou"
                ? renderThankYouFallback()
                : renderNotFoundFallback();

    return `<div id="static-page-content"><a class="skip-to-main-content" href="#main-content">Skip to main content</a>${renderSiteNavigation()}${content}${renderSiteFooter()}</div>`;
}

function injectStaticFallback(html, page) {
    const fallback = renderStaticFallback(page);

    return html.replace(
        '<div id="root"></div>',
        `${fallback}\n        <div id="root"></div>`,
    );
}

function renderHtml(baseHtml, page) {
    const absoluteUrl = new URL(page.path, SITE_URL).toString();
    const absoluteImage = new URL(page.image ?? SITE_IMAGE, SITE_URL).toString();
    const imageAlt = page.imageAlt ?? SITE_IMAGE_ALT;
    const isArticle = page.kind === "article";
    const schema = getSchemaForPage(page);
    const isNotFoundPage = page.key === "notFound";
    let html = baseHtml;

    html = replaceTitle(html, page.title);
    html = upsertMetaByName(html, "description", page.description);
    html = upsertMetaByName(html, "robots", page.robots);
    html = upsertMetaByName(html, "author", isArticle ? JOURNAL_AUTHOR.name : SITE_NAME);
    // Landing-page media is not needed on article, legal or utility pages.
    if (page.kind !== "home") {
        html = html.replace(/<link\b[^>]*rel=["']preload["'][^>]*href=["']\/videos\/hero-background-poster\.webp["'][^>]*>\s*/gi, "");
        html = html.replace(/<img\b(?=[^>]*\bid=["']initial-hero-poster["'])[^>]*>\s*/gi, "");
    }
    if (isNotFoundPage) {
        html = removeTag(
            html,
            /<link\s+[^>]*rel=["']canonical["'][^>]*>\s*/i,
        );
        html = removeTag(
            html,
            /<link\s+[^>]*rel=["']alternate["'][^>]*hreflang=["']en-gb["'][^>]*>\s*/i,
        );
        html = removeTag(
            html,
            /<meta\s+[^>]*property=["']og:url["'][^>]*>\s*/i,
        );
    } else {
        html = upsertLink(html, "canonical", absoluteUrl);
        html = upsertTag(
            html,
            /<link\s+[^>]*rel=["']alternate["'][^>]*hreflang=["']en-gb["'][^>]*>/i,
            `<link rel="alternate" hreflang="en-gb" href="${escapeHtml(absoluteUrl)}" />`,
        );
    }
    html = upsertMetaByProperty(html, "og:locale", "en_GB");
    html = upsertMetaByProperty(html, "og:type", isArticle ? "article" : "website");
    if (isArticle) {
        html = upsertMetaByProperty(html, "article:published_time", page.publishedAt);
        html = upsertMetaByProperty(html, "article:modified_time", page.updatedAt);
    }
    html = upsertMetaByProperty(html, "og:site_name", SITE_NAME);
    html = upsertMetaByProperty(html, "og:title", page.title);
    html = upsertMetaByProperty(html, "og:description", page.description);
    if (!isNotFoundPage) {
        html = upsertMetaByProperty(html, "og:url", absoluteUrl);
    }
    html = upsertMetaByProperty(html, "og:image", absoluteImage);
    html = upsertMetaByProperty(html, "og:image:type", "image/jpeg");
    html = upsertMetaByProperty(html, "og:image:alt", imageAlt);
    html = upsertMetaByProperty(html, "og:image:width", String(page.imageWidth ?? 1200));
    html = upsertMetaByProperty(html, "og:image:height", String(page.imageHeight ?? 630));
    html = upsertMetaByName(html, "twitter:card", "summary_large_image");
    html = upsertMetaByName(html, "twitter:title", page.title);
    html = upsertMetaByName(html, "twitter:description", page.description);
    html = upsertMetaByName(html, "twitter:image", absoluteImage);
    html = upsertMetaByName(html, "twitter:image:alt", imageAlt);
    html = replaceSchemaScript(html, schema);
    html = injectStaticFallback(html, page);

    return html;
}

function createCrcTable() {
    const table = new Uint32Array(256);

    for (let index = 0; index < 256; index += 1) {
        let value = index;

        for (let bit = 0; bit < 8; bit += 1) {
            value =
                (value & 1) === 1
                    ? 0xedb88320 ^ (value >>> 1)
                    : value >>> 1;
        }

        table[index] = value >>> 0;
    }

    return table;
}

const crcTable = createCrcTable();

function crc32(buffer) {
    let value = 0xffffffff;

    for (const byte of buffer) {
        value = crcTable[(value ^ byte) & 0xff] ^ (value >>> 8);
    }

    return (value ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
    const typeBuffer = Buffer.from(type);
    const lengthBuffer = Buffer.alloc(4);
    lengthBuffer.writeUInt32BE(data.length, 0);

    const crcBuffer = Buffer.alloc(4);
    crcBuffer.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);

    return Buffer.concat([lengthBuffer, typeBuffer, data, crcBuffer]);
}

function setPixel(pixels, width, x, y, color) {
    if (x < 0 || y < 0 || x >= width) {
        return;
    }

    const offset = (y * width + x) * 4;
    pixels[offset] = color[0];
    pixels[offset + 1] = color[1];
    pixels[offset + 2] = color[2];
    pixels[offset + 3] = color[3];
}

function fillRect(pixels, width, height, x, y, rectWidth, rectHeight, color) {
    const endX = Math.min(width, x + rectWidth);
    const endY = Math.min(height, y + rectHeight);

    for (let row = Math.max(0, y); row < endY; row += 1) {
        for (let column = Math.max(0, x); column < endX; column += 1) {
            setPixel(pixels, width, column, row, color);
        }
    }
}

function createOgImageBuffer() {
    const width = 1200;
    const height = 630;
    const pixels = Buffer.alloc(width * height * 4);
    const colors = {
        background: [246, 246, 246, 255],
        card: [255, 255, 255, 255],
        border: [221, 232, 236, 255],
        dark: [36, 36, 36, 255],
        accent: [142, 220, 255, 255],
        muted: [79, 90, 94, 255],
        subtle: [233, 239, 242, 255],
    };

    fillRect(pixels, width, height, 0, 0, width, height, colors.background);
    fillRect(pixels, width, height, 58, 58, 1084, 514, colors.card);
    fillRect(pixels, width, height, 58, 58, 1084, 4, colors.border);
    fillRect(pixels, width, height, 58, 568, 1084, 4, colors.border);
    fillRect(pixels, width, height, 58, 58, 4, 514, colors.border);
    fillRect(pixels, width, height, 1138, 58, 4, 514, colors.border);

    fillRect(pixels, width, height, 92, 92, 210, 46, colors.dark);
    fillRect(pixels, width, height, 92, 210, 470, 26, colors.dark);
    fillRect(pixels, width, height, 92, 254, 610, 26, colors.dark);
    fillRect(pixels, width, height, 92, 298, 520, 26, colors.accent);
    fillRect(pixels, width, height, 92, 360, 760, 16, colors.muted);
    fillRect(pixels, width, height, 92, 392, 620, 16, colors.muted);
    fillRect(pixels, width, height, 92, 462, 320, 56, colors.accent);

    fillRect(pixels, width, height, 790, 146, 250, 150, colors.subtle);
    fillRect(pixels, width, height, 820, 180, 190, 18, colors.dark);
    fillRect(pixels, width, height, 820, 216, 150, 14, colors.muted);
    fillRect(pixels, width, height, 820, 246, 120, 14, colors.muted);
    fillRect(pixels, width, height, 790, 330, 250, 150, colors.subtle);
    fillRect(pixels, width, height, 820, 364, 140, 18, colors.dark);
    fillRect(pixels, width, height, 820, 400, 165, 14, colors.muted);
    fillRect(pixels, width, height, 820, 430, 110, 14, colors.accent);

    const rawRows = [];

    for (let row = 0; row < height; row += 1) {
        const start = row * width * 4;
        const end = start + width * 4;
        rawRows.push(Buffer.from([0]));
        rawRows.push(pixels.subarray(start, end));
    }

    const rawData = Buffer.concat(rawRows);
    const compressed = zlib.deflateSync(rawData);
    const header = Buffer.from([
        0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    ]);
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(width, 0);
    ihdr.writeUInt32BE(height, 4);
    ihdr[8] = 8;
    ihdr[9] = 6;
    ihdr[10] = 0;
    ihdr[11] = 0;
    ihdr[12] = 0;

    return Buffer.concat([
        header,
        pngChunk("IHDR", ihdr),
        pngChunk("IDAT", compressed),
        pngChunk("IEND", Buffer.alloc(0)),
    ]);
}

async function ensureOgImage() {
    const outputPath = path.join(distDir, path.basename(SITE_IMAGE));

    try {
        // Prefer a static file copied from /public during the Vite build.
        await fs.access(outputPath);
        return;
    } catch {
        await fs.writeFile(outputPath, createOgImageBuffer());
    }
}

async function resolveHomeProjectAssets() {
    const assetDirectory = path.join(distDir, "assets");
    const files = await fs.readdir(assetDirectory);

    HOME_PROJECT_ASSETS = new Map(
        PROJECT_METADATA.map((project) => {
            const filename = files.find(
                (file) =>
                    file.startsWith(`${project.assetBase}-`) &&
                    /\.(avif|webp|png|jpe?g)$/i.test(file),
            );

            return [project.id, filename ? `/assets/${filename}` : null];
        }),
    );
}

async function writeStaticPages(baseHtml) {
    for (const page of staticPages) {
        const html = renderHtml(baseHtml, page);

        if (page.path === homePage.path) {
            await fs.writeFile(path.join(distDir, "index.html"), html);
            continue;
        }

        const relativePath = page.path.replace(/^\/|\/$/g, "");
        const outputDir = path.join(distDir, relativePath);
        await fs.mkdir(outputDir, { recursive: true });
        await fs.writeFile(path.join(outputDir, "index.html"), html);
    }

    const notFoundHtml = renderHtml(baseHtml, notFoundPage);
    await fs.writeFile(path.join(distDir, "404.html"), notFoundHtml);
}

// GitHub Pages cannot send a 301, so each renamed article keeps a small page at
// its old address: an instant meta refresh, which Google treats as a permanent
// redirect, plus a canonical pointing at the new address.
async function writeRedirectPages() {
    for (const [from, to] of Object.entries(ARTICLE_REDIRECTS)) {
        const target = `${SITE_URL}${getArticlePath(to)}`;
        const outputDir = path.join(distDir, getArticlePath(from));
        const html = `<!doctype html>
<html lang="en-GB">
    <head>
        <meta charset="UTF-8" />
        <title>This page has moved | ${SITE_NAME}</title>
        <meta http-equiv="refresh" content="0; url=${target}" />
        <link rel="canonical" href="${target}" />
    </head>
    <body>
        <p>This page has moved to ${renderLink(target, target)}.</p>
    </body>
</html>
`;

        await fs.mkdir(outputDir, { recursive: true });
        await fs.writeFile(path.join(outputDir, "index.html"), html);
    }
}

async function writeRobotsAndSitemap() {
    const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
    const sitemapEntries = indexablePages
        .map(
            (page) =>
                `    <url>\n        <loc>${SITE_URL}${page.path}</loc>${
                    page.updatedAt
                        ? `\n        <lastmod>${page.updatedAt}</lastmod>`
                        : ""
                }\n    </url>`,
        )
        .join("\n");
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;

    await fs.writeFile(path.join(distDir, "robots.txt"), robots);
    await fs.writeFile(path.join(distDir, "sitemap.xml"), sitemap);
}

async function ensureCnameAndNoJekyll() {
    try {
        const cname = await fs.readFile(cnamePath, "utf8");
        await fs.writeFile(path.join(distDir, "CNAME"), cname);
    } catch {
        // No custom domain file in the app root.
    }

    await fs.writeFile(path.join(distDir, ".nojekyll"), "");
}

async function syncDocsFolder() {
    // The repo-root /docs folder IS the production site: GitHub Pages serves
    // main -> /docs. Building on a redesign branch would otherwise wipe and
    // regenerate it, making it far too easy to commit a half-finished redesign
    // onto main by accident.
    //
    // Default behaviour is unchanged. Set DASHLY_SKIP_DOCS_SYNC=1 (or use
    // `npm run build:preview`) to build into dist/ only and leave /docs alone.
    if (process.env.DASHLY_SKIP_DOCS_SYNC === "1") {
        console.log(
            "[postbuild] DASHLY_SKIP_DOCS_SYNC=1 — leaving /docs untouched; output is in dist/ only.",
        );
        return;
    }

    await fs.rm(docsDir, { recursive: true, force: true });
    await fs.cp(distDir, docsDir, { recursive: true });
}

// Screens the About page also shows (Capabilities.jsx), so they always ship.
const SHARED_CASE_STUDY_IMAGES = new Set(["checkout.webp", "editor.webp"]);

/** Unpublished case studies must not leave their screenshots on the site. */
async function removeUnpublishedCaseStudyImages() {
    if (CASE_STUDY_PAGES_ENABLED) return;

    const imagesDir = path.join(distDir, "work", "sowhite");
    for (const file of await fs.readdir(imagesDir)) {
        if (!SHARED_CASE_STUDY_IMAGES.has(file)) await fs.rm(path.join(imagesDir, file));
    }
}

async function main() {
    const baseHtml = await fs.readFile(path.join(distDir, "index.html"), "utf8");

    await removeUnpublishedCaseStudyImages();

    await ensureOgImage();
    await resolveHomeProjectAssets();
    await writeStaticPages(baseHtml);
    await writeRedirectPages();
    await writeRobotsAndSitemap();
    await ensureCnameAndNoJekyll();
    await checkBlogSeo(distDir);
    await syncDocsFolder();
}

await main();
