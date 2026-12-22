import {
    JOURNAL_ARTICLES,
    JOURNAL_AUTHOR,
    JOURNAL_COPY,
    JOURNAL_IS_PLACEHOLDER,
    JOURNAL_PATH,
    getArticlePath,
    getCategory,
} from "../data/journal.js";
import { FOUNDER } from "../data/aboutPage.js";
import { CASE_STUDY_PAGES_ENABLED } from "../data/projects.js";
import { SERVICE_DETAIL_PAGES_ENABLED, SERVICE_OFFERINGS, SERVICES_PAGES_ENABLED } from "../data/services.js";
import { getServiceBasePrice } from "../components/estimator/pricingConfig.js";

export const SITE_URL = "https://dashly.studio";
export const SITE_NAME = "Dashly Studio";
export const SITE_EMAIL = "hello@dashly.studio";
export const SITE_IMAGE = "/og-image.jpg";
export const SITE_IMAGE_ALT =
    "Dashly Studio website design preview, based in Aberdeen, Scotland and serving businesses across the UK";
export const PAGE_ROBOTS_INDEX =
    "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1";
export const PAGE_ROBOTS_NOINDEX = "noindex,follow";

// Keep these URLs as the single source for structured data and the visible
// footer links. They are intentionally the exact production URLs used by the
// site.
export const SOCIAL_LINKS = [
    "https://www.instagram.com/dashly__studio",
    "https://www.facebook.com/dashly.studio/",
    "https://www.linkedin.com/company/dashly-studio/",
    // Structured data only: the visible links use the three entries above.
    "https://clutch.co/profile/dashly-studio",
];

export const faqItems = [
    { question: "How long will my project take?", answer: "Most projects take one to three months, depending on the scope, complexity, and how quickly feedback and content are provided. We’ll confirm a clear timeline before work begins." },
    { question: "How much will my website cost?", answerBeforeEstimator: "Website costs depend on the scope, number of pages and features you need. Use our ", estimatorLabel: "Price Estimator", answerAfterEstimator: " to answer four quick questions and get an initial estimate for your project." },
    { question: "Why custom code instead of a template or Shopify?", answer: "A template or Shopify is fine for a simple shop. But if your business needs something of its own, such as special offers, trade prices, a large catalogue or features that standard tools don’t have, a template starts to hold you back. A custom website is built around how your business works, so it can grow with you: new features are added when you need them, without workarounds or extra paid apps." },
    { question: "How do payments work, and do I own the website?", answer: "You get a fixed quote before work begins, so the price only changes if the scope does. Payment is split into two parts: 50% to start and 50% at launch. Once the final payment is made, the code, content and data are yours, with no platform lock-in and no monthly licence." },
    { question: "What happens after launch?", answer: "Every website comes with two weeks of free fixes after launch. After that, you can choose an optional monthly care plan for hosting, updates, backups, monitoring and small changes, or simply get in touch when you need something." },
    { question: "Can you move my site from WooCommerce or Shopify without losing Google rankings?", answer: "Yes. We map every old page to its new address with redirects, keep or improve page titles and descriptions, and check Google Search Console after launch. No one can guarantee rankings, but a careful migration protects the visibility you have already earned." },
];

export const homeContent = {
    // "for UK companies" is joined by non-breaking spaces (\u00A0) so it
    // always moves to a new line as one phrase; everything else still wraps
    // naturally with the width.
    heroSubtitle: "From advanced e-commerce features to smart integrations and automation,\nwe build the functionality you need to increase sales, save time and grow.",
    // Shorter subtitle shown on phones only (below 480px); the full one above
    // stays for tablet, laptop and the SEO description.
    heroSubtitleShort: "Custom functionality to increase sales and simplify daily operations.",
    heroTitleLines: ["We build custom websites", "For business"],
    packagesIntro: "Choose the type of website you need, then move into a build that is designed to rank, load quickly, and turn visits into enquiries.",
    stagesIntro: "A clear process keeps your website project moving from planning to launch without guesswork, missed pages, or weak structure.",
    faqIntro: "These are the questions we hear most often from small businesses planning a new website, landing page, or redesign.",
};

const serviceAreas = [
    { "@type": "City", name: "Aberdeen" },
    { "@type": "AdministrativeArea", name: "Scotland" },
    { "@type": "Country", name: "United Kingdom" },
];

export const homePage = {
    key: "home", kind: "home", path: "/",
    title: "Custom Web Design & Development UK | Dashly Studio",
    description: "Scotland-based studio building custom websites for UK businesses. E-commerce features, integrations and automation that help you sell more and save time.",
    robots: PAGE_ROBOTS_INDEX, indexable: true,
};

export const servicesPage = {
    key: "services", kind: "services", path: "/services/",
    title: "Custom Website & E-commerce Services UK | Dashly Studio",
    description: "Custom e-commerce, business and catalogue websites and web apps for UK product businesses. See what each service does and its starting price.",
    robots: PAGE_ROBOTS_INDEX, indexable: true,
};

export const serviceDetailPages = SERVICE_OFFERINGS.map((service) => ({
    key: `service:${service.id}`,
    kind: "service-detail",
    path: `/services/${service.slug}/`,
    serviceId: service.id,
    title: `${service.label} | Dashly Studio`,
    description: service.description,
    robots: PAGE_ROBOTS_NOINDEX,
    indexable: false,
}));

export const legalPages = {
    privacy: { key: "privacy", kind: "legal", path: "/privacy/", title: "Privacy Policy | Dashly Studio", description: "Privacy policy for Dashly Studio, a web design and website development studio based in Aberdeen, Scotland and serving businesses across the UK.", robots: PAGE_ROBOTS_NOINDEX, indexable: false },
    terms: { key: "terms", kind: "legal", path: "/terms/", title: "Terms and Conditions | Dashly Studio", description: "Terms and conditions for Dashly Studio, a web design and website development studio based in Aberdeen, Scotland and serving businesses across the UK.", robots: PAGE_ROBOTS_NOINDEX, indexable: false },
};

export const thankYouPage = {
    key: "thankYou", kind: "utility", path: "/thank-you/",
    title: "Thank You | Dashly Studio",
    description: "Your project enquiry has reached Dashly Studio. We reply to every enquiry within one business day.",
    robots: PAGE_ROBOTS_NOINDEX, indexable: false,
};

export const notFoundPage = {
    key: "notFound", kind: "error", path: "/404.html",
    title: "Page Not Found | Dashly Studio",
    description: "The requested page could not be found on Dashly Studio.",
    robots: PAGE_ROBOTS_NOINDEX, indexable: false,
};

// The journal stays noindex (and out of the sitemap) while its articles are
// placeholder copy. See JOURNAL_IS_PLACEHOLDER in src/data/journal.js.
const JOURNAL_ROBOTS = JOURNAL_IS_PLACEHOLDER
    ? PAGE_ROBOTS_NOINDEX
    : PAGE_ROBOTS_INDEX;

export const journalPage = {
    key: "journal", kind: "journal", path: JOURNAL_PATH,
    title: JOURNAL_COPY.seoTitle,
    description: JOURNAL_COPY.seoDescription,
    updatedAt: JOURNAL_ARTICLES.reduce((latest, article) => article.updatedAt > latest ? article.updatedAt : latest, ""),
    robots: JOURNAL_ROBOTS, indexable: !JOURNAL_IS_PLACEHOLDER,
};

// Each article is shared with its own cover: a 1200x628 JPEG made from the
// cover (public/images/blog/og/<name>.jpg), which every social network reads.
function getArticleSocialImage(article) {
    const name = article.cover?.src?.match(/\/([^/]+)\.webp$/)?.[1];
    return name ? `/images/blog/og/${name}.jpg` : null;
}

export const articlePages = JOURNAL_ARTICLES.map((article) => ({
    key: `article:${article.slug}`, kind: "article", path: getArticlePath(article.slug),
    slug: article.slug,
    title: `${article.seoTitle ?? article.title} | Dashly Studio`,
    description: article.seoDescription,
    robots: JOURNAL_ROBOTS, indexable: !JOURNAL_IS_PLACEHOLDER,
    image: getArticleSocialImage(article),
    imageAlt: article.cover?.alt ?? null,
    imageWidth: 1200,
    imageHeight: 628,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
}));

export const aboutPage = {
    key: "about", kind: "about", path: "/about/",
    title: "About Our Web Design Studio in Aberdeen | Dashly Studio",
    description: "Meet Dashly Studio, an Aberdeen web design and development studio founded by Daria Lysunets, building custom websites for businesses across the UK.",
    robots: PAGE_ROBOTS_INDEX, indexable: true,
};

export const pageMetadata = {
    [aboutPage.key]: aboutPage,
    ...(CASE_STUDY_PAGES_ENABLED
        ? {
              sowhite: {
                  key: "sowhite", kind: "case-study", path: "/work/sowhite/",
                  title: "SoWhite | Custom E-commerce Case Study | Dashly Studio",
                  description: "Explore how Dashly Studio built SoWhite’s oral care platform, from guided product discovery and configurable kits to guest checkout and a tailored Strapi CMS.",
                  image: "/work/sowhite/cover.jpg",
                  imageAlt: "SoWhite’s oral care storefront with a sonic toothbrush and water flosser",
                  robots: PAGE_ROBOTS_INDEX, indexable: true,
              },
          }
        : {}),
    [homePage.key]: homePage,
    ...(SERVICES_PAGES_ENABLED
        ? {
              [servicesPage.key]: servicesPage,
              ...(SERVICE_DETAIL_PAGES_ENABLED
                  ? Object.fromEntries(serviceDetailPages.map((page) => [page.key, page]))
                  : {}),
          }
        : {}),
    [journalPage.key]: journalPage,
    ...Object.fromEntries(articlePages.map((page) => [page.key, page])),
    [legalPages.privacy.key]: legalPages.privacy,
    [legalPages.terms.key]: legalPages.terms,
    [thankYouPage.key]: thankYouPage,
};

export const staticPages = Object.values(pageMetadata);
export const indexablePages = staticPages.filter((page) => page.indexable);

function trimTrailingSlash(value) {
    return value !== "/" && value.endsWith("/") ? value.slice(0, -1) : value;
}

export function normalizePathname(pathname = "/") {
    if (!pathname) return "/";
    let normalized = pathname.replace(/index\.html$/, "");
    if (!normalized.startsWith("/")) normalized = `/${normalized}`;
    return trimTrailingSlash(normalized) || "/";
}

export function getPageMetadataByPath(pathname = "/") {
    const normalizedPath = normalizePathname(pathname);
    return staticPages.find((page) => normalizePathname(page.path) === normalizedPath) ?? null;
}

// The founder, who also writes the blog: one entity, linked by @id.
function getFounderSchema() {
    return {
        "@type": "Person",
        "@id": `${SITE_URL}/#founder`,
        name: FOUNDER.name,
        jobTitle: FOUNDER.role,
        url: `${SITE_URL}${aboutPage.path}`,
        sameAs: [FOUNDER.linkedin],
    };
}

function getBusinessSchema() {
    return {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description: homeContent.heroSubtitle.replace(/\n/g, " "),
        email: SITE_EMAIL,
        logo: `${SITE_URL}/pwa-512.png`,
        founder: getFounderSchema(),
        address: {
            "@type": "PostalAddress",
            addressLocality: "Aberdeen",
            addressCountry: "GB",
        },
        areaServed: serviceAreas,
        knowsAbout: [
            "Web design",
            "Website development",
            "E-commerce website development",
            "Website redesign",
            "Landing page design",
        ],
        sameAs: SOCIAL_LINKS,
    };
}

function getFaqSchema() {
    return {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        url: `${SITE_URL}/#faq`,
        name: "Frequently asked questions",
        mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: [
                    item.answer,
                    item.answerBeforeEstimator,
                    item.estimatorLabel,
                    item.answerAfterEstimator,
                ]
                    .filter(Boolean)
                    .join(""),
            },
        })),
    };
}

function getWebsiteSchema() {
    return {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: "en-GB",
        description: homePage.description,
        publisher: { "@id": `${SITE_URL}/#organization` },
    };
}

export function getHomeSchema() {
    return [
        getWebsiteSchema(),
        getBusinessSchema(),
        getFaqSchema(),
    ];
}

export function getLegalPageSchema(page) {
    return [{ "@type": "WebPage", "@id": `${SITE_URL}${page.path}#webpage`, url: `${SITE_URL}${page.path}`, name: page.title, inLanguage: "en-GB", description: page.description, isPartOf: { "@id": `${SITE_URL}/#website` } }];
}

function getBreadcrumbSchema(page, items) {
    return {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}${page.path}#breadcrumb`,
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${SITE_URL}${item.path}`,
        })),
    };
}

export function getJournalSchema(page) {
    return [
        getWebsiteSchema(),
        getBusinessSchema(),
        {
            "@type": "Blog",
            "@id": `${SITE_URL}${page.path}#blog`,
            url: `${SITE_URL}${page.path}`,
            name: "Dashly Studio Blog",
            inLanguage: "en-GB",
            description: page.description,
            publisher: { "@id": `${SITE_URL}/#organization` },
            blogPost: JOURNAL_ARTICLES.map((article) => ({
                "@type": "BlogPosting",
                "@id": `${SITE_URL}${getArticlePath(article.slug)}#article`,
                headline: article.title,
                url: `${SITE_URL}${getArticlePath(article.slug)}`,
                datePublished: article.publishedAt,
            })),
        },
        getBreadcrumbSchema(page, [
            { name: "Home", path: "/" },
            { name: "Blog", path: JOURNAL_PATH },
        ]),
    ];
}

export function getArticleSchema(page) {
    const article = JOURNAL_ARTICLES.find((item) => item.slug === page.slug);
    if (!article) return [];

    const url = `${SITE_URL}${page.path}`;
    const category = getCategory(article.category);

    return [
        getWebsiteSchema(),
        getBusinessSchema(),
        {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            url,
            mainEntityOfPage: url,
            headline: article.title,
            description: article.seoDescription,
            inLanguage: "en-GB",
            articleSection: category?.label,
            image: page.image ? [`${SITE_URL}${page.image}`] : undefined,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            author: { "@type": "Person", "@id": `${SITE_URL}/#founder`, name: JOURNAL_AUTHOR.name, url: `${SITE_URL}${aboutPage.path}` },
            publisher: { "@id": `${SITE_URL}/#organization` },
            isPartOf: {
                "@type": "Blog",
                "@id": `${SITE_URL}${JOURNAL_PATH}#blog`,
                name: "Dashly Studio Blog",
                url: `${SITE_URL}${JOURNAL_PATH}`,
            },
        },
        getBreadcrumbSchema(page, [
            { name: "Home", path: "/" },
            { name: "Blog", path: JOURNAL_PATH },
            { name: article.title, path: page.path },
        ]),
    ];
}

export function getAboutSchema(page) {
    return [
        getWebsiteSchema(),
        getBusinessSchema(),
        {
            "@type": "AboutPage",
            "@id": `${SITE_URL}${page.path}#webpage`,
            url: `${SITE_URL}${page.path}`,
            name: page.title,
            description: page.description,
            inLanguage: "en-GB",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: { "@id": `${SITE_URL}/#organization` },
            breadcrumb: { "@id": `${SITE_URL}${page.path}#breadcrumb` },
        },
        getBreadcrumbSchema(page, [
            { name: "Home", path: "/" },
            { name: "About", path: page.path },
        ]),
    ];
}

function getServiceSchema(service) {
    const price = getServiceBasePrice(service);

    return {
        "@type": "Service",
        name: service.label,
        serviceType: service.label,
        description: service.description,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "United Kingdom" },
        // The same "from" price the page shows; custom quotes have none.
        ...(price
            ? {
                  offers: {
                      "@type": "Offer",
                      priceSpecification: {
                          "@type": "PriceSpecification",
                          priceCurrency: "GBP",
                          minPrice: price,
                      },
                  },
              }
            : {}),
    };
}

export function getServicesSchema(page) {
    return [
        getWebsiteSchema(),
        getBusinessSchema(),
        {
            "@type": "CollectionPage",
            "@id": `${SITE_URL}${page.path}#webpage`,
            url: `${SITE_URL}${page.path}`,
            name: page.title,
            description: page.description,
            inLanguage: "en-GB",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            breadcrumb: { "@id": `${SITE_URL}${page.path}#breadcrumb` },
            mainEntity: {
                "@type": "ItemList",
                itemListElement: SERVICE_OFFERINGS.map((service, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    item: getServiceSchema(service),
                })),
            },
        },
        getBreadcrumbSchema(page, [
            { name: "Home", path: "/" },
            { name: "Services", path: page.path },
        ]),
    ];
}

export function getSchemaForPage(page) {
    if (!page) return null;
    if (page.kind === "case-study") {
        return {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: page.title, description: page.description, inLanguage: "en-GB",
            url: SITE_URL + page.path, image: SITE_URL + page.image,
            creator: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
            about: { "@type": "WebSite", name: "SoWhite", url: "https://sowhite.com.ua/" },
        };
    }
    if (page.kind === "home") return getHomeSchema();
    if (page.kind === "journal") return getJournalSchema(page);
    if (page.kind === "article") return getArticleSchema(page);
    if (page.kind === "about") return getAboutSchema(page);
    if (page.kind === "services") return getServicesSchema(page);
    return getLegalPageSchema(page);
}
