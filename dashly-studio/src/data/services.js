/**
 * Public service catalogue.
 *
 * This is the single source of truth for the Services section and the
 * estimator's eligible website types. Pricing remains in the estimator's
 * pricing configuration because it is not public service-copy content.
 */
/**
 * The standalone /services/ overview and /services/<slug>/ pages are built but
 * not published yet. While false they have no route, nav or footer link,
 * prerendered file or sitemap entry. The service data above stays in use by
 * the homepage Packages section and the Price Estimator.
 */
export const SERVICES_PAGES_ENABLED = false;

export const SERVICE_OFFERINGS = [
    {
        id: "landing",
        slug: "landing-page",
        label: "Landing Page",
        teaser: "One focused page for one clear offer.",
        description:
            "A one-page website designed to turn visitors into customers with a clear message and strong call to action.",
        projectType: "Landing Page",
        estimatorWebsiteTypeId: "landing",
    },
    {
        id: "multi-page",
        slug: "multi-page-website",
        label: "Multi-Page Website",
        teaser: "A complete home for your whole business.",
        description:
            "A complete business website with dedicated pages for your services, company, portfolio, contact information and more.",
        projectType: "Multi-Page Web",
        estimatorWebsiteTypeId: "business",
    },
    {
        id: "catalogue",
        slug: "catalogue-website",
        label: "Catalogue Website",
        teaser: "Let people explore your range and get in touch.",
        description:
            "Display your products or services in a structured online catalogue without online payments. Perfect for browsing and enquiries.",
        projectType: "Catalogue Web",
        estimatorWebsiteTypeId: "catalogue",
    },
    {
        id: "ecommerce",
        slug: "e-commerce",
        label: "E-Commerce",
        teaser: "A store designed to make buying feel easy.",
        description:
            "Sell products online with a secure store, product management and shopping cart.",
        projectType: "E-commerce",
        estimatorWebsiteTypeId: "ecommerce",
    },
    {
        id: "web-application",
        slug: "web-application",
        label: "Web Application",
        teaser: "A custom tool built around how you work.",
        description:
            "A tailored digital product that brings your workflow, customers and business tools together in one place.",
        projectType: "Web Application",
        estimatorWebsiteTypeId: "web-application",
    },
];
