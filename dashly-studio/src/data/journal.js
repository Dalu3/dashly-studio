/**
 * Journal (blog) content.
 *
 * Plain JS on purpose: `scripts/postbuild.mjs` imports this file in Node to
 * prerender the no-JS fallback and the sitemap, so it cannot be TypeScript.
 * The shapes are documented with JSDoc and mirrored in
 * `src/components/journal/types.ts`.
 *
 * Every article uses ONE structure, rendered by ONE template
 * (`ArticlePage`): intro, key takeaways, 3–4 headed sections, an inline CTA,
 * author card, share row, closing CTA and related articles. To add an article,
 * add an object below — never a new layout.
 *
 * Body blocks (rendered by `ArticleBody`):
 *   { type: "p", text }
 *   { type: "h3", text }
 *   { type: "list", ordered?: boolean, items: string[] }
 *   { type: "quote", text }
 *   { type: "image", tone, caption }       // placeholder until `src` is added
 *   { type: "code", language, code }
 *   { type: "note", text }
 *   { type: "table", head: string[], rows: string[][] }
 */

/**
 * While every article is placeholder copy the journal stays out of search
 * results and the sitemap. Set to `false` once real articles replace them.
 */
export const JOURNAL_IS_PLACEHOLDER = true;

export const JOURNAL_PATH = "/blog/";

export const JOURNAL_PAGE_SIZE = 5;

export const JOURNAL_CATEGORIES = [
    {
        id: "web-design",
        label: "Web Design",
        heading: "Web Design",
        description:
            "Design decisions that help a product business look credible, guide visitors and turn browsing into orders and enquiries.",
    },
    {
        id: "web-development",
        label: "Web Development",
        heading: "Web Development",
        description:
            "How fast, custom-built websites are made: code, hosting, performance and the technical choices that keep a site quick and easy to grow.",
    },
    {
        id: "ecommerce",
        label: "E-commerce",
        heading: "E-commerce",
        description:
            "Custom online shops for suppliers and wholesalers: large catalogues, trade pricing, account-only ranges and checkouts that fit how you sell.",
    },
    {
        id: "seo",
        label: "SEO",
        heading: "SEO",
        description:
            "Search visibility explained plainly: structure, content and safe migrations that help the right customers find you on Google.",
    },
    {
        id: "tips-insights",
        label: "Tips & Insights",
        heading: "Tips & Insights",
        description:
            "Short, practical advice and straight answers to the questions business owners ask before they plan a new website.",
    },
];

export const JOURNAL_AUTHOR = {
    name: "Daria Lysunets",
    initials: "DL",
    role: "Founder, Dashly Studio",
    bio: "Daria runs Dashly Studio in Aberdeen, building custom-coded e-commerce and catalogue websites for UK product businesses.",
};

export const JOURNAL_COPY = {
    titleLines: ["Blog &", "Insights"],
    // The line of the title that takes the accent colour.
    titleAccent: "Insights",
    intro: "Insights, ideas and practical advice on web design, development and SEO from Dashly Studio.",
    seoTitle: "Web Design, Development & SEO Blog | Dashly Studio",
    seoDescription:
        "Explore web design, web development, SEO and e-commerce insights from Dashly Studio. Practical tips to help your business grow online.",
};

/** Shown inside every article, after its first section. */
export const JOURNAL_INLINE_CTA = {
    title: "Not sure which side of the line you are on?",
    text: "We will prepare detailed information about your site and tell you honestly what is worth changing.",
    label: "Get a free website review",
    href: "/#contact",
};

/** Shown at the end of every article and on the journal listing. */
export const JOURNAL_CLOSING_CTA = {
    title: "Get a FREE website review.",
    titleAccent: "FREE",
    text: "Send us your website link and we’ll identify what could be improved to help your business attract more customers online.",
    checks: [
        {
            title: "Design & usability",
        },
        {
            title: "SEO & Google visibility",
        },
        {
            title: "Speed",
        },
        {
            title: "Personalised tips",
        },
    ],
    label: "Get a free review",
    href: "/#contact",
    secondaryLabel: "See our work",
    secondaryHref: "/#work",
    note: "Completely free. No obligation.",
};

/**
 * Newest first. `cover` is the placeholder treatment (`tone`), to be replaced
 * by `{ src, alt, width, height }` when real artwork exists.
 *
 * @type {import("../components/journal/types").JournalArticle[]}
 */
const ALL_JOURNAL_ARTICLES = [
    {
        slug: "what-makes-a-good-business-website",
        title: "What makes a good business website?",
        excerpt:
            "Thirteen things that separate an effective business website from a merely attractive one, from clear messaging and trust to management and measurement.",
        listingExcerpt:
            "Thirteen things that separate an effective business website from a merely attractive one, from clear messaging, trust and accessibility to easy management and measurable goals.",
        seoDescription:
            "What makes a good business website? Thirteen key elements, from clear messaging, trust and accessibility to easy management, plus homepage and service page guidance.",
        category: "web-design",
        publishedAt: "2026-11-26",
        updatedAt: "2026-11-26",
        readingMinutes: 2,
        cover: {
            tone: "ink",
            src: "/images/blog/what-makes-good-business-website-illustration.webp",
            alt: "Illustration of a browser window with an image, text lines and a call-to-action button being clicked",
            width: 1600,
            height: 800,
        },
        intro: "A good business website helps customers understand what you offer, trust your business and take the next step. Attractive design matters, but it needs to support these goals.",
        takeaways: [
            "A good website says what you do in seconds, answers customers’ questions and shows real evidence, not just claims.",
            "It makes the next step obvious, works reliably for everyone and is easy for your team to manage.",
            "Judge it by business outcomes such as enquiries, bookings and sales, not by looks or raw visitor numbers.",
        ],
        sections: [
            {
                heading: "1. Clear messaging",
                blocks: [
                    {
                        type: "p",
                        text: "Explain what you do, who you help and where you operate. “Bespoke furniture designed and made in Scotland” tells customers more than “Bringing your vision to life”.",
                    },
                ],
            },
            {
                heading: "2. Customer-focused design",
                blocks: [
                    {
                        type: "p",
                        text: "Use consistent colours, typography and relevant photography. Build navigation around what customers need to find, rather than what looks unusual or creative.",
                    },
                ],
            },
            {
                heading: "3. Useful content and trust",
                blocks: [
                    {
                        type: "p",
                        text: "Include service details, product specifications, pricing information where possible, genuine reviews and examples of previous work. Answer common questions about delivery, timelines and returns.",
                    },
                ],
            },
            {
                heading: "4. Easy enquiries and purchases",
                blocks: [
                    {
                        type: "p",
                        text: "Use specific buttons such as “Request a quote” or “Book a consultation”. Test forms, checkout and confirmation messages on mobile and desktop. Add useful features, such as calculators, only where they solve a real problem.",
                    },
                ],
            },
            {
                heading: "5. Accessibility and reliability",
                blocks: [
                    {
                        type: "p",
                        text: "Use readable text, sufficient contrast, descriptive form labels and keyboard-friendly controls. Check loading speed, broken links and errors regularly.",
                    },
                ],
            },
            {
                heading: "6. Easy management and measurable results",
                blocks: [
                    {
                        type: "p",
                        text: "Choose a content management system your team can use. Track qualified enquiries, sales or bookings rather than judging success by traffic alone.",
                    },
                ],
            },
            {
                heading: "7. Review your existing website",
                blocks: [
                    {
                        type: "p",
                        text: "Ask someone unfamiliar with your business to find a product or request a quote. Note where they hesitate and what information is missing.",
                    },
                ],
            },
            {
                heading: "8. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we design and develop custom websites and online shops for UK businesses. If you are unsure what needs improving, request a free website review.",
                    },
                ],
            },
        ],
    },
    {
        slug: "wix-vs-custom-websites-which-is-better-for-your-business",
        title: "Wix vs custom websites: which is better for your business?",
        excerpt:
            "Where Wix fits, where custom development pulls ahead, and how control, ownership, integrations and long-term cost compare.",
        listingExcerpt:
            "Where Wix fits, where a custom website pulls ahead, and how control, ownership, integrations and long-term cost compare, plus signs you have outgrown Wix.",
        seoDescription:
            "Wix vs custom websites: differences in control, ownership, integrations, management tools and long-term cost, when each is the better choice, and how to move from Wix.",
        category: "web-development",
        publishedAt: "2026-11-04",
        updatedAt: "2026-11-04",
        readingMinutes: 2,
        cover: {
            tone: "accent",
            src: "/images/blog/wix-vs-custom-website-builder-vs-code.webp",
            alt: "Illustration comparing a Wix drag-and-drop website with a custom-coded website, separated by VS",
            width: 1600,
            height: 800,
        },
        intro: "Wix is a hosted website builder that can be a practical choice for straightforward business websites. Custom development is worth considering when your website needs to support more specialised operations.",
        takeaways: [
            "Wix is a convenient start for simple needs; custom development gives more control over structure, integrations and management tools.",
            "Ask who owns the code, domain and hosting, and whether another developer could take the site over, whichever route you pick.",
            "Compare cost over several years, including add-ons, workarounds and a possible rebuild, not only the first invoice.",
        ],
        sections: [
            {
                heading: "1. Design and functionality",
                blocks: [
                    {
                        type: "p",
                        text: "Wix offers templates, visual editing and built-in features. Custom development allows layouts, workflows and integrations to be designed around your requirements. Wix also supports custom code, so check its capabilities before deciding to move.",
                    },
                ],
            },
            {
                heading: "2. Ownership and portability",
                blocks: [
                    {
                        type: "p",
                        text: "A Wix website depends on its platform and generally needs rebuilding to move elsewhere. With custom development, confirm who owns the code, domain and hosting accounts and whether another developer can maintain the site.",
                    },
                ],
            },
            {
                heading: "3. Long-term costs",
                blocks: [
                    {
                        type: "p",
                        text: "Compare subscriptions, paid apps and possible migration costs with custom development, hosting and maintenance. A lower initial price does not always mean lower lifetime costs.",
                    },
                ],
            },
            {
                heading: "4. Managing and expanding your website",
                blocks: [
                    {
                        type: "p",
                        text: "Both options can offer editing tools for non-technical staff. A custom admin panel may be useful for specialist tasks such as managing wholesale pricing or automated quotations.",
                    },
                ],
            },
            {
                heading: "5. Which option should you choose?",
                blocks: [
                    {
                        type: "p",
                        text: "Choose Wix if its existing features meet your needs and convenience matters most. Consider custom development if workarounds, integrations or new business models are becoming difficult to support.",
                    },
                ],
            },
            {
                heading: "6. Moving away from Wix",
                blocks: [
                    {
                        type: "p",
                        text: "Review exportable content and data, rebuild essential functionality and preserve important URLs or set up redirects. There is no need to migrate if your existing website works well.",
                    },
                ],
            },
            {
                heading: "7. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we build custom websites around your business requirements. Get in touch to discuss your project and explore the options.",
                    },
                ],
            },
        ],
    },
    {
        slug: "how-to-choose-the-right-website-for-your-business",
        title: "How to choose the right website for your business",
        excerpt:
            "Landing page, business site, online shop, booking system or custom app: how to match the website to your goals, customers and budget.",
        listingExcerpt:
            "Landing page, business website, online store, booking system or custom web application: how to match the right website to your goals, customers, team and budget.",
        seoDescription:
            "How to choose the right website for your business: landing page, business website, e-commerce, portfolio, booking, portal or custom web app, plus a planning checklist and budget guide.",
        category: "tips-insights",
        publishedAt: "2026-10-14",
        updatedAt: "2026-10-14",
        readingMinutes: 2,
        cover: {
            tone: "accent",
            src: "/images/blog/how-to-choose-website-team-at-laptop.webp",
            alt: "Two people discussing a website on a laptop at a wooden table",
            width: 1600,
            height: 800,
        },
        intro: "The right website depends on what customers need to do and how your business operates. Start with your main objective rather than choosing a design or platform first.",
        takeaways: [
            "Start from the job your website has to do, then pick the type: landing page, business site, shop, booking, portal or custom app.",
            "Sort features into essential, valuable and future so you launch what earns money first without blocking later growth.",
            "Plan who will manage the site and budget for hosting, maintenance and content, not only design.",
        ],
        sections: [
            {
                heading: "1. Landing page",
                blocks: [
                    {
                        type: "p",
                        text: "A single page suits one offer, advertising campaign or product launch. Include a clear explanation, trust signals and one main action.",
                    },
                ],
            },
            {
                heading: "2. Multi-page business website",
                blocks: [
                    {
                        type: "p",
                        text: "Choose this if you offer several services or need detailed company information. Dedicated service pages help customers find relevant information and support search visibility.",
                    },
                ],
            },
            {
                heading: "3. E-commerce website",
                blocks: [
                    {
                        type: "p",
                        text: "An online shop needs product pages, a basket, payment processing and order management. Consider filters, product options, delivery rules and wholesale pricing before selecting a platform.",
                    },
                ],
            },
            {
                heading: "4. Portfolio or booking website",
                blocks: [
                    {
                        type: "p",
                        text: "A portfolio suits businesses that sell through examples of their work. A booking website is useful when customers need to check availability, choose a service and reserve an appointment.",
                    },
                ],
            },
            {
                heading: "5. Customer portal or custom web application",
                blocks: [
                    {
                        type: "p",
                        text: "Use a portal for personalised accounts, documents or subscriptions. Custom applications can support quotation calculators, product configurators and internal business processes.",
                    },
                ],
            },
            {
                heading: "6. Plan features and budget",
                blocks: [
                    {
                        type: "p",
                        text: "Separate essential launch features from future improvements. Budget for design, development, content, hosting and maintenance. Decide who will manage the website and discuss future expansion before development begins.",
                    },
                ],
            },
            {
                heading: "7. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we build custom websites around your business requirements. Get in touch to discuss your project and explore the options.",
                    },
                ],
            },
        ],
    },
    {
        slug: "what-is-seo-and-why-does-your-business-need-it",
        title: "What is SEO and why does your business need it?",
        excerpt:
            "How search engines crawl, index and rank websites, the main types of SEO, and why it should start during website development.",
        listingExcerpt:
            "How search engines crawl, index and rank websites, the main types of SEO, how it compares with Google Ads, and why it should start when your website is built.",
        seoDescription:
            "What is SEO and why does your business need it? How search engines work, the main types of SEO, SEO vs Google Ads, how to measure success and how to get started.",
        category: "seo",
        publishedAt: "2026-09-24",
        updatedAt: "2026-09-24",
        readingMinutes: 2,
        cover: {
            tone: "accent",
            src: "/images/blog/what-is-seo-notes-notepad.webp",
            alt: "Hand-drawn SEO mind map with keyword research, backlinks and on-page notes on a notepad",
            width: 1600,
            height: 800,
        },
        intro: "SEO (search engine optimisation) is the process of improving your website’s visibility in unpaid search results. It helps people discover your business when searching for relevant products or services.",
        takeaways: [
            "SEO improves your visibility in unpaid search results through crawling, indexing and ranking.",
            "It supports steady, qualified enquiries and reduces dependence on paid ads, but it takes months, not days.",
            "Decisions made during website development, such as structure, speed and mobile design, shape your SEO for years.",
        ],
        sections: [
            {
                heading: "1. How SEO works",
                blocks: [
                    {
                        type: "p",
                        text: "Search engines discover pages through crawling, analyse them for indexing and rank eligible pages for relevant searches. A page being indexed does not guarantee a high ranking.",
                    },
                ],
            },
            {
                heading: "2. Why SEO matters",
                blocks: [
                    {
                        type: "p",
                        text: "Useful service pages and articles can attract potential customers who are already researching what you offer. Organic traffic can reduce reliance on advertising, although SEO requires ongoing investment.",
                    },
                ],
            },
            {
                heading: "3. The main types of SEO",
                blocks: [
                    {
                        type: "p",
                        text: "On-page SEO covers content, titles, headings and internal links. Technical SEO covers crawlability, mobile usability, speed and site structure. Off-page SEO includes relevant links and reputation; local SEO helps businesses appear in location-based searches.",
                    },
                ],
            },
            {
                heading: "4. SEO during website development",
                blocks: [
                    {
                        type: "p",
                        text: "Plan clear URLs, accessible content, sitemaps and mobile layouts from the start. A custom website can offer more technical control, but neither custom code nor a website builder guarantees rankings.",
                    },
                ],
            },
            {
                heading: "5. SEO vs Google Ads",
                blocks: [
                    {
                        type: "p",
                        text: "Ads can generate visibility quickly while campaigns are funded. SEO builds organic visibility over time, often over several months. Both can support different stages of customer acquisition.",
                    },
                ],
            },
            {
                heading: "6. How to measure progress",
                blocks: [
                    {
                        type: "p",
                        text: "Use Google Search Console to track impressions, clicks and indexing. Use analytics to measure enquiries and sales from organic traffic. Focus on relevant searches rather than visitor numbers alone.",
                    },
                ],
            },
            {
                heading: "7. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we build custom websites around your business requirements. Get in touch to discuss your project and explore the options.",
                    },
                ],
            },
        ],
    },
    {
        slug: "how-to-get-your-business-website-to-rank-higher-on-google",
        title: "How to get your business website to rank higher on Google",
        excerpt:
            "Ten practical steps, from keyword research and dedicated service pages to internal links, reputation and tracking, plus a 90-day plan.",
        listingExcerpt:
            "Ten practical steps to rank higher on Google, from keyword research and dedicated service pages to internal links, reputation and tracking, plus a realistic 90-day plan.",
        seoDescription:
            "How to get your business website to rank higher on Google: ten practical steps, from keyword research and service pages to internal linking, reputation and tracking, plus a 90-day plan.",
        category: "seo",
        publishedAt: "2026-09-09",
        updatedAt: "2026-09-09",
        readingMinutes: 2,
        cover: {
            tone: "accent",
            src: "/images/blog/how-to-rank-higher-on-google-illustration.webp",
            alt: "Illustration of a magnifying glass revealing a growing chart",
            width: 1600,
            height: 800,
        },
        intro: "Improving Google rankings starts with understanding what customers search for and making your website the most useful answer you can provide. Prioritise changes that can attract relevant enquiries or sales.",
        takeaways: [
            "Start from what customers actually search for and match each keyword to a page built for that intent.",
            "Give each main service its own page, strengthen internal links and improve pages that already show up in Search Console.",
            "Measure enquiries and sales, not just traffic, and treat the 90-day plan as a schedule, not a ranking promise.",
        ],
        sections: [
            {
                heading: "1. Research customer searches",
                blocks: [
                    {
                        type: "p",
                        text: "Use Search Console, keyword tools and common customer questions to identify relevant terms. A specific service or location-based search may be more valuable than a broad, competitive keyword.",
                    },
                ],
            },
            {
                heading: "2. Create focused service and product pages",
                blocks: [
                    {
                        type: "p",
                        text: "Give each important offer its own page with clear headings, useful details and a relevant page title. Compare existing search results to understand what customers expect to find.",
                    },
                ],
            },
            {
                heading: "3. Improve existing pages first",
                blocks: [
                    {
                        type: "p",
                        text: "Look for pages receiving impressions but few clicks. Improve titles, descriptions and content where they do not match search intent. Avoid creating several pages targeting the same question.",
                    },
                ],
            },
            {
                heading: "4. Publish useful articles and connect them",
                blocks: [
                    {
                        type: "p",
                        text: "Answer real customer questions, provide examples and link naturally to related services and guides. Avoid publishing repetitive articles simply to increase page count.",
                    },
                ],
            },
            {
                heading: "5. Build reputation and fix technical issues",
                blocks: [
                    {
                        type: "p",
                        text: "Earn relevant mentions and links, maintain accurate business information and check mobile usability, indexing and broken links. Local businesses can also improve their Google Business Profile.",
                    },
                ],
            },
            {
                heading: "6. Follow a 90-day plan",
                blocks: [
                    {
                        type: "p",
                        text: "In month one, audit indexing and priority pages. In month two, improve content and internal links. In month three, review Search Console and enquiry data, then refine your priorities. Rankings are not guaranteed.",
                    },
                ],
            },
            {
                heading: "7. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we design and develop custom websites and online shops for UK businesses. If you are unsure what needs improving, request a free website review.",
                    },
                ],
            },
        ],
    },
    {
        slug: "why-is-my-website-not-showing-up-on-google",
        title: "Why is my website not showing up on Google?",
        excerpt:
            "Eleven common reasons a live website does not appear in search, how to check indexing, and what to fix first.",
        listingExcerpt:
            "Eleven common reasons a live website does not appear in Google, how to check whether it is indexed, and what to fix first, from technical issues to content and competition.",
        seoDescription:
            "Why is my website not showing up on Google? Eleven common reasons, how to check indexing with Search Console, and practical steps to improve your visibility in search.",
        category: "seo",
        publishedAt: "2026-08-13",
        updatedAt: "2026-08-13",
        readingMinutes: 2,
        cover: {
            tone: "accent",
            src: "/images/blog/website-not-showing-on-google.webp",
            alt: "Tablet showing the Google search page on a wooden desk",
            width: 1600,
            height: 1068,
        },
        intro: "If your website is not showing up on Google, first establish whether Google has indexed it or whether it is indexed but ranking poorly. These problems require different solutions.",
        takeaways: [
            "Indexing and ranking are different: a page can be in Google’s index and still sit too low for customers to find.",
            "The usual culprits are a new site, blocked crawling, vague keywords, thin content, slow or non-mobile pages and weak authority.",
            "Start with Google Search Console, then fix technical issues before investing in more content or links.",
        ],
        sections: [
            {
                heading: "1. Check indexing",
                blocks: [
                    {
                        type: "p",
                        text: "Use Google Search Console’s URL Inspection tool for your homepage and important pages. A site: search can provide a quick indication but is not a complete indexing report.",
                    },
                ],
            },
            {
                heading: "2. Check crawling and technical settings",
                blocks: [
                    {
                        type: "p",
                        text: "Look for unintended noindex tags, blocked resources, incorrect canonical URLs, server errors and missing internal links. Submit an XML sitemap and request indexing after fixing issues. New websites may take time to be discovered.",
                    },
                ],
            },
            {
                heading: "3. Review keywords and content",
                blocks: [
                    {
                        type: "p",
                        text: "An indexed page may not rank if it does not answer relevant searches. Create useful service or product pages and avoid thin or duplicated content. Check whether important text is accessible to search engines.",
                    },
                ],
            },
            {
                heading: "4. Improve mobile experience and speed",
                blocks: [
                    {
                        type: "p",
                        text: "Test important pages on mobile and identify loading delays. These issues can harm user experience and search performance, but slow speed alone does not normally explain complete absence from Google.",
                    },
                ],
            },
            {
                heading: "5. Check reputation and local visibility",
                blocks: [
                    {
                        type: "p",
                        text: "Relevant links, genuine reviews and accurate business details can help build visibility. For local businesses, maintain a Google Business Profile and target relevant locations where appropriate.",
                    },
                ],
            },
            {
                heading: "6. Monitor after fixing issues",
                blocks: [
                    {
                        type: "p",
                        text: "Use Search Console to track indexing, impressions and clicks. Start with technical blockers, then improve content and reputation. There is no fixed timeframe or guarantee of ranking.",
                    },
                ],
            },
            {
                heading: "7. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we design and develop custom websites and online shops for UK businesses. If you are unsure what needs improving, request a free website review.",
                    },
                ],
            },
        ],
    },
    {
        slug: "shopify-vs-custom-e-commerce-websites-which-is-right-for-your-business",
        title: "Shopify vs custom e-commerce websites: which is right for your business?",
        excerpt:
            "Where Shopify fits, where a custom store pulls ahead on promotions, checkout, automation and SEO, and how the costs compare over time.",
        listingExcerpt:
            "Where Shopify fits, where a custom store pulls ahead on promotions, checkout, admin tools, automation and SEO, and how the long-term costs compare.",
        seoDescription:
            "Shopify vs custom e-commerce websites: differences in design, functionality, checkout, promotions, SEO and long-term cost, and when each option is right for your online store.",
        category: "ecommerce",
        publishedAt: "2026-07-30",
        updatedAt: "2026-07-30",
        readingMinutes: 2,
        cover: {
            tone: "accent",
            src: "/images/blog/shopify-vs-custom-ecommerce-illustration.webp",
            alt: "Illustration of an online store with product cards, a shopping bag and a cart button",
            width: 1600,
            height: 800,
        },
        intro: "Shopify provides a hosted e-commerce platform with established tools for selling online. A custom store can be a better fit when your products, pricing or operations require functionality that is difficult to achieve within a standard platform.",
        takeaways: [
            "Shopify suits a first or standard store: faster to launch, lower upfront cost, hosting included.",
            "Custom development pulls ahead on promotion rules, checkout, admin tools, automation and technical control.",
            "Compare the total cost of ownership, including apps, subscriptions and future changes, not only the build price.",
        ],
        sections: [
            {
                heading: "1. Design and catalogue",
                blocks: [
                    {
                        type: "p",
                        text: "Shopify offers themes and customisation options. Custom development can provide more control over product layouts, technical specifications, filters and complex product configurations.",
                    },
                ],
            },
            {
                heading: "2. Promotions and checkout",
                blocks: [
                    {
                        type: "p",
                        text: "Shopify supports common discounts and checkout features, with capabilities varying by plan and integration. Custom development may suit specialist pricing, bundles or purchasing rules, but payment security and reliability still need careful planning.",
                    },
                ],
            },
            {
                heading: "3. Admin tools and integrations",
                blocks: [
                    {
                        type: "p",
                        text: "Both approaches can connect with inventory, accounting and fulfilment systems. A custom admin panel may simplify unusual workflows or reduce repeated manual tasks.",
                    },
                ],
            },
            {
                heading: "4. Performance and SEO",
                blocks: [
                    {
                        type: "p",
                        text: "Both can support search-friendly websites. Custom development offers architectural control, while Shopify manages platform infrastructure. Actual results depend on implementation, content and maintenance.",
                    },
                ],
            },
            {
                heading: "5. Compare total costs",
                blocks: [
                    {
                        type: "p",
                        text: "Consider Shopify subscriptions, apps, development and applicable fees alongside custom build costs, hosting, maintenance and integrations. Compare the cost of supporting your actual requirements over several years.",
                    },
                ],
            },
            {
                heading: "6. Choose or migrate",
                blocks: [
                    {
                        type: "p",
                        text: "Keep Shopify if it meets your needs reliably. Consider a hybrid or custom approach if limitations create measurable costs. Plan product and customer data migration, URL redirects and checkout testing before switching.",
                    },
                ],
            },
            {
                heading: "7. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we build custom websites around your business requirements. Get in touch to discuss your project and explore the options.",
                    },
                ],
            },
        ],
    },
    {
        slug: "why-your-business-needs-a-professional-website-not-just-a-template",
        title: "Why your business needs a professional website, not just a template",
        excerpt:
            "A website is more than pages and contact details. How a professional site builds trust, supports sales and saves time as you grow.",
        listingExcerpt:
            "A website is more than pages and contact details. How a professional site builds trust, supports sales and marketing, and saves time as your business grows.",
        seoDescription:
            "Why your business needs a professional website, not just a template: build trust, generate sales, support marketing and SEO, save time and grow without rebuilding.",
        category: "web-design",
        publishedAt: "2026-07-01",
        updatedAt: "2026-07-01",
        readingMinutes: 2,
        cover: {
            tone: "accent",
            src: "/images/blog/professional-website-design-monitors.webp",
            alt: "Two desktop monitors showing professional website design layouts being reviewed",
            width: 1600,
            height: 800,
        },
        intro: "A professional website should do more than display your logo and contact details. It should help customers understand your offer, trust your business and buy or enquire with confidence. A template can be useful, but it is not a substitute for planning.",
        takeaways: [
            "A professional site works as your digital shopfront: it builds trust and guides visitors towards enquiries or sales.",
            "Custom features can support how your business actually operates, save manual work and grow with you.",
            "Judge a template by its total cost over time, including add-ons, subscriptions and a possible rebuild.",
        ],
        sections: [
            {
                heading: "1. Build trust",
                blocks: [
                    {
                        type: "p",
                        text: "Use accurate business information, genuine reviews, relevant photographs and clear product or service descriptions. Consistent branding helps customers recognise your business.",
                    },
                ],
            },
            {
                heading: "2. Support sales and marketing",
                blocks: [
                    {
                        type: "p",
                        text: "Create pages that answer purchasing questions and guide visitors towards an enquiry or checkout. Dedicated landing pages can support advertising and search campaigns.",
                    },
                ],
            },
            {
                heading: "3. Reflect your business operations",
                blocks: [
                    {
                        type: "p",
                        text: "Consider whether features such as quotation calculators, booking tools or product recommendations would help customers and reduce manual work.",
                    },
                ],
            },
            {
                heading: "4. Plan for search and growth",
                blocks: [
                    {
                        type: "p",
                        text: "Build a clear page structure, mobile-friendly layouts and accessible content. Consider how you will add services, products or integrations later without unnecessary redevelopment.",
                    },
                ],
            },
            {
                heading: "5. Compare value, not just price",
                blocks: [
                    {
                        type: "p",
                        text: "A professionally configured template may be sufficient for simple needs. Custom development becomes valuable when your brand, functionality or operational requirements need more flexibility. Compare initial and ongoing costs before deciding.",
                    },
                ],
            },
            {
                heading: "6. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we build custom websites around your business requirements. Get in touch to discuss your project and explore the options.",
                    },
                ],
            },
        ],
    },
    {
        slug: "custom-web-design-vs-website-templates-which-is-better-for-your-business",
        title: "Custom web design vs website templates: which is better for your business?",
        excerpt:
            "What templates do well, where custom design and development pull ahead, and how to choose for your budget and plans.",
        listingExcerpt:
            "What templates do well, where custom design and development pull ahead on functionality, performance and SEO, and how to choose for your budget and growth plans.",
        seoDescription:
            "Custom web design vs website templates: key differences in cost, flexibility, functionality, performance and SEO, and when each option is the better choice for your business.",
        category: "web-development",
        publishedAt: "2026-06-10",
        updatedAt: "2026-06-10",
        readingMinutes: 2,
        cover: {
            tone: "paper",
            src: "/images/blog/custom-vs-template-website-design-illustration.webp",
            alt: "Illustration comparing a template-based website with a custom-designed one",
            width: 1600,
            height: 800,
        },
        intro: "Website templates offer a ready-made starting point, while custom web design creates layouts and functionality around a specific business. The best choice depends on budget, requirements and future plans.",
        takeaways: [
            "Templates are a sensible start for a simple site, a tight budget or a new idea; custom build pays off as needs grow.",
            "Custom work helps most with unique design, tailored features, fewer plugins, performance control and a stronger technical SEO base.",
            "Compare the long-term cost, not just the upfront price: subscriptions, plugins and rebuilds add up on a template.",
        ],
        sections: [
            {
                heading: "1. Design flexibility",
                blocks: [
                    {
                        type: "p",
                        text: "Templates can be quick to configure and can look professional. Custom design offers more freedom to organise content and create a distinctive brand experience.",
                    },
                ],
            },
            {
                heading: "2. Functionality and growth",
                blocks: [
                    {
                        type: "p",
                        text: "Templates and platforms often support common features through built-in tools or plugins. Custom development can accommodate specialist workflows, product configurators and integrations when standard tools are insufficient.",
                    },
                ],
            },
            {
                heading: "3. Performance and SEO",
                blocks: [
                    {
                        type: "p",
                        text: "Custom code can provide greater control over loading behaviour, page structure and metadata. However, a well-configured template can also perform well. Neither approach guarantees search rankings.",
                    },
                ],
            },
            {
                heading: "4. Cost and maintenance",
                blocks: [
                    {
                        type: "p",
                        text: "Templates usually reduce initial design and development work. Custom projects typically require more upfront investment and ongoing technical maintenance. Compare subscriptions, plugins, hosting and future changes.",
                    },
                ],
            },
            {
                heading: "5. Which should you choose?",
                blocks: [
                    {
                        type: "p",
                        text: "Choose a template for straightforward requirements, a limited budget or a quick launch. Consider custom development when existing layouts or functionality restrict your business or create expensive workarounds.",
                    },
                ],
            },
            {
                heading: "6. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we build custom websites around your business requirements. Get in touch to discuss your project and explore the options.",
                    },
                ],
            },
        ],
    },
    {
        slug: "7-signs-your-business-needs-a-website-redesign",
        title: "7 signs your business needs a website redesign",
        excerpt:
            "Outdated design, slow pages, few enquiries: seven signs your website is holding your business back, and what to do about each.",
        listingExcerpt:
            "Outdated design, slow pages, few enquiries: seven signs your website is holding your business back, and how to tell a full redesign from a few updates.",
        seoDescription:
            "7 signs your business needs a website redesign: outdated design, poor mobile experience, slow loading, few enquiries and more. Plus when a few updates are enough.",
        category: "web-design",
        publishedAt: "2026-05-19",
        updatedAt: "2026-05-19",
        readingMinutes: 2,
        cover: {
            tone: "ink",
            src: "/images/blog/website-redesign-seven-signs.webp",
            alt: "Illustration of a cracked old website being transformed into a new one, with a number seven badge",
            width: 1600,
            height: 800,
        },
        intro: "A website redesign is worth considering when your current site no longer supports your customers or business goals. These seven signs can help you decide whether to update or rebuild it.",
        takeaways: [
            "A redesign is worth considering when the site looks dated, is hard to use on a phone, loads slowly or turns visitors into few enquiries.",
            "Not every problem needs a full rebuild: content, speed and navigation fixes are often enough.",
            "Plan SEO from the start of a redesign, with redirects and preserved content, so you do not lose existing rankings.",
        ],
        sections: [
            {
                heading: "1. Outdated design",
                blocks: [
                    {
                        type: "p",
                        text: "If your branding, imagery or layouts no longer represent your business, update the visual identity and check that important information remains easy to find.",
                    },
                ],
            },
            {
                heading: "2. Poor mobile experience",
                blocks: [
                    {
                        type: "p",
                        text: "Test navigation, forms and checkout on a phone. Small text, overlapping elements and difficult buttons are signs that responsive layouts need attention.",
                    },
                ],
            },
            {
                heading: "3. Slow loading",
                blocks: [
                    {
                        type: "p",
                        text: "Measure important pages with PageSpeed Insights. Investigate large images, unnecessary scripts and other loading bottlenecks before assuming a full rebuild is needed.",
                    },
                ],
            },
            {
                heading: "4. Few enquiries or sales",
                blocks: [
                    {
                        type: "p",
                        text: "If relevant visitors rarely convert, check messaging, pricing information, calls to action and form or checkout friction. Use analytics to identify where customers leave.",
                    },
                ],
            },
            {
                heading: "5. Your business has changed",
                blocks: [
                    {
                        type: "p",
                        text: "Update service pages, product categories and content when your offer or target audience changes. Your website should reflect what you sell today.",
                    },
                ],
            },
            {
                heading: "6. Difficult management",
                blocks: [
                    {
                        type: "p",
                        text: "If routine updates require manual work or developer assistance, review your content management system and integrations.",
                    },
                ],
            },
            {
                heading: "7. Poor Google visibility",
                blocks: [
                    {
                        type: "p",
                        text: "Check indexing, content relevance and technical SEO. Preserve valuable URLs and implement redirects if you rebuild.",
                    },
                ],
            },
            {
                heading: "8. Redesign or update?",
                blocks: [
                    {
                        type: "p",
                        text: "Fix isolated problems first. A full redesign may be justified when several issues stem from the underlying structure or technology.",
                    },
                ],
            },
            {
                heading: "9. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we design and develop custom websites and online shops for UK businesses. If you are unsure what needs improving, request a free website review.",
                    },
                ],
            },
        ],
    },
    {
        slug: "how-much-does-a-website-cost-in-the-uk-in-2027",
        title: "How much does a website cost in the UK in 2027?",
        excerpt:
            "Landing pages, business sites and online shops: realistic UK price ranges, what changes the cost, and what to budget for after launch.",
        listingExcerpt:
            "Landing pages, business sites and online shops: realistic UK price ranges, what changes the cost, and what to budget for after launch.",
        seoDescription:
            "How much does a website cost in the UK in 2027? Estimated prices for landing pages, business sites and e-commerce, what affects the cost and what to budget for after launch.",
        category: "tips-insights",
        publishedAt: "2026-05-05",
        updatedAt: "2026-05-05",
        readingMinutes: 2,
        cover: {
            tone: "accent",
            src: "/images/blog/website-cost-uk-pound-sign.webp",
            alt: "Illustration of a large pound sterling sign on an orange podium",
            width: 1600,
            height: 800,
        },
        intro: "Planning a website in the UK for 2027? The figures below are indicative budgeting estimates, not confirmed market averages or fixed quotes. Your actual price depends on the project scope.",
        takeaways: [
            "A UK website typically costs from £500 for a landing page to £20,000+ for a complex custom build.",
            "Scope, design, functionality, SEO and integrations move the price far more than page count alone.",
            "Budget for running costs too: domain, hosting and maintenance continue after launch.",
        ],
        sections: [
            {
                heading: "1. Estimated website development costs",
                blocks: [
                    {
                        type: "p",
                        text: "Landing page: £500–£1,500. Small business website: £1,000–£3,000. Corporate website: £2,000–£6,000. E-commerce website: £2,500–£10,000+. Complex custom website: £5,000–£20,000+.",
                    },
                ],
            },
            {
                heading: "2. What affects the price?",
                blocks: [
                    {
                        type: "p",
                        text: "Custom design, unique page layouts, content preparation, booking systems, payment processing, admin tools and integrations all affect development time. Technical SEO setup and ongoing SEO services should be distinguished in the quote.",
                    },
                ],
            },
            {
                heading: "3. Template or custom development?",
                blocks: [
                    {
                        type: "p",
                        text: "A website builder can be economical for simple requirements. Custom development may offer better flexibility for specialist functionality, but typically requires a higher initial investment.",
                    },
                ],
            },
            {
                heading: "4. Ongoing website costs",
                blocks: [
                    {
                        type: "p",
                        text: "Indicative costs include domains at £10–£30 per year, hosting at £10–£100+ per month and maintenance at £30–£200+ per month. Third-party services and ongoing SEO depend on scope.",
                    },
                ],
            },
            {
                heading: "5. How to get an accurate quote",
                blocks: [
                    {
                        type: "p",
                        text: "Describe your business goals, required pages, essential features, integrations and launch timeframe. Ask what is included, whether VAT applies, who owns the website and what ongoing support costs.",
                    },
                ],
            },
            {
                heading: "6. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we build custom websites around your business requirements. Get in touch to discuss your project and explore the options.",
                    },
                ],
            },
        ],
    },
    {
        slug: "template-or-custom-when-a-uk-wholesaler-outgrows-shopify-themes",
        title: "Template or custom: when a UK wholesaler outgrows Shopify themes",
        excerpt:
            "Trade pricing, thousands of SKUs and account-only catalogues rarely fit a theme.",
        listingExcerpt:
            "Trade pricing, thousands of SKUs and account-only catalogues rarely fit a theme. Here is how to tell when you are bending the template instead of running your business.",
        seoDescription:
            "Trade pricing, thousands of SKUs and account-only catalogues rarely fit a theme. How a UK wholesaler can tell when it is time to move from a template to custom code.",
        category: "ecommerce",
        publishedAt: "2026-04-09",
        updatedAt: "2026-04-09",
        readingMinutes: 1,
        cover: {
            tone: "accent",
            src: "/images/blog/wholesaler-online-order-card-laptop.webp",
            alt: "Hands holding a payment card while placing an order in an online shop on a laptop",
            width: 1600,
            height: 800,
        },
        intro: "A Shopify theme can work well for wholesale businesses until catalogue, pricing or ordering requirements become difficult to manage. Before replacing it, identify which problems come from the theme and which come from the wider platform or integrations.",
        takeaways: [
            "A template is the right call until your catalogue, pricing rules or ordering flow need exceptions in every other row.",
            "The hidden cost is rarely the theme: it is the apps, spreadsheets and staff time that hold it together.",
            "Moving to custom does not have to mean a rebuild from zero. Start with the pages that earn the money.",
        ],
        sections: [
            {
                heading: "1. Recognise the limitations",
                blocks: [
                    {
                        type: "p",
                        text: "Look for manual trade pricing, slow catalogue filters, account-specific product visibility and repeat orders handled outside the website.",
                    },
                ],
            },
            {
                heading: "2. Calculate the cost of workarounds",
                blocks: [
                    {
                        type: "p",
                        text: "Add app subscriptions, staff time, manual corrections and duplicated data entry. Compare these costs with the cost of improving the existing system.",
                    },
                ],
            },
            {
                heading: "3. Compare three approaches",
                blocks: [
                    {
                        type: "p",
                        text: "Optimise the current theme and remove unnecessary apps; consider a hybrid catalogue with an existing checkout; or scope a custom build if pricing, ordering and catalogue rules need deeper changes.",
                    },
                ],
            },
            {
                heading: "4. Make the decision",
                blocks: [
                    {
                        type: "p",
                        text: "List the five most important tasks customers or staff cannot complete efficiently. Prioritise the changes with the clearest operational or sales benefit.",
                    },
                ],
            },
            {
                heading: "5. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we build custom websites around your business requirements. Get in touch to discuss your project and explore the options.",
                    },
                ],
            },
        ],
    },
    {
        slug: "5-signs-your-product-catalogue-has-outgrown-its-template",
        // Hidden from the blog, the sitemap and the build until `hidden` is removed.
        hidden: true,
        title: "5 signs your product catalogue has outgrown its template",
        excerpt:
            "Slow filters, workarounds for trade pricing and a spreadsheet behind every update.",
        listingExcerpt:
            "Slow filters, workarounds for trade pricing and a spreadsheet behind every update: the warning signs, and what each one costs you.",
        seoDescription:
            "Slow filters, workarounds for trade pricing and a spreadsheet behind every update: five warning signs that a product catalogue has outgrown its template.",
        category: "ecommerce",
        publishedAt: "2026-03-17",
        updatedAt: "2026-03-17",
        readingMinutes: 1,
        cover: { tone: "ink" },
        intro: "A product catalogue may become difficult to manage as products, variants and customer groups increase. These five signs help identify whether the underlying structure needs improvement.",
        takeaways: [
            "Slow filtering and search are the first symptom, and the one customers notice.",
            "Any rule that lives in a spreadsheet rather than in the site is a sign of a missing feature.",
            "Counting staff hours, not just subscriptions, shows the real cost.",
        ],
        sections: [
            {
                heading: "1. Slow filters",
                blocks: [
                    {
                        type: "p",
                        text: "Test category filters on mobile and desktop. Delays can make it harder for buyers to narrow down products.",
                    },
                ],
            },
            {
                heading: "2. Manual trade pricing",
                blocks: [
                    {
                        type: "p",
                        text: "If staff repeatedly correct customer-specific prices, review whether pricing rules can be managed centrally.",
                    },
                ],
            },
            {
                heading: "3. Repeated spreadsheet imports",
                blocks: [
                    {
                        type: "p",
                        text: "Spreadsheets can be useful, but frequent manual imports may indicate that product management tools need improvement.",
                    },
                ],
            },
            {
                heading: "4. Complicated variants and bundles",
                blocks: [
                    {
                        type: "p",
                        text: "Multiple disconnected plugins can make product options difficult to maintain. Review whether the existing platform can support them more simply.",
                    },
                ],
            },
            {
                heading: "5. Unhelpful product search",
                blocks: [
                    {
                        type: "p",
                        text: "Check whether customers can find products by name, SKU and relevant specifications. Improve product data and search configuration where needed.",
                    },
                ],
            },
            {
                heading: "6. What to do next",
                blocks: [
                    {
                        type: "p",
                        text: "Estimate the staff time and customer friction associated with each issue. Fix isolated problems first and consider a rebuild only if the underlying structure prevents effective improvements.",
                    },
                ],
            },
            {
                heading: "7. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we design and develop custom websites and online shops for UK businesses. If you are unsure what needs improving, request a free website review.",
                    },
                ],
            },
        ],
    },
    {
        slug: "how-much-does-a-custom-e-commerce-website-cost-in-the-uk",
        title: "How much does a custom e-commerce website cost in the UK?",
        excerpt:
            "What drives the price of a custom build, where agencies pad quotes, and how to budget for one.",
        listingExcerpt:
            "What drives the price of a custom build, where agencies pad quotes, and how to scope one you can budget for.",
        seoDescription:
            "What drives the price of a custom e-commerce website in the UK, where agencies pad quotes, and how to scope a build you can budget for.",
        category: "ecommerce",
        publishedAt: "2026-02-26",
        updatedAt: "2026-02-26",
        readingMinutes: 1,
        cover: {
            tone: "paper",
            src: "/images/blog/custom-ecommerce-website-cost-uk.webp",
            alt: "Illustration of an online store window with a shopping cart and bag",
            width: 1600,
            height: 800,
        },
        intro: "Custom e-commerce development costs depend on the complexity of the store, not just its page count. As an indicative planning range, the wider website pricing guide estimates e-commerce projects at £2,500–£10,000+, with complex builds potentially costing more.",
        takeaways: [
            "Scope, not page count, is the biggest driver of cost.",
            "Custom pricing, integrations and migrations add the most work.",
            "A phased build lets you launch the parts that earn money first.",
        ],
        sections: [
            {
                heading: "1. Catalogue and pricing requirements",
                blocks: [
                    {
                        type: "p",
                        text: "Product types, variants, filters, trade accounts, personalised pricing and ordering rules influence the amount of development needed.",
                    },
                ],
            },
            {
                heading: "2. Integrations and migration",
                blocks: [
                    {
                        type: "p",
                        text: "Stock, accounting, shipping and payment integrations can increase scope. Moving existing products, customers and URLs also requires planning and testing.",
                    },
                ],
            },
            {
                heading: "3. Compare quotes fairly",
                blocks: [
                    {
                        type: "p",
                        text: "Ask for written deliverables, exclusions, testing, ownership and ongoing support costs. Clarify how changes to scope will be priced rather than comparing headline figures alone.",
                    },
                ],
            },
            {
                heading: "4. Build in phases",
                blocks: [
                    {
                        type: "p",
                        text: "Prioritise product discovery, accurate pricing and reliable checkout. Add advanced features later if they are not essential to launch. Plan the architecture so future improvements remain possible.",
                    },
                ],
            },
            {
                heading: "5. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we build custom websites around your business requirements. Get in touch to discuss your project and explore the options.",
                    },
                ],
            },
        ],
    },
    {
        slug: "why-site-speed-is-a-sales-feature-for-product-businesses",
        title: "Why site speed is a sales feature for product businesses",
        excerpt: "Buyers who know what they want leave when a page hesitates.",
        listingExcerpt:
            "Buyers who know what they want leave when a page hesitates. How much speed matters, and where it is usually lost.",
        seoDescription:
            "Buyers who know what they want leave when a page hesitates. Why site speed is a sales feature for product businesses, and where it is usually lost.",
        category: "web-development",
        publishedAt: "2026-02-04",
        updatedAt: "2026-02-04",
        readingMinutes: 1,
        cover: {
            tone: "accent",
            src: "/images/blog/site-speed-analytics-laptop.webp",
            alt: "Laptop screen showing a website analytics dashboard with live visitors and pageviews",
            width: 1600,
            height: 800,
        },
        intro: "Website speed matters for product businesses because customers repeatedly use category pages, search, product details and checkout. Delays can create friction even when the products and prices are right.",
        takeaways: [
            "Speed matters most on the pages buyers use repeatedly: categories, search and basket.",
            "Most lost time comes from images, apps and scripts, not from hosting.",
            "Fast pages also help search visibility.",
        ],
        sections: [
            {
                heading: "1. Where speed affects sales",
                blocks: [
                    {
                        type: "p",
                        text: "Test the journeys customers use most often, especially on mobile. Slow filters, search results or basket updates can interrupt purchasing decisions.",
                    },
                ],
            },
            {
                heading: "2. Common performance problems",
                blocks: [
                    {
                        type: "p",
                        text: "Large images, unnecessary third-party scripts and inefficient catalogue rendering can cause delays. Hosting and server response times may also contribute.",
                    },
                ],
            },
            {
                heading: "3. Measure before making changes",
                blocks: [
                    {
                        type: "p",
                        text: "Use PageSpeed Insights and available real-user data to identify loading and interaction problems on representative pages. Prioritise the largest measured bottleneck.",
                    },
                ],
            },
            {
                heading: "4. Retest and track outcomes",
                blocks: [
                    {
                        type: "p",
                        text: "Compare performance before and after changes and monitor checkout completion or enquiries. Better speed can support usability and SEO, but it does not guarantee more sales or higher rankings.",
                    },
                ],
            },
            {
                heading: "5. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we design and develop custom websites and online shops for UK businesses. If you are unsure what needs improving, request a free website review.",
                    },
                ],
            },
        ],
    },
    {
        slug: "case-study-a-custom-e-commerce-site-for-a-uk-lighting-retailer",
        // Hidden from the blog, the sitemap and the build until `hidden` is removed.
        hidden: true,
        title: "Case study: a custom e-commerce site for a UK lighting retailer",
        excerpt:
            "Why a lighting and safety supplier left its template, what we built instead, and how the work was scoped.",
        listingExcerpt:
            "Why a lighting and safety supplier left its template, what we built instead, and how the work was scoped.",
        seoDescription:
            "Why a UK lighting and safety supplier left its template, what we built instead, and how the work was scoped. A placeholder case study.",
        category: "web-design",
        publishedAt: "2026-01-14",
        updatedAt: "2026-01-14",
        readingMinutes: 1,
        cover: { tone: "ink" },
        intro: "This case study requires verified project information before publication. The supplied draft does not establish the client’s original problems, delivered functionality or measured results.",
        takeaways: [
            "Each case study follows the same shape: the problem, the build and the result.",
            "Results are reported as the client measured them, not as estimates.",
            "The scope and constraints are explained so that the work can be compared fairly.",
        ],
        sections: [
            {
                heading: "1. The starting point",
                blocks: [
                    {
                        type: "p",
                        text: "Confirm the client’s approved name, previous website setup and specific business requirements.",
                    },
                ],
            },
            {
                heading: "2. The development",
                blocks: [
                    {
                        type: "p",
                        text: "Confirm the catalogue structure, pricing rules, ordering flow and other features actually delivered. Explain why each decision was made.",
                    },
                ],
            },
            {
                heading: "3. The outcome",
                blocks: [
                    {
                        type: "p",
                        text: "Include only verified results or approved client feedback. If measurements are unavailable, describe confirmed deliverables without claiming improvements in sales or performance.",
                    },
                ],
            },
        ],
    },
    {
        slug: "behind-the-build-structuring-a-large-product-catalogue-for-search",
        title: "Behind the build: structuring a large product catalogue for search",
        excerpt:
            "How we model categories, attributes and URLs so that every product and filter page can be found.",
        listingExcerpt:
            "How we model categories, attributes and URLs so that every product and filter page can be found in search.",
        seoDescription:
            "How we model categories, attributes and URLs so that every product and filter page in a large catalogue can be found in search.",
        category: "seo",
        publishedAt: "2025-12-10",
        updatedAt: "2025-12-10",
        readingMinutes: 1,
        cover: { tone: "paper" },
        intro: "A large product catalogue needs a clear data structure so customers can find products and search engines can discover useful pages. Plan categories, attributes and URLs together rather than treating them as separate design tasks.",
        takeaways: [
            "Categories describe where a product lives; attributes describe what it is.",
            "Filter pages worth indexing need stable, readable URLs.",
            "Good structure makes the site faster to build and easier to change.",
        ],
        sections: [
            {
                heading: "1. Categories and attributes",
                blocks: [
                    {
                        type: "p",
                        text: "Categories organise product groups; attributes describe characteristics such as size, material or compatibility. Use consistent attributes to support filtering without creating unnecessary categories.",
                    },
                ],
            },
            {
                heading: "2. Choose useful filter pages",
                blocks: [
                    {
                        type: "p",
                        text: "Give selected filter combinations stable URLs when they serve genuine search demand and provide useful content. Avoid indexing every possible combination, which can create duplicate or low-value pages.",
                    },
                ],
            },
            {
                heading: "3. Manage crawling and indexing",
                blocks: [
                    {
                        type: "p",
                        text: "Use internal links, appropriate canonical tags and indexing controls according to the purpose of each page. Include important indexable pages in the sitemap and check them in Search Console.",
                    },
                ],
            },
            {
                heading: "4. Keep the catalogue maintainable",
                blocks: [
                    {
                        type: "p",
                        text: "Define product fields and category rules centrally so staff can add products without editing templates. Test search, filters and product pages as the catalogue grows.",
                    },
                ],
            },
            {
                heading: "5. Next steps",
                blocks: [
                    {
                        type: "p",
                        text: "At Dashly Studio, we design and develop custom websites and online shops for UK businesses. If you are unsure what needs improving, request a free website review.",
                    },
                ],
            },
        ],
    },
];

/** What the site actually publishes: everything not marked `hidden`. */
export const JOURNAL_ARTICLES = ALL_JOURNAL_ARTICLES.filter(
    (article) => !article.hidden,
);

/** URL-safe id for a section heading, used for the table of contents. */
export function getSectionId(heading) {
    return heading
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function getArticlePath(slug) {
    return `${JOURNAL_PATH}${slug}/`;
}

export function getArticleBySlug(slug) {
    return JOURNAL_ARTICLES.find((article) => article.slug === slug) ?? null;
}

export function getCategory(categoryId) {
    return JOURNAL_CATEGORIES.find((category) => category.id === categoryId);
}

/** Same-category articles first, then the newest of the rest. */
export function getRelatedArticles(article, count = 3) {
    const others = JOURNAL_ARTICLES.filter(
        (item) => item.slug !== article.slug,
    );
    const sameCategory = others.filter(
        (item) => item.category === article.category,
    );
    const rest = others.filter((item) => item.category !== article.category);

    return [...sameCategory, ...rest].slice(0, count);
}

const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
});

export function formatArticleDate(isoDate) {
    return DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}
