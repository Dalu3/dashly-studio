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
// site, including the Facebook share URL currently exposed in the footer.
export const SOCIAL_LINKS = [
    "https://www.instagram.com/dashly__studio?igsh=bDhteTk3cTNwbHZs&utm_source=qr",
    "https://www.facebook.com/share/1CJ437vchm/?mibextid=wwXIfr",
    "https://www.linkedin.com/company/dashly-studio/",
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
    heroSubtitle: "Dashly Studio designs and builds custom websites for\u00A0UK\u00A0companies, from simple sites to online shops",
    heroTitleLines: ["We create websites", "For business"],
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
    description: "Scotland-based web design and development studio creating custom websites for businesses across the UK. Built without templates. Explore our work and get an estimate.",
    robots: PAGE_ROBOTS_INDEX, indexable: true,
};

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

export const pageMetadata = {
    [homePage.key]: homePage,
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

function getBusinessSchema() {
    return {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description: homeContent.heroSubtitle + ".",
        email: SITE_EMAIL,
        areaServed: serviceAreas,
        serviceType: ["Web design", "Website development", "Landing page design"],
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

export function getHomeSchema() {
    return [
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: SITE_NAME,
            inLanguage: "en-GB",
            description: homePage.description,
            publisher: { "@id": `${SITE_URL}/#organization` },
        },
        getBusinessSchema(),
        getFaqSchema(),
    ];
}

export function getLegalPageSchema(page) {
    return [{ "@type": "WebPage", "@id": `${SITE_URL}${page.path}#webpage`, url: `${SITE_URL}${page.path}`, name: page.title, inLanguage: "en-GB", description: page.description, isPartOf: { "@id": `${SITE_URL}/#website` } }];
}

export function getSchemaForPage(page) {
    if (!page) return null;
    return page.kind === "home" ? getHomeSchema() : getLegalPageSchema(page);
}
