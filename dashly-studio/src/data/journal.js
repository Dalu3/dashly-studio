/**
 * Journal (blog) content.
 *
 * Plain JS on purpose: `scripts/postbuild.mjs` imports this file in Node to
 * prerender the no-JS fallback and the sitemap, so it cannot be TypeScript.
 * The shapes are documented with JSDoc and mirrored in
 * `src/components/journal/types.ts`.
 *
 * Every article uses ONE structure, rendered by ONE template
 * (`ArticlePage`): intro, optional key takeaways, optional lead blocks, any
 * number of headed sections, share row, closing CTA and related articles. To add an article,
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
 *   { type: "links", label, items: { label, href }[] }  // external reading
 */

/**
 * Publication gate: real articles are ready for indexing. Hidden drafts are
 * excluded separately from JOURNAL_ARTICLES, routes and the sitemap.
 */
export const JOURNAL_IS_PLACEHOLDER = false;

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
    text: "We’ll review your website, then arrange a call to discuss our findings, improvement ideas and recommended fixes.",
    label: "Get a free website review",
    href: "/#contact",
};

/** Shown at the end of every article and on the journal listing. */
export const JOURNAL_CLOSING_CTA = {
    title: "Get a FREE website review.",
    titleAccent: "FREE",
    text: "Send us your website link. We’ll review it, then arrange a call to discuss our findings, improvement ideas and recommended fixes.",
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
        seoTitle: "What makes a good business website?",
        title: "What makes a good business website? A practical guide for business owners",
        excerpt:
            "What a good business website does, how to spot common problems and which fixes to make first.",
        listingExcerpt:
            "A practical guide for business owners: what a good website does, how to find what is going wrong and a 30-minute audit you can run yourself.",
        seoDescription:
            "What makes a good business website? Clear messaging, trust, mobile usability, speed, SEO and useful features, plus a 30-minute audit to prioritise fixes.",
        category: "web-design",
        publishedAt: "2026-11-26",
        updatedAt: "2026-12-09",
        readingMinutes: 14,
        cover: {
            tone: "ink",
            src: "/images/blog/what-makes-good-business-website-illustration.webp",
            alt: "Illustration of a browser window with an image, text lines and a call-to-action button being clicked",
            width: 1600,
            height: 800,
        },
        intro: "A good business website does more than present your products or services. It helps customers find your business, understand what you offer, trust your company and take the next step without unnecessary effort.",
        takeaways: [
            "A good website makes it easy for customers to understand your offer, find information and make a decision.",
            "Website speed, mobile usability, SEO and reliable functionality are just as important as visual design.",
            "Analytics can help you identify where customers experience difficulties instead of relying on guesswork.",
            "The right website features should solve specific customer or business problems.",
            "Not every website problem requires a complete redesign. Sometimes a small, targeted improvement is enough."
        ],
        lead: [
            {
                "type": "p",
                "text": "A website can look professional and still lose potential customers because of unclear pricing, slow loading times, complicated navigation or a broken enquiry form."
            },
            {
                "type": "p",
                "text": "So how do you know whether your website is actually doing its job? This guide explains what makes a good business website, how to identify common problems and what you can do to improve them."
            }
        ],
        sections: [
            {
                "heading": "1. Customers should immediately understand what you offer",
                "blocks": [
                    {
                        "type": "p",
                        "text": "When someone visits your website for the first time, they should be able to understand three things:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "What your business offers.",
                            "Who your products or services are for.",
                            "What they can do next."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Many businesses use attractive but vague headlines that say very little about what they actually do."
                    },
                    {
                        "type": "table",
                        columnLayout: "description",
                        "head": [
                            "Unclear headline",
                            "More effective headline"
                        ],
                        "rows": [
                            [
                                "Bringing your vision to life",
                                "Bespoke kitchens designed and installed in Aberdeen"
                            ],
                            [
                                "Discover something extraordinary",
                                "Handcrafted jewellery made in Scotland"
                            ],
                            [
                                "Your journey starts here",
                                "Private guided tours of the Isle of Skye"
                            ],
                            [
                                "Solutions for every business",
                                "Accounting and bookkeeping services for UK small businesses"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Your homepage should introduce your business clearly before asking visitors to explore further. Include a relevant photograph, a short explanation of your offer and a clear action, such as viewing products, booking a consultation or requesting a quote."
                    },
                    {
                        "type": "note",
                        "text": "How to test it: show your homepage to someone unfamiliar with your business. Ask them to look at it for five seconds, then explain what your company does. If they struggle to answer, your messaging may need improvement."
                    }
                ]
            },
            {
                "heading": "2. Your website should answer the questions customers actually have",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Customers often visit a website because they need specific information before making a decision. For an online shop, that might include delivery costs, product sizes, ingredients or returns. For a service business, it might be pricing, availability, location or how the process works."
                    },
                    {
                        "type": "p",
                        "text": "If customers cannot find these answers, they may contact your team unnecessarily or leave the website altogether. Start by reviewing the questions you regularly receive through email, Instagram, WhatsApp and telephone calls."
                    },
                    {
                        "type": "table",
                        columnLayout: "description",
                        "head": [
                            "Business type",
                            "Information customers need"
                        ],
                        "rows": [
                            [
                                "Furniture maker",
                                "Materials, dimensions, customisation options, lead times and delivery"
                            ],
                            [
                                "Beauty brand",
                                "Ingredients, product benefits, suitability and instructions"
                            ],
                            [
                                "Hotel",
                                "Room availability, facilities, check-in times and cancellation policies"
                            ],
                            [
                                "Tour operator",
                                "Tour duration, meeting points, group sizes and what is included"
                            ],
                            [
                                "Professional services",
                                "Pricing approach, experience, process and expected timelines"
                            ],
                            [
                                "Online shop",
                                "Product availability, delivery costs, payment options and returns"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Place important information where customers need it. Delivery information, for example, should be easy to find on product pages rather than hidden in a separate policy page. A good website reduces the amount of work customers need to do before making a decision."
                    }
                ]
            },
            {
                "heading": "3. Build trust with evidence, not just promises",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Statements such as “excellent customer service” or “high-quality products” are easy to make. Customers need evidence that helps them decide whether to trust your business. Depending on your industry, useful trust signals include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Genuine customer reviews.",
                            "Photographs of completed projects.",
                            "Case studies explaining the work and its results.",
                            "Relevant qualifications and certifications.",
                            "Real photographs of your team or workspace.",
                            "Clear contact information.",
                            "Transparent delivery, cancellation and returns policies.",
                            "Information about warranties and guarantees."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For a furniture maker, photographs of completed installations may be more valuable than a long company introduction. For an online skincare shop, detailed ingredient information and relevant customer reviews may be more useful."
                    },
                    {
                        "type": "p",
                        "text": "Place this evidence close to the point where customers make decisions. A relevant testimonial beside an enquiry form can be more useful than dozens of reviews on a separate page."
                    },
                    {
                        "type": "p",
                        "text": "UK registered companies must also display certain company information on their websites, including their registered company name, registration number, registered office address and place of registration."
                    }
                ]
            },
            {
                "heading": "4. Make it easy for customers to take the next step",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Every important page should have a clear purpose. A product page should help customers decide whether to buy. A service page should help them understand the service and make an enquiry. A booking page should make it easy to select an available date and complete a reservation. Buttons should clearly describe what happens next."
                    },
                    {
                        "type": "table",
                        columnLayout: "description",
                        "head": [
                            "Generic button",
                            "More useful alternative"
                        ],
                        "rows": [
                            [
                                "Learn more",
                                "Explore our kitchen designs"
                            ],
                            [
                                "Submit",
                                "Request a free quote"
                            ],
                            [
                                "Click here",
                                "Check available dates"
                            ],
                            [
                                "Get started",
                                "Book your consultation"
                            ],
                            [
                                "Contact us",
                                "Ask about a custom order"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Review the entire customer journey, not just individual pages. For example, an online shop customer may need to:"
                    },
                    {
                        "type": "list",
                        "ordered": true,
                        "items": [
                            "Find a suitable product.",
                            "Choose a size, colour or other option.",
                            "Check delivery information.",
                            "Add the product to their basket.",
                            "Complete payment.",
                            "Receive an order confirmation."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Test each stage yourself. Look for unnecessary steps, confusing instructions, unexpected costs and missing information."
                    },
                    {
                        "type": "p",
                        "text": "For enquiry forms, only request information you genuinely need. A customer should not have to complete ten fields when their name, email address and a short description would be enough to start a conversation. Always provide a clear confirmation after a successful enquiry, booking or purchase."
                    }
                ]
            },
            {
                "heading": "5. Your website must work properly on mobile devices",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A website that looks good on a laptop may still be difficult to use on a phone. Mobile usability involves more than fitting content onto a smaller screen. Customers should be able to read information, navigate pages, select products and complete forms comfortably. Open your website on a real phone and check the following:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Is the text readable without zooming?",
                            "Are buttons easy to tap?",
                            "Does the navigation menu work properly?",
                            "Can customers close pop-ups easily?",
                            "Do images fit the screen?",
                            "Are forms comfortable to complete?",
                            "Does the checkout work without errors?",
                            "Can customers find important information without excessive scrolling?"
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Pay particular attention to pop-ups, large banners and floating elements. These may occupy a small part of a desktop screen but cover important content on mobile devices."
                    },
                    {
                        "type": "p",
                        "text": "Accessibility matters too. Use sufficient colour contrast, meaningful image descriptions, clearly labelled form fields and keyboard-friendly navigation. These improvements help people with disabilities and also make the website easier to use in everyday situations."
                    }
                ]
            },
            {
                "heading": "6. Website speed affects the customer experience",
                "blocks": [
                    {
                        "type": "p",
                        "text": "[Slow websites](/blog/why-site-speed-is-a-sales-feature-for-product-businesses/) can make browsing frustrating, particularly when customers are using mobile data. Large images, unnecessary scripts, third-party integrations and inefficient code can all contribute to performance problems."
                    },
                    {
                        "type": "p",
                        "text": "You can check your website for free and review both the mobile and desktop results. Google uses three Core Web Vitals to assess important aspects of website performance."
                    },
                    {
                        "type": "links",
                        "label": "Free tool",
                        "items": [
                            {
                                "label": "Google PageSpeed Insights",
                                "href": "https://pagespeed.web.dev/"
                            }
                        ]
                    },
                    {
                        "type": "table",
                        "head": [
                            "Metric",
                            "Recommended result",
                            "What it measures"
                        ],
                        "rows": [
                            [
                                "Largest Contentful Paint (LCP)",
                                "2.5 seconds or less",
                                "How quickly the main visible content loads"
                            ],
                            [
                                "Interaction to Next Paint (INP)",
                                "200 milliseconds or less",
                                "How quickly the website responds to interactions"
                            ],
                            [
                                "Cumulative Layout Shift (CLS)",
                                "0.1 or less",
                                "How much content unexpectedly moves during loading"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "These thresholds are assessed at the 75th percentile of real-user experiences when sufficient field data is available."
                    },
                    {
                        "type": "h3",
                        "text": "Common website performance problems"
                    },
                    {
                        "type": "table",
                        columnLayout: "description",
                        "head": [
                            "Problem",
                            "Possible solution"
                        ],
                        "rows": [
                            [
                                "Large product photographs",
                                "Compress images and use modern formats such as WebP or AVIF"
                            ],
                            [
                                "Slow-loading homepage banner",
                                "Optimise the main image and prioritise its loading"
                            ],
                            [
                                "Too many external scripts",
                                "Remove unnecessary integrations and review when scripts load"
                            ],
                            [
                                "Content moving during loading",
                                "Reserve space for images, banners and other elements"
                            ],
                            [
                                "Slow response when clicking buttons",
                                "Reduce unnecessary JavaScript and investigate processing delays"
                            ],
                            [
                                "Slow server response",
                                "Review hosting, caching and backend performance"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Do not focus exclusively on achieving a PageSpeed score of 100. The goal is to provide a fast and reliable experience for real customers. Laboratory test results can vary between tests and may differ from actual visitor experiences, so where available, use real-user data alongside diagnostic reports."
                    }
                ]
            },
            {
                "heading": "7. A good website should be easy to find on Google",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Even a well-designed website has limited value if potential customers cannot discover it. [Search engine optimisation, or SEO](/blog/what-is-seo-and-why-does-your-business-need-it/), helps search engines understand your website and connect relevant pages with people searching for your products or services. Start with these basic checks."
                    },
                    {
                        "type": "h3",
                        "text": "Check whether Google can find your pages"
                    },
                    {
                        "type": "p",
                        "text": "Google Search Console is a free tool that shows how your website appears in Google Search. It allows you to check whether important pages are indexed, which search terms bring visitors to your website and whether Google has identified technical issues. Use the URL Inspection tool to check individual pages."
                    },
                    {
                        "type": "links",
                        "label": "Free tool",
                        "items": [
                            {
                                "label": "Google Search Console",
                                "href": "https://search.google.com/search-console/"
                            }
                        ]
                    },
                    {
                        "type": "h3",
                        "text": "Give every important page a clear title"
                    },
                    {
                        "type": "p",
                        "text": "Different pages should have titles that accurately describe their content. For example, an online coffee shop should avoid using the same title for every product."
                    },
                    {
                        "type": "table",
                        columnLayout: "description",
                        "head": [
                            "Generic title",
                            "More descriptive title"
                        ],
                        "rows": [
                            [
                                "Products – Coffee Shop",
                                "Brazilian Single Origin Coffee Beans"
                            ],
                            [
                                "Products – Coffee Shop",
                                "Colombian Medium Roast Coffee Beans"
                            ],
                            [
                                "Products – Coffee Shop",
                                "Monthly Coffee Subscription"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Descriptive titles help customers and search engines understand the difference between pages."
                    },
                    {
                        "type": "h3",
                        "text": "Create content around what customers search for"
                    },
                    {
                        "type": "p",
                        "text": "A furniture company might create separate pages for fitted wardrobes, bespoke kitchens and custom shelving rather than placing every service on one general page. A tour operator might create individual pages for private tours, photography tours and day trips. Each page should provide genuinely useful information about that particular service."
                    },
                    {
                        "type": "p",
                        "text": "For businesses serving a local area, accurate location information and an up-to-date Google Business Profile are also important."
                    },
                    {
                        "type": "p",
                        "text": "SEO takes time, and no individual change guarantees higher rankings. However, a clear website structure and useful content provide a stronger foundation for search visibility."
                    }
                ]
            },
            {
                "heading": "8. Choose website features that solve real business problems",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A good website does not necessarily need dozens of advanced features. It needs the right functionality for its customers and the business behind it. Before investing in a new feature, identify the problem it should solve."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Business problem",
                            "Potential website feature"
                        ],
                        "columnLayout": "balanced",
                        "rows": [
                            [
                                "Customers struggle to choose between products",
                                "Product recommendation quiz"
                            ],
                            [
                                "Customers frequently request price estimates",
                                "Interactive price calculator"
                            ],
                            [
                                "Staff spend time answering repetitive questions",
                                "FAQ system or chatbot"
                            ],
                            [
                                "Customers want to personalise products",
                                "Product configurator"
                            ],
                            [
                                "Bookings are managed manually through messages",
                                "Online booking system"
                            ],
                            [
                                "Customers regularly purchase the same products",
                                "Subscriptions or easy reordering"
                            ],
                            [
                                "Wholesale orders are handled through email",
                                "Dedicated trade customer portal"
                            ],
                            [
                                "Customers struggle to find physical retailers",
                                "Interactive stockist map"
                            ],
                            [
                                "Customers want to create personalised gifts",
                                "Build-your-own gift box"
                            ],
                            [
                                "Business data is spread across different systems",
                                "Centralised management dashboard"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, a skincare brand could introduce a short quiz that recommends products based on customer preferences. A flooring supplier could offer a calculator that estimates how much flooring is required for a room. A furniture business could allow customers to choose dimensions, materials and finishes before submitting an enquiry."
                    },
                    {
                        "type": "p",
                        "text": "These features should make decisions easier, reduce repetitive work or improve the customer experience. If a feature does not provide a clear benefit, it may introduce unnecessary development and maintenance costs."
                    }
                ]
            },
            {
                "heading": "9. Your website should be easy for your team to manage",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A website should support your business after launch, not create additional work. Business owners should be able to manage routine updates without contacting a developer every time something changes. Depending on the business, a content management system or administration dashboard should allow authorised team members to:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Add and edit products or services.",
                            "Update prices and availability.",
                            "Change website text and photographs.",
                            "Manage orders, bookings and enquiries.",
                            "Create discounts and promotional offers.",
                            "Update opening hours and contact information.",
                            "Review relevant business statistics.",
                            "Manage staff access and permissions."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "An online shop might also need stock management, invoice information and sales reporting. A hospitality business might need booking calendars and guest enquiry management. The administration system should reflect how your business actually operates."
                    },
                    {
                        "type": "p",
                        "text": "If your team regularly copies information between spreadsheets, emails and different platforms, there may be opportunities to simplify or automate those processes."
                    }
                ]
            },
            {
                "heading": "10. Use analytics to understand what is happening on your website",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Many businesses make website decisions based on personal preferences rather than customer behaviour. Analytics tools can help you identify where problems occur and decide which improvements deserve attention."
                    },
                    {
                        "type": "h3",
                        "text": "Google Analytics 4"
                    },
                    {
                        "type": "p",
                        "text": "Google Analytics helps you understand how visitors arrive at your website and what they do after arriving. You can track important actions such as purchases, submitted enquiries, bookings and interactions with specific website features. For example, if a product receives many visits but few purchases, you could investigate its pricing, product information, delivery costs or checkout experience."
                    },
                    {
                        "type": "links",
                        "label": "Free tool",
                        "items": [
                            {
                                "label": "Google Analytics",
                                "href": "https://analytics.google.com/"
                            }
                        ]
                    },
                    {
                        "type": "h3",
                        "text": "Google Search Console"
                    },
                    {
                        "type": "p",
                        "text": "Google Search Console focuses on your website’s visibility in Google Search. It can help you identify:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Search terms that bring visitors to your website.",
                            "Pages receiving impressions but relatively few clicks.",
                            "Important pages that are not indexed.",
                            "Changes in organic search traffic."
                        ]
                    },
                    {
                        "type": "h3",
                        "text": "Microsoft Clarity"
                    },
                    {
                        "type": "p",
                        "text": "Microsoft Clarity provides heatmaps and session recordings that help you understand how visitors interact with your website. You can investigate whether customers repeatedly click elements that are not interactive, overlook important buttons or experience difficulties completing forms. For example, if several recordings show customers repeatedly opening and closing the mobile navigation menu, it may be worth investigating whether the menu is confusing or difficult to use."
                    },
                    {
                        "type": "links",
                        "label": "Free tool",
                        "items": [
                            {
                                "label": "Microsoft Clarity",
                                "href": "https://clarity.microsoft.com/"
                            }
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Analytics and session recordings should be implemented with appropriate privacy protections, consent controls and masking of sensitive information, in accordance with applicable UK data protection and cookie requirements."
                    },
                    {
                        "type": "h3",
                        "text": "Focus on meaningful business outcomes"
                    },
                    {
                        "type": "p",
                        "text": "The most useful measurements depend on your business."
                    },
                    {
                        "type": "table",
                        columnLayout: "description",
                        "head": [
                            "Business type",
                            "Useful measurements"
                        ],
                        "rows": [
                            [
                                "Online shop",
                                "Purchases, conversion rate, average order value and repeat purchases"
                            ],
                            [
                                "Service business",
                                "Qualified enquiries, completed forms and consultation bookings"
                            ],
                            [
                                "Hotel",
                                "Direct bookings and booking completion rate"
                            ],
                            [
                                "Wholesale business",
                                "Trade enquiries, repeat orders and account registrations"
                            ],
                            [
                                "Local business",
                                "Relevant enquiries, appointment bookings and telephone clicks"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Website traffic alone does not tell you whether your website is successful. Focus on whether visitors complete actions that matter to your business."
                    }
                ]
            },
            {
                "heading": "11. Your website should remain reliable after launch",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Websites require ongoing attention. Products change, integrations are updated, links become outdated and technical problems can appear over time. Create a regular maintenance routine."
                    },
                    {
                        "type": "table",
                        columnLayout: "description",
                        "head": [
                            "Frequency",
                            "What to check"
                        ],
                        "rows": [
                            [
                                "Weekly",
                                "Important enquiry forms, order notifications and booking functionality"
                            ],
                            [
                                "Monthly",
                                "Mobile usability, broken links, prices, stock and opening hours"
                            ],
                            [
                                "Quarterly",
                                "Website performance, analytics, SEO and outdated content"
                            ],
                            [
                                "Regularly, according to your setup",
                                "Security updates, backups, access permissions and recovery procedures"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Do not assume that an enquiry form works simply because it displays a success message. Submit a test enquiry and confirm that it reaches the correct person. For online shops, regularly test the checkout and order confirmation process."
                    },
                    {
                        "type": "p",
                        "text": "Reliable functionality is more important than adding new visual elements to a website that already has unresolved technical problems."
                    }
                ]
            },
            {
                "heading": "12. How to identify what is wrong with your website",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Different problems require different solutions. A website redesign may improve the visual experience, but it will not automatically fix every issue. Use the following table to identify where to investigate first."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Problem",
                            "What to investigate",
                            "Possible improvement"
                        ],
                        "rows": [
                            [
                                "Visitors arrive but rarely enquire",
                                "Messaging, calls to action, trust signals and forms",
                                "Clarify the offer and simplify enquiries"
                            ],
                            [
                                "Customers add products to their basket but do not purchase",
                                "Delivery costs, payment options and checkout errors",
                                "Make costs transparent and simplify checkout"
                            ],
                            [
                                "Website receives little organic traffic",
                                "Indexing, search demand, content and competition",
                                "Improve technical SEO and relevant content"
                            ],
                            [
                                "Mobile visitors leave without taking action",
                                "Mobile layout, loading speed and usability",
                                "Investigate mobile-specific problems"
                            ],
                            [
                                "Customers repeatedly ask the same questions",
                                "Missing or difficult-to-find information",
                                "Improve product and service pages"
                            ],
                            [
                                "Staff spend too much time managing orders",
                                "Manual processes and disconnected systems",
                                "Introduce automation or management tools"
                            ],
                            [
                                "Enquiries never reach the business",
                                "Form functionality, email delivery and integrations",
                                "Repair the enquiry process"
                            ],
                            [
                                "Customers struggle to choose products",
                                "Product information, navigation and comparison options",
                                "Add filters, comparisons or recommendations"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "These are starting points for investigation, not automatic diagnoses. Use analytics, customer feedback and practical testing to establish the actual cause."
                    }
                ]
            },
            {
                "heading": "13. A 30-minute website audit you can do yourself",
                "blocks": [
                    {
                        "type": "p",
                        "text": "You do not need technical knowledge to identify many common website problems. Set aside 30 minutes and complete the following checks."
                    },
                    {
                        "type": "h3",
                        "text": "Minutes 1–5: First impressions"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Open your homepage on a phone.",
                            "Check whether your main heading clearly explains what you offer.",
                            "Find your primary call to action.",
                            "Check whether your contact details are easy to locate.",
                            "Look for outdated information or distracting pop-ups."
                        ]
                    },
                    {
                        "type": "h3",
                        "text": "Minutes 6–10: Customer journey"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Find a specific product or service.",
                            "Check its price or pricing information.",
                            "Find delivery details, availability or relevant terms.",
                            "Complete a test enquiry or go through the booking or checkout process.",
                            "Check whether the next steps are clearly explained."
                        ]
                    },
                    {
                        "type": "h3",
                        "text": "Minutes 11–15: Website performance"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Open Google PageSpeed Insights.",
                            "Test your homepage and one important product or service page.",
                            "Review mobile performance.",
                            "Check the Core Web Vitals results where available.",
                            "Note the main performance recommendations."
                        ]
                    },
                    {
                        "type": "h3",
                        "text": "Minutes 16–20: Google visibility"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Open Google Search Console if you have it connected.",
                            "Check whether your most important pages are indexed.",
                            "Review search terms and popular landing pages.",
                            "Check whether page titles accurately describe their content."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "If you have not set up Search Console, make this one of your next actions."
                    },
                    {
                        "type": "h3",
                        "text": "Minutes 21–25: Trust and content"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Check whether your reviews are relevant and up to date.",
                            "Review product photographs or project examples.",
                            "Check delivery, returns and cancellation information.",
                            "Confirm that business details and contact information are accurate."
                        ]
                    },
                    {
                        "type": "h3",
                        "text": "Minutes 26–30: Business management"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Check whether your team can update important information.",
                            "Confirm that test enquiries reach the correct inbox.",
                            "Review any repetitive tasks that could be automated.",
                            "Write down the three most important problems you identified."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For a more reliable usability test, ask someone unfamiliar with your business to complete a real task without instructions. For example:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Find a suitable gift under £30 and check when it could arrive.",
                            "Find out whether the company makes fitted wardrobes and request a quote.",
                            "Find an available private tour for two people.",
                            "Choose a skincare product suitable for a particular preference."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Watch where they hesitate, what they cannot find and whether they complete the task without help."
                    }
                ]
            },
            {
                "heading": "14. Which website improvements should you prioritise?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "You do not need to fix everything at once. Start with problems that prevent customers from completing important actions or create unnecessary risks for your business."
                    },
                    {
                        "type": "table",
                        columnLayout: "description",
                        "head": [
                            "Priority",
                            "Examples"
                        ],
                        "rows": [
                            [
                                "Critical",
                                "Broken checkout, failed enquiries, security issues and incorrect payment functionality"
                            ],
                            [
                                "High",
                                "Poor mobile usability, inaccessible forms, missing pricing information and serious loading problems"
                            ],
                            [
                                "Medium",
                                "Weak SEO, confusing navigation, outdated content and insufficient customer information"
                            ],
                            [
                                "Growth opportunities",
                                "Product quizzes, subscriptions, custom dashboards and business automation"
                            ],
                            [
                                "Cosmetic",
                                "Minor visual changes, decorative animations and non-essential design adjustments"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "The exact priority depends on your business goals and the problems your customers experience. Sometimes improving one product page, repairing a form or simplifying the checkout can be more valuable than redesigning the entire website."
                    },
                    {
                        "type": "p",
                        "text": "However, if your existing website is difficult to maintain, has widespread usability problems or cannot support the functionality your business needs, a more substantial rebuild may be worth considering."
                    },
                ]
            },
            {
                "heading": "Final thoughts",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A good business website should make life easier for both customers and the people running the business. Customers should be able to find information, make decisions and complete purchases or enquiries without unnecessary difficulties. Business owners should be able to manage their websites, understand customer behaviour and introduce new functionality as their businesses grow."
                    },
                    {
                        "type": "p",
                        "text": "The best improvements start with identifying a real problem, understanding its cause and choosing a solution that supports your business goals."
                    }
                ]
            }
        ],
    },
    {
        slug: "wix-vs-custom-websites-which-is-better-for-your-business",
        seoTitle: "Wix vs custom websites: a business guide",
        title: "Wix vs custom websites: which is better for your business?",
        excerpt:
            "Compare Wix and custom websites across design, functionality, SEO, ownership and long-term costs.",
        listingExcerpt:
            "Explore Wix and custom development, from e-commerce and management tools to performance, integrations, migration and three-year costs.",
        seoDescription:
            "Wix vs custom websites: compare design, functionality, e-commerce, SEO, performance, ownership and costs to choose the right solution for your business.",
        category: "web-development",
        publishedAt: "2026-11-04",
        updatedAt: "2026-12-09",
        readingMinutes: 16,
        cover: {
            tone: "accent",
            src: "/images/blog/wix-vs-custom-website-builder-vs-code.webp",
            alt: "Illustration comparing a Wix drag-and-drop website with a custom-coded website, separated by VS",
            width: 1600,
            height: 800,
        },
        "intro": "Wix makes it possible to create a website without writing code. It offers ready-made designs, visual editing tools, hosting and built-in business features, making it an attractive option for many small businesses.",
        "lead": [
            {
                "type": "p",
                "text": "Custom website development takes a different approach. Instead of adapting your business requirements to an existing platform, developers build the website around your specific needs."
            },
            {
                "type": "p",
                "text": "Both approaches have advantages and disadvantages. The right choice depends on your budget, business operations, technical requirements and plans for growth."
            },
            {
                "type": "p",
                "text": "This guide compares Wix and custom websites to help you make an informed decision."
            }
        ],
        "takeaways": [
            "Wix is a practical option for businesses with straightforward website requirements and limited initial budgets.",
            "Custom websites offer greater control over design, functionality, integrations and technical architecture.",
            "Both approaches can support SEO, e-commerce and professional design.",
            "Custom development becomes particularly valuable when standard tools cannot support your business processes efficiently.",
            "Compare the total cost of running your website, not just the initial development price."
        ],
        "sections": [
            {
                "heading": "1. Wix vs custom websites",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Wix is a hosted website-building platform that allows businesses to create and manage websites through a visual editor."
                    },
                    {
                        "type": "p",
                        "text": "It provides a range of built-in tools, including:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Website templates and visual design tools.",
                            "Hosting and SSL certificates.",
                            "E-commerce functionality.",
                            "Online booking systems.",
                            "Contact forms.",
                            "Marketing tools.",
                            "SEO settings.",
                            "Business management dashboards.",
                            "Third-party applications and integrations."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Wix also offers development tools, including Velo, which allow developers to introduce additional functionality through code."
                    },
                    {
                        "type": "p",
                        "text": "A custom website is developed using technologies selected according to the project’s requirements. Developers can create the design, customer-facing functionality, database structure and administration system specifically for the business."
                    },
                    {
                        "type": "p",
                        "text": "Here is how the two approaches compare."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Feature",
                            "Wix",
                            "Custom website"
                        ],
                        "rows": [
                            [
                                "Initial investment",
                                "Generally lower",
                                "Generally higher"
                            ],
                            [
                                "Launch time",
                                "Usually shorter",
                                "Depends on complexity"
                            ],
                            [
                                "Design flexibility",
                                "Within platform capabilities",
                                "Extensive"
                            ],
                            [
                                "Custom functionality",
                                "Built-in tools, apps and Velo",
                                "Developed around business requirements"
                            ],
                            [
                                "Hosting",
                                "Included in the platform",
                                "Selected separately"
                            ],
                            [
                                "Website management",
                                "Existing Wix dashboard",
                                "Standard or bespoke administration system"
                            ],
                            [
                                "Technical maintenance",
                                "Core platform managed by Wix",
                                "Managed by the business or developer"
                            ],
                            [
                                "Source code portability",
                                "Limited",
                                "Depends on architecture and agreement"
                            ],
                            [
                                "Integrations",
                                "Existing integrations and development tools",
                                "Custom integrations where technically possible"
                            ],
                            [
                                "Scalability",
                                "Within platform capabilities",
                                "Depends on architecture"
                            ]
                        ]
                    }
                ]
            },
            {
                "heading": "2. Design flexibility",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Wix provides a wide selection of templates and visual editing tools. Businesses can customise colours, typography, images, layouts and other design elements without building everything from scratch."
                    },
                    {
                        "type": "p",
                        "text": "Wix Studio also offers more advanced responsive design capabilities for professional designers and agencies."
                    },
                    {
                        "type": "p",
                        "text": "For many businesses, these tools provide sufficient flexibility."
                    },
                    {
                        "type": "p",
                        "text": "Custom development becomes more relevant when the website requires a particular layout, unusual interactions or a customer journey that does not fit standard website structures."
                    },
                    {
                        "type": "p",
                        "text": "For example, a lighting retailer may want customers to browse products by room, compare technical specifications, select different finishes and view compatible accessories within one interface."
                    },
                    {
                        "type": "p",
                        "text": "A furniture manufacturer may need an interactive product configurator that updates the design as customers select materials and dimensions."
                    },
                    {
                        "type": "p",
                        "text": "These experiences can be designed around the products themselves rather than an existing page structure."
                    },
                    {
                        "type": "p",
                        "text": "However, a custom website is not automatically better designed. The quality of the result depends on the design process, development and understanding of the target audience."
                    }
                ]
            },
            {
                "heading": "3. Features and functionality",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Wix supports many common business requirements through its built-in tools, application marketplace and development capabilities."
                    },
                    {
                        "type": "p",
                        "text": "The main difference becomes apparent when a business needs functionality that follows specific rules or connects several processes."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Business requirement",
                            "Wix approach",
                            "Custom approach"
                        ],
                        "rows": [
                            [
                                "Contact forms",
                                "Built-in forms and automation",
                                "Custom fields, validation and routing"
                            ],
                            [
                                "Online bookings",
                                "Wix Bookings",
                                "Booking rules tailored to the business"
                            ],
                            [
                                "Product recommendations",
                                "Applications or custom development",
                                "Bespoke recommendation logic"
                            ],
                            [
                                "Product customisation",
                                "Product options, apps or extensions",
                                "Custom product configurator"
                            ],
                            [
                                "Wholesale ordering",
                                "Existing tools, apps or custom development",
                                "Dedicated trade customer portal"
                            ],
                            [
                                "Promotional offers",
                                "Platform-supported discounts and apps",
                                "Custom promotional rules"
                            ],
                            [
                                "Business reporting",
                                "Built-in reports and integrations",
                                "Reports based on specific business requirements"
                            ],
                            [
                                "External systems",
                                "Available integrations and APIs",
                                "Bespoke integrations using available APIs"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "The question is not simply whether Wix can support a particular feature. Many advanced features are technically possible."
                    },
                    {
                        "type": "p",
                        "text": "Instead, consider how much development is required, whether the feature works reliably and whether your team can manage it easily."
                    },
                    {
                        "type": "h3",
                        "text": "Example: custom promotional offers"
                    },
                    {
                        "type": "p",
                        "text": "Imagine an online beauty retailer wants to introduce an automatic offer:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Customers purchase two eligible products.",
                            "They receive a third eligible product for free.",
                            "The offer applies only to selected categories.",
                            "Certain products are excluded.",
                            "The offer cannot be combined with specific discount codes.",
                            "The administration dashboard records how often the offer is used."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Before choosing a platform, the business should check whether all these rules can be implemented and managed through its existing tools."
                    },
                    {
                        "type": "p",
                        "text": "If not, bespoke development may provide a more suitable solution."
                    }
                ]
            },
            {
                "heading": "4. E-commerce capabilities",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Wix offers e-commerce tools that allow businesses to sell products online, manage orders, accept payments and organise their inventory."
                    },
                    {
                        "type": "p",
                        "text": "It can be a suitable choice for businesses with relatively straightforward product catalogues and standard purchasing processes."
                    },
                    {
                        "type": "p",
                        "text": "However, more complex product businesses may require additional capabilities."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Requirement",
                            "Example"
                        ],
                        "rows": [
                            [
                                "Advanced product filtering",
                                "Filtering lighting products by dimensions, finish, bulb type and room"
                            ],
                            [
                                "Product configurators",
                                "Creating furniture with selected materials and measurements"
                            ],
                            [
                                "Personalised recommendations",
                                "Recommending skincare products through a questionnaire"
                            ],
                            [
                                "Custom bundles",
                                "Allowing customers to build their own gift boxes"
                            ],
                            [
                                "Wholesale pricing",
                                "Displaying different prices for approved trade customers"
                            ],
                            [
                                "Advanced stock management",
                                "Synchronising inventory across multiple warehouses"
                            ],
                            [
                                "Custom delivery rules",
                                "Calculating delivery based on product dimensions and location"
                            ],
                            [
                                "Business reporting",
                                "Tracking profitability, order sources and promotional performance"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Some of these requirements can be implemented within Wix. Others may require additional applications, Velo development or external systems."
                    },
                    {
                        "type": "p",
                        "text": "Custom development allows the purchasing process and supporting business tools to be designed together."
                    },
                    {
                        "type": "p",
                        "text": "For an established product business, this can be particularly valuable when the website needs to support more than standard online transactions."
                    }
                ]
            },
            {
                "heading": "5. Website management",
                "blocks": [
                    {
                        "type": "p",
                        "text": "The administration dashboard is an important part of any business website."
                    },
                    {
                        "type": "p",
                        "text": "Wix provides an existing management interface for common activities such as updating content, managing products, reviewing orders and accessing business reports."
                    },
                    {
                        "type": "p",
                        "text": "This can reduce development costs because these tools are already available."
                    },
                    {
                        "type": "p",
                        "text": "A custom website can use an existing content management system or include a bespoke administration dashboard."
                    },
                    {
                        "type": "p",
                        "text": "For example, a custom e-commerce dashboard could allow a business to manage:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Products and categories.",
                            "Website content and homepage sections.",
                            "Prices and stock availability.",
                            "Orders and delivery information.",
                            "Automatic promotional offers.",
                            "Invoices.",
                            "Wholesale customer accounts.",
                            "Sales reports.",
                            "Order sources.",
                            "Staff permissions."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "The advantage is not simply having more features. It is having tools that match the way your team works."
                    },
                    {
                        "type": "p",
                        "text": "If your staff regularly move information between spreadsheets, emails and separate platforms, a custom dashboard may help simplify those processes."
                    },
                    {
                        "type": "p",
                        "text": "Before making a decision, identify the tasks your team performs most frequently and compare how each solution would support them."
                    }
                ]
            },
            {
                "heading": "6. SEO capabilities",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A common misconception is that Wix websites cannot rank well on Google."
                    },
                    {
                        "type": "p",
                        "text": "Wix supports many important [SEO features](/blog/what-is-seo-and-why-does-your-business-need-it/), including:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Custom page titles and meta descriptions.",
                            "Editable URLs.",
                            "XML sitemaps.",
                            "Redirect management.",
                            "Canonical tags.",
                            "Structured data.",
                            "Image alternative text.",
                            "Google Search Console integration."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For many small and medium-sized businesses, these capabilities are sufficient to establish a strong SEO foundation."
                    },
                    {
                        "type": "p",
                        "text": "Custom development offers additional control over technical implementation."
                    },
                    {
                        "type": "p",
                        "text": "This can be particularly useful for websites with [large product catalogues](/blog/behind-the-build-structuring-a-large-product-catalogue-for-search/), complex filtering systems or unusual content structures."
                    },
                    {
                        "type": "p",
                        "text": "For example, an online shop with thousands of products may need carefully managed category pages, pagination, filtering URLs, canonical tags and indexing rules."
                    },
                    {
                        "type": "p",
                        "text": "A custom architecture allows developers to make these decisions according to the catalogue’s specific requirements."
                    },
                    {
                        "type": "p",
                        "text": "However, neither Wix nor custom development guarantees higher rankings."
                    },
                    {
                        "type": "p",
                        "text": "Search visibility also depends on content quality, competition, backlinks, website usability and technical implementation."
                    },
                    {
                        "type": "p",
                        "text": "Use Google Search Console to understand how your existing website performs before deciding whether changing platforms would address your SEO problems."
                    }
                ]
            },
            {
                "heading": "7. Website performance",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Website performance depends on several factors, including images, fonts, scripts, hosting, third-party integrations and the way content is loaded."
                    },
                    {
                        "type": "p",
                        "text": "Wix manages its underlying hosting infrastructure and provides built-in performance optimisations."
                    },
                    {
                        "type": "p",
                        "text": "However, adding unnecessary applications, large media files and complex visual effects can affect loading times."
                    },
                    {
                        "type": "p",
                        "text": "Custom development gives developers greater control over:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Which scripts are loaded.",
                            "When images and other resources load.",
                            "How website pages are rendered.",
                            "Caching strategies.",
                            "Database queries.",
                            "Server configuration.",
                            "Image optimisation.",
                            "Third-party integrations."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "This flexibility can help developers address specific performance requirements."
                    },
                    {
                        "type": "p",
                        "text": "Nevertheless, a poorly optimised custom website can be slower than a well-built Wix website."
                    },
                    {
                        "type": "h3",
                        "text": "How to compare performance"
                    },
                    {
                        "type": "p",
                        "text": "Use Google PageSpeed Insights to test actual pages rather than relying on platform claims."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Core Web Vital",
                            "Recommended result"
                        ],
                        "rows": [
                            [
                                "Largest Contentful Paint (LCP)",
                                "≤ 2.5 seconds"
                            ],
                            [
                                "Interaction to Next Paint (INP)",
                                "≤ 200 milliseconds"
                            ],
                            [
                                "Cumulative Layout Shift (CLS)",
                                "≤ 0.1"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "These thresholds apply at the 75th percentile of real-user experiences when sufficient field data is available."
                    },
                    {
                        "type": "p",
                        "text": "Test your homepage, product pages and important service pages on both mobile and desktop."
                    },
                    {
                        "type": "p",
                        "text": "If your existing Wix website has performance problems, investigate the cause before assuming that moving to another platform is necessary."
                    }
                ]
            },
            {
                "heading": "8. Integrations and automation",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Many businesses rely on several systems to manage their operations."
                    },
                    {
                        "type": "p",
                        "text": "These may include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Accounting software.",
                            "Customer relationship management systems.",
                            "Delivery providers.",
                            "Email marketing platforms.",
                            "Payment providers.",
                            "Inventory management systems.",
                            "Booking software.",
                            "Customer support tools."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Wix provides existing integrations and development tools that can connect with external services."
                    },
                    {
                        "type": "p",
                        "text": "For standard business processes, these integrations may be sufficient."
                    },
                    {
                        "type": "p",
                        "text": "Custom development becomes useful when several systems need to communicate according to specific business rules."
                    },
                    {
                        "type": "p",
                        "text": "For example, a wholesale business might need the following process:"
                    },
                    {
                        "type": "list",
                        "ordered": true,
                        "items": [
                            "A customer submits a trade account application.",
                            "The sales team reviews and approves the application.",
                            "The customer receives access to wholesale pricing.",
                            "An order is placed through the website.",
                            "Stock availability is updated.",
                            "Order information is transferred to the accounting system.",
                            "The customer receives an invoice and delivery updates."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Before developing this functionality, check which steps existing integrations can handle and which require additional development."
                    },
                    {
                        "type": "p",
                        "text": "Also consider what happens when an integration fails. Important business information should not disappear simply because an external service is temporarily unavailable."
                    },
                    {
                        "type": "p",
                        "text": "A reliable integration may require error handling, notifications, retry mechanisms and records of failed transactions."
                    }
                ]
            },
            {
                "heading": "9. Security and maintenance",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Wix manages the security and maintenance of its core platform, including hosting infrastructure and platform updates."
                    },
                    {
                        "type": "p",
                        "text": "This reduces the technical responsibilities of business owners."
                    },
                    {
                        "type": "p",
                        "text": "However, businesses are still responsible for areas such as account security, staff permissions, privacy settings and the appropriate use of third-party applications."
                    },
                    {
                        "type": "p",
                        "text": "With a custom website, responsibilities depend on the hosting environment, technologies and maintenance agreement."
                    },
                    {
                        "type": "p",
                        "text": "These may include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Software and dependency updates.",
                            "Security monitoring.",
                            "Database backups.",
                            "Hosting configuration.",
                            "Access management.",
                            "Vulnerability fixes.",
                            "Website monitoring.",
                            "Recovery procedures."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Custom development provides more control, but it also requires clear technical responsibilities."
                    },
                    {
                        "type": "p",
                        "text": "Before launching a custom website, establish who will maintain it, what support is included and how technical problems will be handled."
                    }
                ]
            },
            {
                "heading": "10. Website ownership",
                "blocks": [
                    {
                        "type": "p",
                        "text": "One important difference between Wix and custom development is portability."
                    },
                    {
                        "type": "p",
                        "text": "A Wix website operates within the Wix platform. Although businesses can retain ownership of their original content, branding and domain name, the complete functioning website cannot generally be exported and hosted independently."
                    },
                    {
                        "type": "p",
                        "text": "Moving away from Wix usually involves rebuilding the website on another platform and transferring relevant content and data."
                    },
                    {
                        "type": "p",
                        "text": "A custom website can offer greater portability, provided that its architecture, licensing and development agreement support it."
                    },
                    {
                        "type": "p",
                        "text": "Before commissioning a custom website, clarify the following:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Asset",
                            "What to check"
                        ],
                        "rows": [
                            [
                                "Domain name",
                                "Is it registered under your business account?"
                            ],
                            [
                                "Hosting",
                                "Does your business control the account?"
                            ],
                            [
                                "Source code",
                                "What ownership or usage rights are included?"
                            ],
                            [
                                "Database",
                                "Can relevant business data be exported?"
                            ],
                            [
                                "Integrations",
                                "Who owns the connected service accounts?"
                            ],
                            [
                                "Documentation",
                                "Can another developer maintain the website?"
                            ],
                            [
                                "Analytics",
                                "Does your business have administrative access?"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Custom development does not automatically guarantee ownership of every component. Third-party software, libraries and services may have separate licensing conditions."
                    },
                    {
                        "type": "p",
                        "text": "Always review these arrangements before signing a development agreement."
                    }
                ]
            },
            {
                "heading": "11. Website costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Wix generally offers a lower initial investment because hosting, editing tools and many standard features are already available."
                    },
                    {
                        "type": "p",
                        "text": "Depending on the business, additional costs may include premium subscriptions, paid applications, professional design services and custom development."
                    },
                    {
                        "type": "p",
                        "text": "A custom website usually requires a larger initial investment because its design, functionality and technical architecture must be developed."
                    },
                    {
                        "type": "p",
                        "text": "Ongoing costs may include hosting, maintenance, third-party services and future development."
                    },
                    {
                        "type": "h3",
                        "text": "Three-year cost comparison"
                    },
                    {
                        "type": "p",
                        "text": "Consider an established online shop that requires product recommendations, promotional offers, advanced reporting and automated order management."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Expense",
                            "Wix website",
                            "Custom website"
                        ],
                        "rows": [
                            [
                                "Initial development",
                                "£1,000",
                                "£3,000"
                            ],
                            [
                                "Platform subscription or hosting",
                                "£360/year",
                                "£240/year"
                            ],
                            [
                                "Additional applications",
                                "£720/year",
                                "£120/year"
                            ],
                            [
                                "Maintenance and support",
                                "£300/year",
                                "£600/year"
                            ],
                            [
                                "Manual administrative work",
                                "£3,120/year",
                                "£1,040/year"
                            ],
                            [
                                "First-year total",
                                "£5,500",
                                "£5,000"
                            ],
                            [
                                "Second-year total",
                                "£4,500",
                                "£2,000"
                            ],
                            [
                                "Third-year total",
                                "£4,500",
                                "£2,000"
                            ],
                            [
                                "Three-year total",
                                "£14,500",
                                "£9,000"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Potential savings with a custom website: £5,500 over three years."
                    },
                    {
                        "type": "p",
                        "text": "Although a custom website requires a higher initial development investment, reduced reliance on paid applications and automated business processes can make it more cost-effective in the long run."
                    },
                    {
                        "type": "p",
                        "text": "In this example, custom development reduces annual operating costs by approximately 56% after the initial investment."
                    },
                    {
                        "type": "p",
                        "text": "The business also saves 104 hours of administrative work each year, allowing the team to spend more time on sales, marketing and customer service."
                    },
                    {
                        "type": "p",
                        "text": "These figures are illustrative and assume that automation reduces manual administrative work from three hours to one hour per week, with staff time valued at £20 per hour. Actual costs and savings depend on individual business requirements."
                    },
                    {
                        "type": "p",
                        "text": "For growing businesses, the most affordable website is not necessarily the cheapest one to build. It is the one that delivers the greatest long-term value."
                    }
                ]
            },
            {
                "heading": "12. Scalability",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A website should support both your current operations and realistic plans for growth."
                    },
                    {
                        "type": "p",
                        "text": "Wix can support businesses as they add products, content, staff and standard business features."
                    },
                    {
                        "type": "p",
                        "text": "However, growing businesses sometimes introduce requirements that are more difficult to accommodate within an existing platform."
                    },
                    {
                        "type": "p",
                        "text": "For example:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Multiple customer groups with different pricing.",
                            "Several warehouses or stock locations.",
                            "Complex product configurations.",
                            "International catalogues with different market requirements.",
                            "Custom approval processes.",
                            "Advanced wholesale operations.",
                            "Specialised business reporting.",
                            "Integrations with internal business software."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "A custom website can be designed with these requirements in mind."
                    },
                    {
                        "type": "p",
                        "text": "However, scalability is not automatic. It depends on the quality of the architecture, database design, hosting infrastructure and ongoing development."
                    },
                    {
                        "type": "p",
                        "text": "Discuss your likely future requirements with a developer before choosing either approach."
                    }
                ]
            },
            {
                "heading": "13. When to choose Wix",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Wix may be a suitable option if:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "You are launching a new business.",
                            "Your initial budget is limited.",
                            "You need a website relatively quickly.",
                            "You want to edit pages through a visual interface.",
                            "Your products or services have straightforward requirements.",
                            "Built-in tools cover your essential business processes.",
                            "You prefer the platform to manage core hosting and infrastructure."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, a photographer who needs a portfolio, service pages and an enquiry form may find that Wix provides everything necessary."
                    },
                    {
                        "type": "p",
                        "text": "A small retailer with a straightforward product catalogue may also be able to operate successfully using Wix’s existing e-commerce tools."
                    },
                    {
                        "type": "p",
                        "text": "There is little reason to invest in complex custom development when standard functionality meets your requirements."
                    }
                ]
            },
            {
                "heading": "14. When to go custom",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Custom development may be worth considering if:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Your products require advanced customisation.",
                            "Your pricing or promotional rules are complex.",
                            "You need a dedicated wholesale ordering system.",
                            "Your team spends significant time on repetitive manual tasks.",
                            "Existing integrations cannot support your workflows.",
                            "You require specialised reporting and administration tools.",
                            "Your website needs a distinctive customer experience.",
                            "You want greater control over technical architecture.",
                            "Your current platform creates recurring restrictions.",
                            "Your business has outgrown its original website setup."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, an established furniture manufacturer might need a website that combines a product catalogue, material selection, personalised quotations, trade accounts and a centralised administration dashboard."
                    },
                    {
                        "type": "p",
                        "text": "A standard website builder may cover individual parts of this process. Custom development allows the complete system to be designed around the business."
                    }
                ]
            },
            {
                "heading": "15. Moving from Wix",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If you decide to move from Wix to a custom website, plan the migration carefully."
                    },
                    {
                        "type": "p",
                        "text": "The process generally involves rebuilding the website rather than transferring the existing design and functionality directly."
                    },
                    {
                        "type": "p",
                        "text": "Before starting, prepare an inventory of:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Existing website pages and URLs.",
                            "Product information and images.",
                            "Customer and order data available for export.",
                            "SEO titles and descriptions.",
                            "Existing integrations.",
                            "Forms and booking functionality.",
                            "Analytics and tracking settings.",
                            "Domain and email configuration.",
                            "Paid applications and subscriptions."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Pay particular attention to pages that already generate organic traffic, sales or enquiries."
                    },
                    {
                        "type": "p",
                        "text": "Where URLs change, create relevant permanent redirects. Test the new website’s forms, payments, integrations and analytics before switching the domain."
                    },
                    {
                        "type": "p",
                        "text": "For online shops, establish how existing customer accounts, order history and other important business information will be handled. Not all data or functionality can necessarily be transferred directly."
                    },
                    {
                        "type": "p",
                        "text": "Avoid cancelling your Wix subscription until the new website has been tested and essential data has been transferred."
                    },
                    {
                        "type": "p",
                        "text": "Monitor website performance and Google Search Console after launch."
                    }
                ]
            },
            {
                "heading": "16. Choosing the right solution",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Before deciding between Wix and custom development, answer these questions."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Question",
                            "Why it matters"
                        ],
                        "rows": [
                            [
                                "What must the website achieve?",
                                "Defines the essential requirements"
                            ],
                            [
                                "Which processes are currently manual?",
                                "Identifies automation opportunities"
                            ],
                            [
                                "Which features are essential?",
                                "Helps separate requirements from optional extras"
                            ],
                            [
                                "Can Wix support these features reliably?",
                                "Identifies whether custom development is necessary"
                            ],
                            [
                                "Who will manage the website?",
                                "Determines administration requirements"
                            ],
                            [
                                "What is the three-year budget?",
                                "Provides a realistic cost comparison"
                            ],
                            [
                                "How might the business grow?",
                                "Helps identify future technical requirements"
                            ],
                            [
                                "What happens if we change platforms?",
                                "Clarifies portability and migration risks"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "If you already have a Wix website, start by identifying its actual limitations."
                    },
                    {
                        "type": "p",
                        "text": "You may only need additional functionality, a design refresh or improvements to your existing processes."
                    },
                    {
                        "type": "p",
                        "text": "If several important business requirements cannot be met efficiently, a custom website may be a more suitable long-term investment."
                    }
                ]
            },
            {
                "heading": "17. Final thoughts",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Wix is a practical website-building platform that can meet the needs of many businesses. It offers convenience, accessible editing tools and a relatively low barrier to entry."
                    },
                    {
                        "type": "p",
                        "text": "Custom development offers greater flexibility when a website needs to support specialised functionality, complex business processes and long-term growth."
                    },
                    {
                        "type": "p",
                        "text": "The best choice is the one that meets your business requirements without introducing unnecessary costs or complexity."
                    }
                ]
            },
            {
                "heading": "18. Need help with your website?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we specialise in custom-coded e-commerce and catalogue websites for UK product businesses."
                    },
                    {
                        "type": "p",
                        "text": "We develop websites from scratch, including personalised shopping experiences, product configurators, custom administration dashboards, automation and business-specific integrations."
                    },
                    {
                        "type": "p",
                        "text": "If you are unsure whether your existing Wix website meets your business needs, we offer a complimentary website review."
                    },
                    {
                        "type": "p",
                        "text": "We can help you identify current limitations, explore potential improvements and understand whether custom development would provide meaningful value for your business."
                    },
                ]
            }
        ],
    },
    {
        slug: "how-to-choose-the-right-website-for-your-business",
        seoTitle: "Choosing the right website for your business",
        title: "How to choose the right website for your business",
        excerpt:
            "Choose a website around your business goals, customer needs, essential features and plans for growth.",
        listingExcerpt:
            "Compare website types, prioritise functionality and plan management, automation, long-term costs and future growth around your business model.",
        seoDescription:
            "Learn how to choose the right website for your business, from website types and essential features to management, costs and future growth.",
        category: "tips-insights",
        publishedAt: "2026-10-14",
        updatedAt: "2026-12-09",
        readingMinutes: 9,
        cover: {
            tone: "accent",
            src: "/images/blog/how-to-choose-website-team-at-laptop.webp",
            alt: "Two people discussing a website on a laptop at a wooden table",
            width: 1600,
            height: 800,
        },
        "intro": "Choosing the right website starts with understanding what your business needs to achieve online. A small business looking to generate enquiries has different requirements from an online retailer managing hundreds of products or a wholesaler working with trade customers.",
        "lead": [
            {
                "type": "p",
                "text": "The right website should not only represent your brand but also help attract customers, increase sales and simplify everyday business operations."
            },
            {
                "type": "p",
                "text": "In this guide, we explore different types of websites and how to choose the right solution for your business."
            }
        ],
        "takeaways": [
            "Choose a website based on your business goals and customer needs.",
            "Different business models require different website functionality.",
            "Consider website management, automation and future growth.",
            "Prioritise essential features before investing in additional functionality.",
            "Evaluate long-term costs, not just the initial development price."
        ],
        "sections": [
            {
                "heading": "1. Define your business goals",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Before choosing a website, consider what you want it to achieve."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Business goal",
                            "Recommended website type"
                        ],
                        "rows": [
                            [
                                "Promote a specific product or service",
                                "Landing page"
                            ],
                            [
                                "Generate customer enquiries",
                                "Business website"
                            ],
                            [
                                "Showcase previous projects",
                                "Portfolio website"
                            ],
                            [
                                "Sell products online",
                                "E-commerce website"
                            ],
                            [
                                "Display a large product range",
                                "Catalogue website"
                            ],
                            [
                                "Accept appointments and reservations",
                                "Booking website"
                            ],
                            [
                                "Sell products to other businesses",
                                "B2B e-commerce website"
                            ],
                            [
                                "Automate specific business processes",
                                "Custom web application"
                            ],
                            [
                                "Provide customers with personalised access",
                                "Customer portal"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "Your website can combine several of these functions. For example, an online shop can also include a wholesale portal, product recommendation quiz and customer support chatbot."
                    }
                ]
            },
            {
                "heading": "2. Types of websites",
                "blocks": [
                    {
                        "type": "h3",
                        "text": "Landing page"
                    },
                    {
                        "type": "p",
                        "text": "A landing page is a single-page website designed around one specific goal, such as generating enquiries, promoting a product or encouraging event registrations."
                    },
                    {
                        "type": "p",
                        "text": "Best suited for:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "New product launches.",
                            "Advertising campaigns.",
                            "Individual services.",
                            "Start-ups testing a business idea."
                        ]
                    },
                    {
                        "type": "h3",
                        "text": "Business website"
                    },
                    {
                        "type": "p",
                        "text": "A business website introduces your company, explains your services and helps potential customers get in touch."
                    },
                    {
                        "type": "p",
                        "text": "It typically includes a homepage, individual service pages, an about page, case studies, FAQs and contact information."
                    },
                    {
                        "type": "p",
                        "text": "Best suited for professional services, local businesses, manufacturers and companies that generate enquiries rather than direct online sales."
                    },
                    {
                        "type": "h3",
                        "text": "Portfolio website"
                    },
                    {
                        "type": "p",
                        "text": "A portfolio website showcases previous work and demonstrates your experience."
                    },
                    {
                        "type": "p",
                        "text": "It is particularly useful for photographers, architects, interior designers, creative studios and other businesses where customers make decisions based on the quality of previous projects."
                    },
                    {
                        "type": "h3",
                        "text": "E-commerce website"
                    },
                    {
                        "type": "p",
                        "text": "An e-commerce website allows customers to browse products, place orders and make payments online."
                    },
                    {
                        "type": "p",
                        "text": "Depending on your business requirements, it can include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Product catalogue and advanced filtering.",
                            "Shopping basket and checkout.",
                            "Customer accounts.",
                            "Automatic discounts and promotions.",
                            "Product recommendation quizzes.",
                            "Subscription functionality.",
                            "Order and inventory management.",
                            "Custom administration dashboard."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "An e-commerce website should support both the customer shopping experience and the internal processes behind every order."
                    },
                    {
                        "type": "h3",
                        "text": "Catalogue website"
                    },
                    {
                        "type": "p",
                        "text": "A catalogue website displays products without necessarily allowing customers to purchase them online."
                    },
                    {
                        "type": "p",
                        "text": "It is particularly useful for manufacturers, wholesalers and suppliers selling products that require individual quotations or technical consultations."
                    },
                    {
                        "type": "p",
                        "text": "Functionality can include advanced product search, technical specifications, downloadable documents, product comparison tools and product-specific enquiry forms."
                    },
                    {
                        "type": "h3",
                        "text": "Booking website"
                    },
                    {
                        "type": "p",
                        "text": "A booking website allows customers to reserve appointments, services or experiences online."
                    },
                    {
                        "type": "p",
                        "text": "It can include availability calendars, online payments, deposits, automatic reminders, staff schedules and cancellation management."
                    },
                    {
                        "type": "h3",
                        "text": "Custom web application"
                    },
                    {
                        "type": "p",
                        "text": "A custom web application is designed to perform specific tasks that go beyond a traditional website."
                    },
                    {
                        "type": "p",
                        "text": "Examples include customer portals, quotation calculators, product configurators, [wholesale ordering systems](/blog/template-or-custom-when-a-uk-wholesaler-outgrows-shopify-themes/) and business management dashboards."
                    },
                    {
                        "type": "p",
                        "text": "These solutions are particularly useful when standard website functionality cannot support your business processes effectively."
                    }
                ]
            },
            {
                "heading": "3. Choose around your business model",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Businesses operating in the same industry may require completely different websites."
                    },
                    {
                        "type": "p",
                        "text": "Consider three furniture businesses:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Business model",
                            "Website requirements"
                        ],
                        "rows": [
                            [
                                "Furniture retailer",
                                "Online shop, product filters, payments and delivery options"
                            ],
                            [
                                "Bespoke furniture manufacturer",
                                "Portfolio, product configurator and quotation requests"
                            ],
                            [
                                "Furniture wholesaler",
                                "Trade accounts, individual pricing, bulk ordering and invoices"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Although all three businesses sell furniture, their customers have different expectations and purchasing processes."
                    },
                    {
                        "type": "p",
                        "text": "Your website should reflect how your business actually operates rather than simply following industry trends."
                    }
                ]
            },
            {
                "heading": "4. Plan the customer journey",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Think about the steps customers take before making a purchase or contacting your business."
                    },
                    {
                        "type": "p",
                        "text": "For example, a customer buying furniture online may need to:"
                    },
                    {
                        "type": "list",
                        "ordered": true,
                        "items": [
                            "Find a suitable product.",
                            "Compare colours and materials.",
                            "Check dimensions.",
                            "Understand delivery options.",
                            "Read customer reviews.",
                            "Complete the purchase."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Each step represents an opportunity to improve the website experience."
                    },
                    {
                        "type": "p",
                        "text": "A well-planned website helps customers complete these steps without unnecessary confusion, delays or additional communication with your team."
                    }
                ]
            },
            {
                "heading": "5. Choose the right functionality",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Website functionality should solve real customer or business problems."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Business challenge",
                            "Potential website feature"
                        ],
                        "rows": [
                            [
                                "Customers struggle to choose products",
                                "Product recommendation quiz"
                            ],
                            [
                                "Customers want personalised products",
                                "Product configurator"
                            ],
                            [
                                "Customers cannot find nearby retailers",
                                "Interactive stockist map"
                            ],
                            [
                                "Employees spend time preparing invoices",
                                "Automated invoice generation"
                            ],
                            [
                                "Customers frequently reorder products",
                                "Quick reordering functionality"
                            ],
                            [
                                "Customers ask repetitive questions",
                                "Customer support chatbot"
                            ],
                            [
                                "Wholesale orders are managed manually",
                                "Dedicated wholesale portal"
                            ],
                            [
                                "Business data is spread across different systems",
                                "Centralised administration dashboard"
                            ],
                            [
                                "Customers request individual prices",
                                "Automated quotation calculator"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "Not every business needs advanced functionality. However, the right features can improve customer experience and reduce repetitive work."
                    }
                ]
            },
            {
                "heading": "6. Prioritise your features",
                "blocks": [
                    {
                        "type": "p",
                        "text": "You do not need to introduce every feature when your website launches."
                    },
                    {
                        "type": "p",
                        "text": "Divide your requirements into three groups."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Priority",
                            "Examples"
                        ],
                        "rows": [
                            [
                                "Essential",
                                "Product catalogue, checkout, contact forms, mobile optimisation"
                            ],
                            [
                                "Useful",
                                "Advanced filters, automated emails, product recommendations"
                            ],
                            [
                                "Future",
                                "Loyalty programmes, subscriptions, wholesale portals, additional languages"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "This approach helps you manage your initial budget while leaving room for future development."
                    },
                    {
                        "type": "p",
                        "text": "Discuss potential future requirements with your developer before the project begins, as they may influence the website architecture and database structure."
                    }
                ]
            },
            {
                "heading": "7. Website management",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Your website should be easy to manage after launch."
                    },
                    {
                        "type": "p",
                        "text": "For a service-based business, this may involve updating text, images, prices and case studies."
                    },
                    {
                        "type": "p",
                        "text": "For an online shop, the requirements may be more extensive:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Adding and editing products.",
                            "Managing categories and product attributes.",
                            "Processing orders.",
                            "Updating stock and prices.",
                            "Creating promotional offers.",
                            "Managing deliveries and invoices.",
                            "Reviewing sales statistics.",
                            "Editing website content.",
                            "Updating SEO settings."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "A custom administration dashboard can bring these tasks together in one place and reduce the need to contact a developer for routine changes."
                    },
                    {
                        "type": "p",
                        "text": "Before choosing a website solution, consider who will manage it and what tasks they will need to perform regularly."
                    }
                ]
            },
            {
                "heading": "8. Website builders vs custom development",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Once you understand what your website needs to do, you can choose how it should be built."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Feature",
                            "Website builder",
                            "E-commerce platform",
                            "Custom-coded website"
                        ],
                        "rows": [
                            [
                                "Initial setup",
                                "Usually quicker",
                                "Usually quicker for standard shops",
                                "Requires development"
                            ],
                            [
                                "Design flexibility",
                                "Depends on platform",
                                "Depends on theme and platform",
                                "Designed around your brand"
                            ],
                            [
                                "Custom functionality",
                                "Platform-dependent",
                                "Built-in features and applications",
                                "Developed around your requirements"
                            ],
                            [
                                "Business automation",
                                "Available within platform capabilities",
                                "Often requires applications or integrations",
                                "Can be tailored to business processes"
                            ],
                            [
                                "Administration",
                                "Standard interface",
                                "Standard shop management",
                                "Can be individually designed"
                            ],
                            [
                                "Scalability",
                                "Subject to platform capabilities",
                                "Subject to platform capabilities",
                                "Can be planned around future growth"
                            ],
                            [
                                "Running costs",
                                "Subscription and additional services",
                                "Subscription, applications and services",
                                "Hosting, maintenance and external services"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Website builders and established e-commerce platforms can be suitable for businesses with straightforward requirements."
                    },
                    {
                        "type": "p",
                        "text": "Custom development is worth considering when your business needs greater flexibility, specialised functionality, advanced automation or administration tools that existing platforms cannot easily provide."
                    }
                ]
            },
            {
                "heading": "9. Consider the full cost",
                "blocks": [
                    {
                        "type": "p",
                        "text": "The initial development price is only one part of your website investment."
                    },
                    {
                        "type": "p",
                        "text": "When planning your budget, consider:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Website design and development.",
                            "Content and photography.",
                            "Domain registration and hosting.",
                            "Software subscriptions.",
                            "Payment and delivery integrations.",
                            "Maintenance and technical support.",
                            "Additional functionality.",
                            "Future development."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "It is also worth considering how much time your website could save through automation."
                    },
                    {
                        "type": "p",
                        "text": "For example, automating a process that currently takes three hours per week could save approximately 156 working hours per year."
                    },
                    {
                        "type": "p",
                        "text": "A website that costs more initially may offer better long-term value if it reduces administrative work or recurring software expenses."
                    }
                ]
            },
            {
                "heading": "10. Plan for future growth",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Your website requirements may change as your business grows."
                    },
                    {
                        "type": "p",
                        "text": "Before development begins, consider whether you may eventually need:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "A larger product catalogue.",
                            "International sales.",
                            "Multiple languages and currencies.",
                            "Wholesale functionality.",
                            "Customer subscriptions.",
                            "Additional payment methods.",
                            "Accounting and CRM integrations.",
                            "More advanced reporting.",
                            "Automated business processes."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "You do not need to develop all these features immediately. However, planning for them can help avoid unnecessary redevelopment in the future."
                    }
                ]
            },
            {
                "heading": "11. Common mistakes",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Avoid these common mistakes when choosing a website for your business:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Choosing a design before defining business requirements.",
                            "Copying competitors without considering your own business model.",
                            "Paying for functionality you do not need.",
                            "Ignoring mobile usability and website performance.",
                            "Overlooking SEO during development.",
                            "Choosing a system that is difficult to manage.",
                            "Focusing only on the initial price.",
                            "Failing to clarify website ownership and ongoing support.",
                            "Ignoring future business growth."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "A successful website should be built around your business needs rather than a predefined list of features."
                    }
                ]
            },
            {
                "heading": "12. Website planning checklist",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Before contacting a web developer, prepare answers to the following questions."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Question",
                            "Your requirements"
                        ],
                        "rows": [
                            [
                                "What is the main purpose of the website?",
                                "Sales, enquiries, bookings or another goal"
                            ],
                            [
                                "Who are your customers?",
                                "Consumers, businesses or both"
                            ],
                            [
                                "What should customers be able to do?",
                                "Browse, purchase, book, configure or request a quote"
                            ],
                            [
                                "What functionality is essential?",
                                "Features required at launch"
                            ],
                            [
                                "What processes could be automated?",
                                "Orders, invoices, reporting or customer communication"
                            ],
                            [
                                "Who will manage the website?",
                                "Business owner, employees or external team"
                            ],
                            [
                                "What systems do you already use?",
                                "Accounting, CRM, inventory or booking software"
                            ],
                            [
                                "What is your budget?",
                                "Initial development and ongoing costs"
                            ],
                            [
                                "How might your business grow?",
                                "New products, markets or services"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "Having clear answers to these questions will help your developer recommend a suitable solution and provide a more accurate quote."
                    }
                ]
            },
            {
                "heading": "13. Find the right website for your business",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Every business has different requirements. The best website is not necessarily the most expensive or the one with the most features. It is the one that helps your customers and supports the way your business operates."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we design and build custom-coded e-commerce and catalogue websites from scratch, with functionality tailored to your business."
                    },
                    {
                        "type": "p",
                        "text": "Whether you need an online shop, a product catalogue, a wholesale portal or specialised business functionality, we can help you identify the right solution."
                    },
                    {
                        "type": "p",
                        "text": "Use our free Price Estimator to explore your options and get an initial idea of development costs."
                    },
                    {
                        "type": "p",
                        "text": "Already have a website? Request a free website review to discover how it could better support your business."
                    }
                ]
            }
        ],
    },
    {
        slug: "what-is-seo-and-why-does-your-business-need-it",
        seoTitle: "What is SEO and why does it matter?",
        title: "What is SEO and why does your business need it?",
        excerpt:
            "Understand how SEO works and how search visibility can help customers discover your products and services.",
        listingExcerpt:
            "Explore SEO fundamentals, business benefits, e-commerce optimisation, useful tools and practical steps for measuring and improving search visibility.",
        seoDescription:
            "What is SEO and why does your business need it? Learn how search works, common mistakes, useful tools and practical steps to improve website visibility.",
        category: "seo",
        publishedAt: "2026-09-24",
        updatedAt: "2026-12-09",
        readingMinutes: 7,
        cover: {
            tone: "accent",
            src: "/images/blog/what-is-seo-notes-notepad.webp",
            alt: "Hand-drawn SEO mind map with keyword research, backlinks and on-page notes on a notepad",
            width: 1600,
            height: 800,
        },
        "intro": "Having a professional website is an important step towards building an online presence. However, even a well-designed website may struggle to attract customers if people cannot find it on Google.",
        "lead": [
            {
                "type": "p",
                "text": "Search engine optimisation (SEO) helps improve your website’s visibility in organic search results, making it easier for potential customers to discover your products and services."
            },
            {
                "type": "p",
                "text": "In this guide, we explain how SEO works, why it matters and what businesses can do to improve their online visibility."
            }
        ],
        "takeaways": [
            "SEO helps potential customers discover your business through organic search results.",
            "Effective SEO combines quality content, technical optimisation and website usability.",
            "SEO can help businesses attract relevant visitors without paying for every click.",
            "Search engine optimisation should be considered from the beginning of website development.",
            "SEO is a long-term process rather than a one-time task."
        ],
        "sections": [
            {
                "heading": "1. What is SEO?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "SEO stands for Search Engine Optimisation. It is the process of improving a website to increase its visibility in unpaid search engine results."
                    },
                    {
                        "type": "p",
                        "text": "Imagine you own a skincare business in the UK. Potential customers might search for:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Best skincare products for dry skin.",
                            "Natural skincare products UK.",
                            "Moisturiser for sensitive skin.",
                            "Skincare gift sets."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "If your website contains relevant, useful and well-structured pages that answer these searches, it may have a better chance of appearing in the results."
                    },
                    {
                        "type": "p",
                        "text": "The purpose of SEO is not simply to attract more visitors. It is to attract people who are genuinely interested in what your business offers."
                    }
                ]
            },
            {
                "heading": "2. How SEO works",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Search engines such as Google use three main processes to discover and display websites."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Process",
                            "What it means"
                        ],
                        "columnLayout": "description",
                        "rows": [
                            [
                                "Crawling",
                                "Google discovers website pages by following links and reading sitemaps."
                            ],
                            [
                                "Indexing",
                                "Google analyses pages and determines whether to include them in its index."
                            ],
                            [
                                "Ranking",
                                "Google determines which pages are most relevant and useful for a particular search."
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "[Being indexed](/blog/why-is-my-website-not-showing-up-on-google/) does not automatically mean your website will appear on the first page of Google."
                    },
                    {
                        "type": "p",
                        "text": "Search visibility depends on many factors, including content quality, relevance, competition, website structure and reputation."
                    }
                ]
            },
            {
                "heading": "3. Types of SEO",
                "blocks": [
                    {
                        "type": "p",
                        "text": "SEO consists of several areas that work together to improve website visibility."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Type",
                            "What it involves"
                        ],
                        "columnLayout": "description",
                        "rows": [
                            [
                                "On-page SEO",
                                "Page titles, headings, content, images and internal links"
                            ],
                            [
                                "Technical SEO",
                                "Website structure, indexing, speed, mobile usability and redirects"
                            ],
                            [
                                "Off-page SEO",
                                "Relevant backlinks, brand mentions and online reputation"
                            ],
                            [
                                "Local SEO",
                                "Visibility in location-based searches and Google Maps"
                            ],
                            [
                                "E‑commerce SEO",
                                "Product pages, categories, descriptions and product structured data"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "A successful SEO strategy considers the areas most relevant to your business rather than focusing on keywords alone."
                    }
                ]
            },
            {
                "heading": "4. Business benefits",
                "blocks": [
                    {
                        "type": "p",
                        "text": "SEO can support business growth in several ways."
                    },
                    {
                        "type": "h3",
                        "text": "Increased visibility"
                    },
                    {
                        "type": "p",
                        "text": "Your business can appear in search results when potential customers are actively looking for relevant products or services."
                    },
                    {
                        "type": "h3",
                        "text": "Relevant website traffic"
                    },
                    {
                        "type": "p",
                        "text": "SEO helps attract visitors whose searches match what your business offers."
                    },
                    {
                        "type": "h3",
                        "text": "More sales opportunities"
                    },
                    {
                        "type": "p",
                        "text": "Well-optimised product and service pages can help turn relevant visitors into customers."
                    },
                    {
                        "type": "h3",
                        "text": "Reduced reliance on paid advertising"
                    },
                    {
                        "type": "p",
                        "text": "Organic search can generate website traffic without a direct advertising cost for every click."
                    },
                    {
                        "type": "h3",
                        "text": "Improved customer experience"
                    },
                    {
                        "type": "p",
                        "text": "Many SEO improvements, such as clearer navigation, faster loading times and useful product information, also benefit website visitors."
                    },
                    {
                        "type": "h3",
                        "text": "Long-term growth"
                    },
                    {
                        "type": "p",
                        "text": "Useful, well-maintained website pages can continue attracting visitors long after they are published."
                    }
                ]
            },
            {
                "heading": "5. SEO vs paid advertising",
                "blocks": [
                    {
                        "type": "p",
                        "text": "SEO and paid advertising are both valuable digital marketing strategies, but they work differently."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Feature",
                            "SEO",
                            "Paid advertising"
                        ],
                        "rows": [
                            [
                                "Visibility",
                                "Usually develops gradually",
                                "Can begin shortly after launch"
                            ],
                            [
                                "Cost",
                                "Content, optimisation and maintenance",
                                "Advertising budget and management"
                            ],
                            [
                                "Traffic",
                                "Organic search results",
                                "Sponsored search results"
                            ],
                            [
                                "Long-term value",
                                "Can continue after initial investment",
                                "Usually depends on ongoing spending"
                            ],
                            [
                                "Results",
                                "Not guaranteed",
                                "Not guaranteed"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For many businesses, combining SEO with paid advertising provides a balanced approach."
                    },
                    {
                        "type": "p",
                        "text": "Paid advertising can help generate immediate visibility, while SEO supports longer-term organic growth."
                    },
                    {
                        "type": "p",
                        "text": "Paying for Google Ads does not directly improve organic Google rankings."
                    }
                ]
            },
            {
                "heading": "6. SEO for online shops",
                "blocks": [
                    {
                        "type": "p",
                        "text": "E-commerce websites require particular attention to product information, category structure and technical optimisation."
                    },
                    {
                        "type": "p",
                        "text": "Important areas include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Unique product titles and descriptions.",
                            "Optimised category pages.",
                            "Descriptive image alternative text.",
                            "Clear and consistent URLs.",
                            "Product structured data.",
                            "Internal links between related products.",
                            "Mobile-friendly shopping experiences.",
                            "Fast-loading product images.",
                            "Proper handling of product variants.",
                            "Management of discontinued and out-of-stock products."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, a lighting retailer could create dedicated category pages for pendant lights, outdoor lighting and wall lights."
                    },
                    {
                        "type": "p",
                        "text": "Each category can target relevant searches while helping customers navigate the [product catalogue](/blog/behind-the-build-structuring-a-large-product-catalogue-for-search/) more easily."
                    },
                    {
                        "type": "p",
                        "text": "Well-structured product and category pages can support both search visibility and online sales."
                    }
                ]
            },
            {
                "heading": "7. SEO during development",
                "blocks": [
                    {
                        "type": "p",
                        "text": "SEO should be considered before a website is built, not only after it launches."
                    },
                    {
                        "type": "p",
                        "text": "During website development, important decisions include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Website architecture and navigation.",
                            "Page hierarchy.",
                            "URL structure.",
                            "Mobile responsiveness.",
                            "Website loading performance.",
                            "Sitemap generation.",
                            "Canonical URLs.",
                            "Structured data.",
                            "Editable SEO titles and descriptions.",
                            "Redirects when replacing an existing website."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Custom website development gives developers greater control over these technical elements."
                    },
                    {
                        "type": "p",
                        "text": "It also allows businesses to manage SEO settings through a dedicated administration dashboard without editing the website’s code."
                    },
                    {
                        "type": "p",
                        "text": "However, custom development alone does not guarantee better rankings. Ongoing content improvements and optimisation remain important."
                    }
                ]
            },
            {
                "heading": "8. Common SEO mistakes",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Many businesses struggle with search visibility because of avoidable website issues."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Common mistake",
                            "Potential improvement"
                        ],
                        "rows": [
                            [
                                "Identical page titles",
                                "Create unique titles for important pages"
                            ],
                            [
                                "Missing meta descriptions",
                                "Write relevant descriptions for search snippets"
                            ],
                            [
                                "Slow website loading",
                                "Optimise images, code and hosting"
                            ],
                            [
                                "Poor mobile experience",
                                "Improve responsive layouts and usability"
                            ],
                            [
                                "Duplicate product descriptions",
                                "Write original, useful product content"
                            ],
                            [
                                "Broken links",
                                "Regularly check and fix website links"
                            ],
                            [
                                "Missing redirects",
                                "Redirect old URLs to relevant new pages"
                            ],
                            [
                                "Keyword stuffing",
                                "Write natural, helpful content"
                            ],
                            [
                                "Poor website structure",
                                "Organise pages and categories logically"
                            ],
                            [
                                "No performance tracking",
                                "Connect analytics and search monitoring tools"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "SEO improvements should focus on making the website more useful, accessible and understandable for both customers and search engines."
                    }
                ]
            },
            {
                "heading": "9. Useful SEO tools",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Several free tools can help businesses understand their website’s performance."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Tool",
                            "What it helps you understand"
                        ],
                        "rows": [
                            [
                                "Google Search Console",
                                "Search visibility, indexing, keywords and organic clicks"
                            ],
                            [
                                "Google Analytics 4",
                                "Website traffic, customer behaviour and conversions"
                            ],
                            [
                                "Google PageSpeed Insights",
                                "Website speed and performance"
                            ],
                            [
                                "Google Business Profile",
                                "Local business visibility and customer reviews"
                            ],
                            [
                                "Google Trends",
                                "Changes in search interest"
                            ],
                            [
                                "Microsoft Clarity",
                                "Visitor behaviour, heatmaps and session recordings"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "These tools provide valuable information about how people discover and interact with your website."
                    },
                    {
                        "type": "p",
                        "text": "Microsoft Clarity, for example, can help identify where visitors experience difficulties or leave the website, while Google Search Console shows how your pages perform in Google Search."
                    }
                ]
            },
            {
                "heading": "10. How long does SEO take?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "SEO is a long-term process, and results vary depending on the website, competition and industry."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Timeframe",
                            "Potential progress"
                        ],
                        "rows": [
                            [
                                "First month",
                                "Technical checks, indexing and initial improvements"
                            ],
                            [
                                "1–3 months",
                                "Early changes in search visibility and impressions"
                            ],
                            [
                                "3–6 months",
                                "Potential growth in organic traffic and keyword visibility"
                            ],
                            [
                                "6–12 months",
                                "More established organic visibility if optimisation is effective"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "These timeframes are illustrative rather than guaranteed. Some websites may see improvements sooner, while others require considerably more time."
                    },
                    {
                        "type": "p",
                        "text": "Regular monitoring and ongoing improvements are essential."
                    }
                ]
            },
            {
                "heading": "11. Measuring SEO results",
                "blocks": [
                    {
                        "type": "p",
                        "text": "SEO success should be measured by more than website traffic."
                    },
                    {
                        "type": "p",
                        "text": "Important metrics include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Organic search impressions.",
                            "Organic website clicks.",
                            "Search queries and keyword visibility.",
                            "Organic traffic.",
                            "Product purchases.",
                            "Customer enquiries.",
                            "Conversion rates.",
                            "Revenue generated through organic search."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, attracting 500 relevant visitors who are interested in your products may be more valuable than attracting 5,000 visitors who are unlikely to make a purchase."
                    },
                    {
                        "type": "p",
                        "text": "The goal is to generate meaningful business results, not simply increase visitor numbers."
                    }
                ]
            },
            {
                "heading": "12. Getting started",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If you want to improve your website’s SEO, start with the following steps:"
                    },
                    {
                        "type": "list",
                        "ordered": true,
                        "items": [
                            "Connect Google Search Console.",
                            "Check whether your important pages are indexed.",
                            "Review your page titles and descriptions.",
                            "Identify the search terms your customers use.",
                            "Improve your product and service pages.",
                            "Test website performance on mobile devices.",
                            "Track enquiries, purchases and conversions.",
                            "Regularly review and improve your website."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Start with your most important products or services before expanding your SEO strategy across the entire website."
                    }
                ]
            },
            {
                "heading": "13. Build a website with SEO in mind",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A professional website should not only look good but also provide a strong technical foundation for online visibility."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we build custom-coded websites with SEO, performance, mobile usability and future business growth in mind."
                    },
                    {
                        "type": "p",
                        "text": "Our websites can include editable SEO settings, structured product catalogues, optimised page layouts and analytics integrations, giving businesses greater control over their online presence."
                    },
                    {
                        "type": "p",
                        "text": "If you are unsure how well your current website is optimised, request a free website review. We will identify potential improvements in SEO, performance, design and usability."
                    }
                ]
            }
        ],
    },
    {
        slug: "how-to-get-your-business-website-to-rank-higher-on-google",
        seoTitle: "How to rank your business website on Google",
        title: "How to get your business website to rank higher on Google",
        excerpt:
            "Practical steps to improve Google visibility through useful content, technical SEO, website performance and reputation.",
        listingExcerpt:
            "Improve keywords, page titles, content, internal links and technical SEO, with a 90-day plan and guidance on measuring enquiries and sales.",
        seoDescription:
            "Learn how to improve your business website\u2019s Google rankings with keyword research, content improvements, technical SEO and a practical 90-day plan.",
        category: "seo",
        publishedAt: "2026-09-09",
        updatedAt: "2026-12-09",
        readingMinutes: 10,
        cover: {
            tone: "accent",
            src: "/images/blog/how-to-rank-higher-on-google-illustration.webp",
            alt: "Illustration of a magnifying glass revealing a growing chart",
            width: 1600,
            height: 800,
        },
        "intro": "Having a website does not automatically mean potential customers will find your business on Google. Improving your search rankings requires a combination of useful content, technical optimisation, website performance and online reputation.",
        "lead": [
            {
                "type": "p",
                "text": "Whether you run an online shop, a local business or a service-based company, there are practical steps you can take to improve your organic visibility and attract more relevant customers."
            }
        ],
        "takeaways": [
            "Start by understanding how your website currently performs on Google.",
            "Target search terms that potential customers actually use.",
            "Optimise individual product, category and service pages.",
            "Improve website performance and technical SEO.",
            "Create useful, original content that answers customer questions.",
            "Measure enquiries, sales and conversions alongside search rankings."
        ],
        "sections": [
            {
                "heading": "1. Analyse your current performance",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Before making changes, understand how your website currently performs in search results."
                    },
                    {
                        "type": "p",
                        "text": "Google Search Console is a free tool that provides information about:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Search terms people use to find your website.",
                            "Pages appearing in Google search results.",
                            "Organic clicks and impressions.",
                            "Average search positions.",
                            "Indexing issues.",
                            "Core Web Vitals."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Use this information to identify opportunities for improvement."
                    },
                    {
                        "type": "table",
                        "head": [
                            "What you notice",
                            "What to do"
                        ],
                        "rows": [
                            [
                                "High impressions but few clicks",
                                "Review search positions, page titles and descriptions"
                            ],
                            [
                                "Pages ranking in positions 11–20",
                                "Improve existing content and internal links"
                            ],
                            [
                                "Traffic from irrelevant searches",
                                "Refine your content and keyword targeting"
                            ],
                            [
                                "Visitors but few enquiries",
                                "Improve the page content and conversion journey"
                            ],
                            [
                                "Important pages missing from Google",
                                "Investigate indexing issues"
                            ],
                            [
                                "Declining organic traffic",
                                "Review technical issues, competition and content quality"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Improving pages that already appear for relevant searches can be a more effective starting point than creating entirely new content."
                    }
                ]
            },
            {
                "heading": "2. Research relevant keywords",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Keyword research helps you understand what potential customers search for when looking for your products or services."
                    },
                    {
                        "type": "p",
                        "text": "For example, a business selling handmade candles might target the following searches:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Search term",
                            "Suitable page"
                        ],
                        "rows": [
                            [
                                "Handmade candles UK",
                                "Main shop or category page"
                            ],
                            [
                                "Natural soy wax candles",
                                "Product category"
                            ],
                            [
                                "Lavender scented candle",
                                "Product page"
                            ],
                            [
                                "Candle gift sets UK",
                                "Gift set category"
                            ],
                            [
                                "How to make candles last longer",
                                "Blog article"
                            ],
                            [
                                "Soy wax vs paraffin candles",
                                "Comparison article"
                            ],
                            [
                                "Wholesale handmade candles UK",
                                "Wholesale page"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "Each search represents a different customer intention."
                    },
                    {
                        "type": "p",
                        "text": "Rather than targeting only broad keywords with high search volumes, focus on specific phrases that are relevant to your business and more likely to attract potential buyers."
                    },
                    {
                        "type": "p",
                        "text": "Useful keyword research tools include Google Search Console, Google Keyword Planner, Google Trends, Ahrefs and Semrush."
                    }
                ]
            },
            {
                "heading": "3. Optimise your website structure",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A clear website structure helps customers find information and allows search engines to understand how your pages relate to each other."
                    },
                    {
                        "type": "p",
                        "text": "For an online shop, a logical structure might look like this:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Home",
                            "Shop",
                            "Scented candles",
                            "Soy wax candles",
                            "Candle gift sets",
                            "Seasonal collections",
                            "Wholesale",
                            "About us",
                            "Blog",
                            "Contact"
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Each important product category should have its own dedicated page."
                    },
                    {
                        "type": "p",
                        "text": "For service-based businesses, individual services should also have separate pages rather than being grouped into one general services page."
                    },
                    {
                        "type": "p",
                        "text": "Avoid creating multiple near-identical pages simply to target slightly different versions of the same keyword."
                    }
                ]
            },
            {
                "heading": "4. Improve titles and descriptions",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Page titles help search engines and customers understand what a page is about."
                    },
                    {
                        "type": "p",
                        "text": "Meta descriptions provide additional information and can encourage people to click on your search result."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Weak page title",
                            "Improved page title"
                        ],
                        "rows": [
                            [
                                "Home",
                                "Handmade Soy Wax Candles UK"
                            ],
                            [
                                "Products",
                                "Natural Skincare Products UK"
                            ],
                            [
                                "Our Services",
                                "Custom E‑commerce Website Development UK"
                            ],
                            [
                                "Gift Sets",
                                "Handmade Candle Gift Sets UK"
                            ],
                            [
                                "Wholesale",
                                "Wholesale Candles for UK Retailers"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Each important page should have a unique, descriptive title and a relevant meta description."
                    },
                    {
                        "type": "p",
                        "text": "For example:"
                    },
                    {
                        "type": "p",
                        "text": "Meta title: Handmade Soy Wax Candles UK | Brand Name"
                    },
                    {
                        "type": "p",
                        "text": "Meta description: Discover our handmade soy wax candles, available in a range of natural fragrances. Shop online with UK delivery."
                    },
                    {
                        "type": "p",
                        "text": "Meta descriptions are not a direct Google ranking factor, but they can help encourage relevant visitors to click. Google may also display alternative titles or descriptions depending on the search."
                    }
                ]
            },
            {
                "heading": "5. Improve your content",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Google aims to provide users with relevant and helpful information."
                    },
                    {
                        "type": "p",
                        "text": "Your website content should answer the questions customers have before making a purchase or contacting your business."
                    },
                    {
                        "type": "p",
                        "text": "For product pages, consider including:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Detailed product descriptions.",
                            "Materials and ingredients.",
                            "Dimensions and specifications.",
                            "Product benefits.",
                            "Usage and care instructions.",
                            "Delivery and returns information.",
                            "Customer reviews.",
                            "Frequently asked questions.",
                            "Original product photography."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For service pages, explain what is included, who the service is suitable for, what affects the price and how the process works."
                    },
                    {
                        "type": "p",
                        "text": "Avoid copying manufacturer descriptions or publishing generic content that offers no additional value to customers."
                    },
                    {
                        "type": "p",
                        "text": "Original information, practical examples and genuine business experience can help distinguish your website from competitors."
                    }
                ]
            },
            {
                "heading": "6. Create useful blog content",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A blog allows your business to appear for searches that may not be suitable for product or service pages."
                    },
                    {
                        "type": "p",
                        "text": "For example, a skincare retailer could publish articles such as:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "How to choose the right moisturiser for dry skin.",
                            "What is the difference between a serum and a moisturiser?",
                            "How to build a simple skincare routine.",
                            "Best skincare ingredients for sensitive skin.",
                            "How to choose a skincare gift set."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "These articles can introduce potential customers to your business before they are ready to make a purchase."
                    },
                    {
                        "type": "p",
                        "text": "Include relevant links to products, categories and services where they genuinely help the reader."
                    },
                    {
                        "type": "p",
                        "text": "Focus on quality rather than publishing as many articles as possible."
                    }
                ]
            },
            {
                "heading": "7. Improve internal linking",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Internal links connect different pages within your website."
                    },
                    {
                        "type": "p",
                        "text": "They help search engines discover content and allow visitors to find relevant information more easily."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Page",
                            "Where it could link"
                        ],
                        "rows": [
                            [
                                "Homepage",
                                "Main products and services"
                            ],
                            [
                                "Product category",
                                "Individual products"
                            ],
                            [
                                "Product page",
                                "Related products and buying guides"
                            ],
                            [
                                "Blog article",
                                "Relevant products or services"
                            ],
                            [
                                "Case study",
                                "Related service page"
                            ],
                            [
                                "FAQ page",
                                "Detailed guides and relevant categories"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Use descriptive link text so visitors understand where the link will take them."
                    },
                    {
                        "type": "p",
                        "text": "For example, “Explore our natural skincare products” is more informative than “Click here”."
                    },
                    {
                        "type": "p",
                        "text": "Make sure important pages are accessible through relevant internal links rather than relying entirely on your sitemap."
                    }
                ]
            },
            {
                "heading": "8. Improve website speed",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Website performance affects both customer experience and SEO."
                    },
                    {
                        "type": "p",
                        "text": "[A slow website](/blog/why-site-speed-is-a-sales-feature-for-product-businesses/) can cause visitors to leave before viewing products, completing purchases or submitting enquiries."
                    },
                    {
                        "type": "p",
                        "text": "Common performance issues include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Large, unoptimised images.",
                            "Excessive JavaScript.",
                            "Too many third-party scripts.",
                            "Unnecessary applications and plugins.",
                            "Slow server responses.",
                            "Poor caching.",
                            "Unoptimised fonts and animations."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Use Google PageSpeed Insights to analyse your website on both mobile and desktop."
                    },
                    {
                        "type": "p",
                        "text": "Pay particular attention to Google’s Core Web Vitals."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Metric",
                            "Recommended target"
                        ],
                        "rows": [
                            [
                                "Largest Contentful Paint (LCP)",
                                "2.5 seconds or less"
                            ],
                            [
                                "Interaction to Next Paint (INP)",
                                "200 milliseconds or less"
                            ],
                            [
                                "Cumulative Layout Shift (CLS)",
                                "0.1 or less"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "These targets relate to real-user experience at the 75th percentile."
                    },
                    {
                        "type": "p",
                        "text": "Good performance supports page experience, but a perfect PageSpeed score does not guarantee higher rankings."
                    }
                ]
            },
            {
                "heading": "9. Fix technical SEO issues",
                "blocks": [
                    {
                        "type": "p",
                        "text": "[Technical SEO](/blog/what-is-seo-and-why-does-your-business-need-it/) helps search engines discover, understand and index your website correctly."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Technical issue",
                            "Recommended improvement"
                        ],
                        "rows": [
                            [
                                "Missing sitemap",
                                "Generate and submit an XML sitemap"
                            ],
                            [
                                "Important pages not indexed",
                                "Investigate indexing and crawling issues"
                            ],
                            [
                                "Broken internal links",
                                "Update or remove broken links"
                            ],
                            [
                                "Duplicate URLs",
                                "Review canonical tags and URL structure"
                            ],
                            [
                                "Missing redirects",
                                "Redirect outdated URLs to relevant pages"
                            ],
                            [
                                "Poor mobile usability",
                                "Improve responsive layouts"
                            ],
                            [
                                "Missing structured data",
                                "Add relevant, valid structured data"
                            ],
                            [
                                "Incorrect robots.txt settings",
                                "Check that important pages are accessible"
                            ],
                            [
                                "Slow server responses",
                                "Optimise hosting and backend performance"
                            ],
                            [
                                "Excessive filter URLs",
                                "Review indexing and crawling rules"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "For e-commerce websites, technical SEO is particularly important because product variations, filters and categories can generate large numbers of URLs."
                    },
                    {
                        "type": "p",
                        "text": "A well-planned website architecture can help prevent these problems from the beginning."
                    }
                ]
            },
            {
                "heading": "10. Optimise for local searches",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If your business serves customers in a specific location, local SEO can help improve your visibility in relevant searches."
                    },
                    {
                        "type": "p",
                        "text": "For eligible businesses, start by creating or optimising your Google Business Profile."
                    },
                    {
                        "type": "p",
                        "text": "Make sure it includes accurate information about:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Business name and category.",
                            "Address or service area.",
                            "Opening hours.",
                            "Contact details.",
                            "Website address.",
                            "Products and services.",
                            "Business photographs.",
                            "Genuine customer reviews."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Your website should also clearly explain where your business operates."
                    },
                    {
                        "type": "p",
                        "text": "For example, a furniture manufacturer based in Aberdeen could create a dedicated service page targeting bespoke furniture customers in Aberdeen and the surrounding areas."
                    },
                    {
                        "type": "p",
                        "text": "Avoid creating location pages for areas where your business does not genuinely operate."
                    }
                ]
            },
            {
                "heading": "11. Build backlinks and reputation",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Backlinks are links from other websites to your website."
                    },
                    {
                        "type": "p",
                        "text": "Relevant, trustworthy backlinks can help search engines discover your content and understand your website’s reputation."
                    },
                    {
                        "type": "p",
                        "text": "Potential sources of backlinks include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Business directories.",
                            "Industry associations.",
                            "Local business organisations.",
                            "Suppliers and stockists.",
                            "Business partners.",
                            "Relevant publications.",
                            "Local news websites.",
                            "Industry blogs.",
                            "Genuine collaborations."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, a product manufacturer could ask retail partners to include a link to its website when introducing the brand online."
                    },
                    {
                        "type": "p",
                        "text": "Focus on relevant, genuine opportunities rather than purchasing large numbers of low-quality backlinks."
                    }
                ]
            },
            {
                "heading": "12. Review existing pages",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Before publishing new content, review the pages you already have."
                    },
                    {
                        "type": "p",
                        "text": "Older pages may contain outdated information, broken links, missing details or content that no longer reflects your business."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Existing page",
                            "Recommended action"
                        ],
                        "rows": [
                            [
                                "Performing well and still relevant",
                                "Maintain and update when necessary"
                            ],
                            [
                                "Relevant but lacking information",
                                "Expand and improve"
                            ],
                            [
                                "Outdated information",
                                "Update with accurate details"
                            ],
                            [
                                "Multiple pages covering the same topic",
                                "Consider combining them"
                            ],
                            [
                                "High traffic but low conversions",
                                "Review content and customer journey"
                            ],
                            [
                                "Discontinued product",
                                "Keep useful information or redirect where appropriate"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "Regularly improving existing content can be more valuable than constantly creating new pages."
                    }
                ]
            },
            {
                "heading": "13. Track your results",
                "blocks": [
                    {
                        "type": "p",
                        "text": "SEO should be measured through business results, not rankings alone."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Metric",
                            "What it measures"
                        ],
                        "rows": [
                            [
                                "Impressions",
                                "How often your website appears in search results"
                            ],
                            [
                                "Organic clicks",
                                "Visits generated through organic search"
                            ],
                            [
                                "Click-through rate (CTR)",
                                "Percentage of impressions resulting in clicks"
                            ],
                            [
                                "Average position",
                                "General search ranking trends"
                            ],
                            [
                                "Organic conversions",
                                "Purchases or enquiries from organic traffic"
                            ],
                            [
                                "Organic revenue",
                                "Revenue attributed to organic search"
                            ],
                            [
                                "Conversion rate",
                                "Percentage of visitors completing a desired action"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Google Search Console helps you understand search performance, while Google Analytics 4 can help you track customer behaviour and conversions."
                    },
                    {
                        "type": "p",
                        "text": "Review your results regularly and record significant website changes so you can identify potential improvements over time."
                    }
                ]
            },
            {
                "heading": "14. Your 90-day SEO plan",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If you are unsure where to begin, use this practical three-month plan."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Period",
                            "Main tasks"
                        ],
                        "rows": [
                            [
                                "Days 1–15",
                                "Set up analytics, check indexing and review website performance"
                            ],
                            [
                                "Days 16–30",
                                "Research keywords and identify priority pages"
                            ],
                            [
                                "Days 31–45",
                                "Improve page titles, descriptions and existing content"
                            ],
                            [
                                "Days 46–60",
                                "Fix technical SEO issues and improve internal linking"
                            ],
                            [
                                "Days 61–75",
                                "Publish useful blog content and improve product or service pages"
                            ],
                            [
                                "Days 76–90",
                                "Review performance, identify new opportunities and plan further improvements"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "This is a suggested work schedule rather than a guaranteed timeframe for ranking improvements."
                    },
                    {
                        "type": "p",
                        "text": "SEO results depend on competition, website quality, existing visibility and the effectiveness of your improvements."
                    }
                ]
            },
            {
                "heading": "15. Common SEO mistakes",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Avoid these common mistakes when trying to improve your Google rankings:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Repeating keywords unnaturally throughout your content.",
                            "Copying competitor or supplier descriptions.",
                            "Publishing large amounts of low-quality content.",
                            "Creating duplicate pages for similar keywords.",
                            "Ignoring mobile website performance.",
                            "Purchasing low-quality backlinks.",
                            "Changing website URLs without redirects.",
                            "Focusing only on traffic rather than sales.",
                            "Expecting immediate results.",
                            "Paying for guaranteed first-page rankings."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "SEO is an ongoing process that requires regular improvements, monitoring and adaptation."
                    }
                ]
            },
            {
                "heading": "16. Improve your website’s Google visibility",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Improving your Google rankings starts with a website that is technically sound, easy to navigate and genuinely useful to customers."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we build custom-coded e-commerce and business websites with technical SEO, performance and scalability in mind."
                    },
                    {
                        "type": "p",
                        "text": "Our websites can include editable SEO settings, structured product catalogues, optimised page layouts, automated sitemap generation and analytics integrations."
                    },
                    {
                        "type": "p",
                        "text": "If you are unsure what is preventing your website from performing better on Google, request a free website review."
                    },
                    {
                        "type": "p",
                        "text": "We will identify potential improvements in SEO, website structure, performance and customer experience."
                    }
                ]
            }
        ],
    },
    {
        slug: "why-is-my-website-not-showing-up-on-google",
        seoTitle: "Why is my website not showing on Google?",
        title: "Why is my website not showing up on Google?",
        excerpt:
            "Find out whether indexing problems, technical restrictions or low rankings are preventing customers from finding your website on Google.",
        listingExcerpt:
            "Check indexing, Search Console, sitemaps, technical settings and migration issues, with a practical checklist for improving Google visibility.",
        seoDescription:
            "Why is your website not showing up on Google? Explore indexing issues, technical restrictions, low rankings and practical checks in Google Search Console.",
        category: "seo",
        publishedAt: "2026-08-13",
        updatedAt: "2026-12-09",
        readingMinutes: 11,
        cover: {
            tone: "accent",
            src: "/images/blog/website-not-showing-on-google.webp",
            alt: "Tablet showing the Google search page on a wooden desk",
            width: 1600,
            height: 1068,
        },
        "intro": "You have launched your website, but when you search for your business, products or services on Google, you cannot find it.",
        "lead": [
            {
                "type": "p",
                "text": "This is a common problem, particularly for new websites and businesses that have recently redesigned or migrated their existing sites."
            },
            {
                "type": "p",
                "text": "There are several possible reasons why your website is not appearing in search results. Some can be resolved within minutes, while others require technical improvements or a longer-term SEO strategy."
            },
            {
                "type": "p",
                "text": "This guide will help you identify the problem and understand what to do next."
            }
        ],
        "takeaways": [
            "Your website may not be indexed or may simply be ranking too low.",
            "Google Search Console can help identify indexing and technical issues.",
            "New websites may take time to appear in search results.",
            "Incorrect technical settings can prevent Google from accessing important pages.",
            "Being indexed does not guarantee high search rankings.",
            "Website migrations and redesigns can affect existing search visibility."
        ],
        "sections": [
            {
                "heading": "1. Check if your website is indexed",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Before making changes to your website, find out whether Google has indexed it."
                    },
                    {
                        "type": "p",
                        "text": "A quick way to check is to enter the following into Google:"
                    },
                    {
                        "type": "p",
                        "text": "site:yourwebsite.co.uk"
                    },
                    {
                        "type": "p",
                        "text": "Replace the example domain with your own website address."
                    },
                    {
                        "type": "p",
                        "text": "If Google displays pages from your website, at least some of your content has been indexed."
                    },
                    {
                        "type": "p",
                        "text": "However, this search does not provide a complete list of indexed pages. For a more reliable check, use Google Search Console."
                    },
                    {
                        "type": "p",
                        "text": "There are three main situations:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Situation",
                            "What it means"
                        ],
                        "rows": [
                            [
                                "Google has not discovered your website",
                                "Google may not know your pages exist"
                            ],
                            [
                                "Google has discovered but not indexed your pages",
                                "Google knows about the pages but has not included them in its index"
                            ],
                            [
                                "Your pages are indexed but rank poorly",
                                "Your website is eligible to appear but has limited search visibility"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "Identifying which situation applies to your website will help you choose the right solution."
                    }
                ]
            },
            {
                "heading": "2. Use Google Search Console",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Google Search Console is a free tool that helps website owners understand how their websites perform in Google Search."
                    },
                    {
                        "type": "p",
                        "text": "Once your website is verified, open the URL Inspection tool and enter the full address of the page you want to check."
                    },
                    {
                        "type": "p",
                        "text": "You may see one of the following results:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Status",
                            "What to do"
                        ],
                        "rows": [
                            [
                                "URL is on Google",
                                "Review search performance and improve rankings"
                            ],
                            [
                                "URL is unknown to Google",
                                "Check your sitemap and internal links"
                            ],
                            [
                                "Excluded by a noindex tag",
                                "Remove the restriction if the page should be public"
                            ],
                            [
                                "Blocked by robots.txt",
                                "Review your crawling settings"
                            ],
                            [
                                "Crawled – currently not indexed",
                                "Review content quality, duplication and page usefulness"
                            ],
                            [
                                "Discovered – currently not indexed",
                                "Review internal links, server performance and crawl accessibility"
                            ],
                            [
                                "Duplicate or alternative page",
                                "Check canonical settings"
                            ],
                            [
                                "Server error",
                                "Investigate hosting or backend issues"
                            ],
                            [
                                "Page with redirect",
                                "Check whether the redirect leads to the correct destination"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "After resolving a problem, you can request indexing through URL Inspection."
                    },
                    {
                        "type": "p",
                        "text": "A successful live test means Google can access the current version of the page. It does not guarantee that the page has been indexed or will rank in search results."
                    }
                ]
            },
            {
                "heading": "3. Your website is new",
                "blocks": [
                    {
                        "type": "p",
                        "text": "New websites do not always appear on Google immediately after launch."
                    },
                    {
                        "type": "p",
                        "text": "Google needs time to discover, crawl and evaluate their pages. This may take several days or weeks, and indexing is not guaranteed."
                    },
                    {
                        "type": "p",
                        "text": "To help Google discover your website:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Verify your website in Google Search Console.",
                            "Submit an XML sitemap.",
                            "Make sure important pages are accessible through navigation.",
                            "Add relevant internal links.",
                            "Request indexing for your most important pages.",
                            "Add your website to relevant business profiles and directories.",
                            "Obtain genuine links from business partners where appropriate."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Repeatedly requesting indexing for the same page will not necessarily speed up the process."
                    }
                ]
            },
            {
                "heading": "4. Missing or incorrect sitemap",
                "blocks": [
                    {
                        "type": "p",
                        "text": "An XML sitemap provides search engines with a list of important website pages."
                    },
                    {
                        "type": "p",
                        "text": "It is particularly useful for new websites, online shops and websites with large product catalogues."
                    },
                    {
                        "type": "p",
                        "text": "A sitemap is often available at:"
                    },
                    {
                        "type": "p",
                        "text": "yourwebsite.co.uk/sitemap.xml"
                    },
                    {
                        "type": "p",
                        "text": "You can submit it through the Sitemaps section of Google Search Console."
                    },
                    {
                        "type": "p",
                        "text": "A properly configured sitemap should generally contain:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Public pages intended for indexing.",
                            "Correct website URLs.",
                            "Canonical product and category pages.",
                            "Relevant blog articles.",
                            "Updated information when pages are added or removed."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "It should not contain broken URLs, redirected pages or pages intentionally excluded from indexing."
                    },
                    {
                        "type": "p",
                        "text": "Submitting a sitemap helps Google discover your pages but does not guarantee that every page will be indexed."
                    }
                ]
            },
            {
                "heading": "5. Technical restrictions",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Sometimes a website is not appearing on Google because technical settings prevent search engines from accessing or indexing its content."
                    },
                    {
                        "type": "h3",
                        "text": "Noindex tags"
                    },
                    {
                        "type": "p",
                        "text": "A noindex tag tells search engines not to include a page in their index."
                    },
                    {
                        "type": "p",
                        "text": "Developers often use this setting while a website is under development. If it is accidentally left enabled after launch, important pages may remain excluded from search results."
                    },
                    {
                        "type": "h3",
                        "text": "Robots.txt restrictions"
                    },
                    {
                        "type": "p",
                        "text": "A robots.txt file controls which parts of a website search engine crawlers can access."
                    },
                    {
                        "type": "p",
                        "text": "Incorrect settings may prevent Google from crawling important pages, product categories or website resources."
                    },
                    {
                        "type": "p",
                        "text": "However, blocking a page through robots.txt does not guarantee that its URL will disappear from search results."
                    },
                    {
                        "type": "h3",
                        "text": "Incorrect canonical tags"
                    },
                    {
                        "type": "p",
                        "text": "Canonical tags help search engines identify the preferred version of a page when similar URLs exist."
                    },
                    {
                        "type": "p",
                        "text": "Incorrect canonical settings may cause Google to select another page instead of the one you want to appear in search results."
                    },
                    {
                        "type": "h3",
                        "text": "Server errors"
                    },
                    {
                        "type": "p",
                        "text": "If Google repeatedly encounters server errors when accessing your website, crawling and indexing may be affected."
                    },
                    {
                        "type": "p",
                        "text": "Hosting issues, backend errors and incorrect server configurations should be investigated."
                    }
                ]
            },
            {
                "heading": "6. JavaScript and rendering",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Many modern websites are developed using JavaScript frameworks such as React and Next.js."
                    },
                    {
                        "type": "p",
                        "text": "Google can process JavaScript, but poorly implemented rendering can make important website content harder to discover."
                    },
                    {
                        "type": "p",
                        "text": "Potential problems include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Product information that only appears after user interaction.",
                            "Navigation without crawlable links.",
                            "Important content missing from the rendered page.",
                            "Failed API requests.",
                            "Product pages that return incorrect HTTP status codes.",
                            "Missing page-specific metadata."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, an online shop may display products correctly in a browser while Google encounters an incomplete version of the page."
                    },
                    {
                        "type": "p",
                        "text": "Server-side rendering, static generation and properly implemented client-side rendering can help address these issues."
                    },
                    {
                        "type": "p",
                        "text": "The rendered page should be checked using Google Search Console to confirm that important content is accessible."
                    }
                ]
            },
            {
                "heading": "7. Your website ranks too low",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If your website is indexed but you cannot find it when searching for your products or services, the problem may be low rankings rather than indexing."
                    },
                    {
                        "type": "p",
                        "text": "Common reasons include:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Problem",
                            "Potential solution"
                        ],
                        "rows": [
                            [
                                "Highly competitive keywords",
                                "Target more specific and relevant searches"
                            ],
                            [
                                "Limited page content",
                                "Add useful information that answers customer questions"
                            ],
                            [
                                "Generic page titles",
                                "Create descriptive, unique titles"
                            ],
                            [
                                "Poor website structure",
                                "Organise products and services into relevant pages"
                            ],
                            [
                                "Limited online reputation",
                                "Build genuine backlinks and business mentions"
                            ],
                            [
                                "Duplicate content",
                                "Improve originality and review canonical settings"
                            ],
                            [
                                "Weak internal linking",
                                "Connect relevant pages throughout your website"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "For example, a new skincare retailer may struggle to rank for a broad search such as “skincare”."
                    },
                    {
                        "type": "p",
                        "text": "More specific searches, such as “fragrance-free moisturiser for dry skin UK”, may provide a more relevant starting point if the business sells that type of product."
                    },
                    {
                        "type": "p",
                        "text": "Focus on attracting potential customers rather than competing for the broadest possible keywords."
                    }
                ]
            },
            {
                "heading": "8. E-commerce indexing issues",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Online shops can experience additional SEO challenges because of their [product catalogues](/blog/behind-the-build-structuring-a-large-product-catalogue-for-search/), filters and product variations."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Common issue",
                            "Recommended improvement"
                        ],
                        "rows": [
                            [
                                "Identical product titles",
                                "Create descriptive, product-specific titles"
                            ],
                            [
                                "Duplicate product descriptions",
                                "Add original and useful product information"
                            ],
                            [
                                "Multiple URLs for the same product",
                                "Review canonical settings"
                            ],
                            [
                                "Excessive filter URLs",
                                "Manage crawling and indexing rules"
                            ],
                            [
                                "Empty category pages",
                                "Add relevant products and useful information"
                            ],
                            [
                                "Products without internal links",
                                "Link products from categories and related pages"
                            ],
                            [
                                "Discontinued products",
                                "Choose an appropriate removal or redirect strategy"
                            ],
                            [
                                "Incorrect product structured data",
                                "Validate product information and structured data"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "For larger online shops, a well-planned catalogue structure is essential."
                    },
                    {
                        "type": "p",
                        "text": "Products should be easy for both customers and search engines to discover through category pages, navigation and internal links."
                    }
                ]
            },
            {
                "heading": "9. Mobile and performance issues",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Google primarily uses the mobile version of a website for indexing."
                    },
                    {
                        "type": "p",
                        "text": "If important content is missing from the mobile version, search visibility may be affected."
                    },
                    {
                        "type": "p",
                        "text": "Check that:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Product information is visible on mobile devices.",
                            "Navigation and internal links work correctly.",
                            "Images load properly.",
                            "Important text is not missing.",
                            "Website pages load within a reasonable time.",
                            "Forms and checkout functionality work correctly."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Use Google PageSpeed Insights to identify potential performance issues."
                    },
                    {
                        "type": "p",
                        "text": "[A slow website](/blog/why-site-speed-is-a-sales-feature-for-product-businesses/) can negatively affect customer experience and search performance. However, poor loading speed alone does not normally explain why an entire website is missing from Google."
                    }
                ]
            },
            {
                "heading": "10. Website redesign or migration",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If your website previously appeared on Google but lost visibility after a redesign, migration or hosting change, investigate what changed during the process."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Potential problem",
                            "What to check"
                        ],
                        "rows": [
                            [
                                "Changed page URLs",
                                "Permanent redirects from old URLs"
                            ],
                            [
                                "Missing content",
                                "Whether important pages were transferred"
                            ],
                            [
                                "Incorrect indexing settings",
                                "Noindex tags and robots.txt"
                            ],
                            [
                                "Broken internal links",
                                "Navigation and links to updated pages"
                            ],
                            [
                                "Incorrect canonical URLs",
                                "Preferred page addresses"
                            ],
                            [
                                "Missing sitemap",
                                "Updated XML sitemap"
                            ],
                            [
                                "Domain change",
                                "Redirects and Search Console configuration"
                            ],
                            [
                                "Server errors",
                                "Hosting and website availability"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "For example, changing a product URL from /products/handmade-candle to /shop/handmade-candle without setting up a redirect can affect the visibility of that product."
                    },
                    {
                        "type": "p",
                        "text": "A website migration should include an SEO migration plan, redirect mapping and post-launch monitoring."
                    },
                    {
                        "type": "p",
                        "text": "If your website disappeared without a redesign or migration, also check the Manual Actions and Security Issues reports in Google Search Console."
                    }
                ]
            },
            {
                "heading": "11. Local search visibility",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If your business is not appearing for local searches, the issue may relate to local SEO."
                    },
                    {
                        "type": "p",
                        "text": "For example, customers might search for:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Furniture makers in Aberdeen.",
                            "Independent gift shops in Edinburgh.",
                            "Handmade candles near me.",
                            "Lighting suppliers in Scotland."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "If your business is eligible for a Google Business Profile, make sure your profile contains accurate information, including your business category, location or service area, opening hours, website and contact details."
                    },
                    {
                        "type": "p",
                        "text": "Your website should also clearly explain where your business operates."
                    },
                    {
                        "type": "p",
                        "text": "Local search results depend on relevance, distance and prominence, so your business may appear differently depending on the customer’s location."
                    }
                ]
            },
            {
                "heading": "12. Common SEO mistakes",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Avoid these approaches when trying to get your website indexed or improve its rankings:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Submitting the same URL for indexing every day.",
                            "Adding excessive keywords to website pages.",
                            "Purchasing backlinks from unreliable websites.",
                            "Creating large numbers of duplicate pages.",
                            "Copying competitor or supplier content.",
                            "Paying for guaranteed first-page rankings.",
                            "Rebuilding your website without identifying the original problem."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Running Google Ads can help generate paid traffic, but it does not directly improve organic rankings or indexing."
                    }
                ]
            },
            {
                "heading": "13. Website visibility checklist",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Use this checklist to identify potential problems with your website."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Check",
                            "What to confirm"
                        ],
                        "rows": [
                            [
                                "Google Search Console",
                                "Website is verified"
                            ],
                            [
                                "URL Inspection",
                                "Important pages are indexed or eligible for indexing"
                            ],
                            [
                                "XML sitemap",
                                "Correct sitemap has been submitted"
                            ],
                            [
                                "Robots.txt",
                                "Important pages are not accidentally blocked"
                            ],
                            [
                                "Noindex tags",
                                "Public pages are not unintentionally excluded"
                            ],
                            [
                                "Canonical tags",
                                "Preferred URLs are configured correctly"
                            ],
                            [
                                "Internal links",
                                "Important pages are easy to discover"
                            ],
                            [
                                "Mobile version",
                                "Main content is accessible"
                            ],
                            [
                                "Website performance",
                                "Pages load within a reasonable time"
                            ],
                            [
                                "Page titles",
                                "Important pages have unique, descriptive titles"
                            ],
                            [
                                "Content",
                                "Pages contain useful and relevant information"
                            ],
                            [
                                "Redirects",
                                "Old URLs lead to relevant new pages"
                            ],
                            [
                                "Security",
                                "No unresolved security issues or manual actions"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Start with your homepage, main product categories and most commercially important pages."
                    },
                    {
                        "type": "p",
                        "text": "Fix indexing and technical problems before investing significant time in new content."
                    }
                ]
            },
            {
                "heading": "14. How long does it take?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "After resolving technical issues, Google needs time to revisit and process the affected pages."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Situation",
                            "Possible timeframe"
                        ],
                        "rows": [
                            [
                                "New website discovery",
                                "Several days to several weeks"
                            ],
                            [
                                "Individual page indexing",
                                "Several days to several weeks"
                            ],
                            [
                                "Technical issue resolution",
                                "Days or weeks after Google revisits the pages"
                            ],
                            [
                                "Website migration recovery",
                                "Several weeks to several months"
                            ],
                            [
                                "Significant ranking improvements",
                                "Several months or longer"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "These are illustrative timeframes rather than guarantees."
                    },
                    {
                        "type": "p",
                        "text": "After making improvements, request indexing where appropriate and monitor your website through Google Search Console."
                    },
                    {
                        "type": "p",
                        "text": "If your pages are indexed but still receive little organic traffic, the next step is to improve their content, relevance and overall SEO performance."
                    }
                ]
            },
            {
                "heading": "15. Need help getting your website on Google?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If your website is not appearing in Google search results, understanding the underlying problem is the first step towards improving its visibility."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we build custom-coded websites with technical SEO, website performance and search engine accessibility in mind."
                    },
                    {
                        "type": "p",
                        "text": "Our websites can include structured product catalogues, editable SEO settings, automated sitemap generation, canonical URLs, structured data and optimised page rendering."
                    },
                    {
                        "type": "p",
                        "text": "If you are experiencing indexing problems or struggling to attract organic traffic, request a free website review."
                    },
                    {
                        "type": "p",
                        "text": "We will help identify potential technical issues and opportunities to improve your website’s search visibility."
                    }
                ]
            }
        ],
    },
    {
        slug: "shopify-vs-custom-e-commerce-websites-which-is-right-for-your-business",
        seoTitle: "Shopify vs custom e-commerce websites",
        title:
            "Shopify vs custom e-commerce websites: which is right for your business?",
        excerpt:
            "Compare Shopify and custom e-commerce across shopping experiences, automation, management and long-term costs.",
        listingExcerpt:
            "Explore Shopify and custom e-commerce, from design and business tools to integrations, ownership, migration and three-year costs.",
        seoDescription:
            "Shopify vs custom e-commerce websites: compare functionality, automation, performance, ownership and long-term costs to choose the right solution.",
        category: "ecommerce",
        publishedAt: "2026-07-30",
        updatedAt: "2026-12-09",
        readingMinutes: 8,
        cover: {
            tone: "accent",
            src: "/images/blog/shopify-vs-custom-ecommerce-illustration.webp",
            alt: "Illustration of an online store with product cards, a shopping bag and a cart button",
            width: 1600,
            height: 800,
        },
        "intro": "Shopify provides businesses with an established platform for selling products online. It includes hosting, payment processing, product management and a wide range of applications, making it a popular choice for online retailers.",
        "lead": [
            {
                "type": "p",
                "text": "However, as a business grows, its requirements may extend beyond standard e-commerce functionality."
            },
            {
                "type": "p",
                "text": "Custom e-commerce development offers greater flexibility, allowing businesses to create a shopping experience and management system tailored to their specific needs."
            },
            {
                "type": "p",
                "text": "So, which approach is right for your business?"
            }
        ],
        "takeaways": [
            "Shopify offers a convenient solution for businesses with standard e-commerce requirements.",
            "Custom development provides greater control over functionality, design and business processes.",
            "Paid applications, platform fees and manual work can increase long-term operating costs.",
            "A custom online shop can combine sales, automation and business management within one system.",
            "The right choice depends on your current requirements and future growth plans."
        ],
        "sections": [
            {
                "heading": "1. Key differences",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Shopify provides an existing e-commerce infrastructure that businesses can customise using themes, applications and development tools."
                    },
                    {
                        "type": "p",
                        "text": "[A custom e-commerce website](/blog/how-much-does-a-custom-e-commerce-website-cost-in-the-uk/) is designed and developed around the specific requirements of the business."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Feature",
                            "Shopify",
                            "Custom e‑commerce"
                        ],
                        "rows": [
                            [
                                "Initial investment",
                                "Generally lower",
                                "Generally higher"
                            ],
                            [
                                "Design",
                                "Themes and custom storefronts",
                                "Individually designed"
                            ],
                            [
                                "Functionality",
                                "Built-in tools, apps and extensions",
                                "Tailored to business requirements"
                            ],
                            [
                                "Checkout",
                                "Platform and plan-dependent options",
                                "Greater control within payment and security requirements"
                            ],
                            [
                                "Administration",
                                "Shopify dashboard",
                                "Bespoke management system"
                            ],
                            [
                                "Hosting",
                                "Included",
                                "Independently selected"
                            ],
                            [
                                "Integrations",
                                "Existing apps and APIs",
                                "Custom integrations"
                            ],
                            [
                                "Scalability",
                                "Within platform capabilities",
                                "Depends on architecture"
                            ],
                            [
                                "Ongoing costs",
                                "Subscriptions, apps and support",
                                "Hosting, maintenance and services"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Shopify provides a ready-made infrastructure. Custom development gives businesses greater control over how that infrastructure is designed and used."
                    }
                ]
            },
            {
                "heading": "2. Design and shopping experience",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Shopify offers a wide range of professional themes that can be customised to reflect a brand’s identity."
                    },
                    {
                        "type": "p",
                        "text": "However, businesses with more complex products may require a shopping experience that goes beyond standard product pages."
                    },
                    {
                        "type": "p",
                        "text": "For example, a lighting retailer might need detailed product comparisons, compatibility information and advanced filtering. A skincare brand might want a personalised routine builder that recommends several complementary products."
                    },
                    {
                        "type": "p",
                        "text": "Custom development allows these experiences to be designed around the customer’s purchasing journey."
                    },
                    {
                        "type": "p",
                        "text": "Rather than adapting products to an existing layout, the website can be structured around how customers discover, compare and purchase them."
                    }
                ]
            },
            {
                "heading": "3. Custom functionality",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Shopify supports extensive functionality through its built-in features, applications and development tools."
                    },
                    {
                        "type": "p",
                        "text": "However, when a business requires several interconnected features or complex purchasing rules, bespoke development may offer a more integrated solution."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Business requirement",
                            "Potential custom solution"
                        ],
                        "rows": [
                            [
                                "Personalised shopping",
                                "Product recommendation quizzes"
                            ],
                            [
                                "Custom product bundles",
                                "Build-your-own gift boxes"
                            ],
                            [
                                "Complex promotions",
                                "Bespoke discount and promotional logic"
                            ],
                            [
                                "Made-to-order products",
                                "Interactive product configurators"
                            ],
                            [
                                "Wholesale operations",
                                "Dedicated B2B customer portal"
                            ],
                            [
                                "Repeat purchases",
                                "Personalised subscriptions and reordering"
                            ],
                            [
                                "Physical retail locations",
                                "Interactive stockist maps"
                            ],
                            [
                                "Complex delivery requirements",
                                "Custom shipping calculations"
                            ],
                            [
                                "Business reporting",
                                "Personalised analytics dashboards"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "For example, a beauty retailer might want customers to complete a questionnaire, receive personalised product recommendations and automatically qualify for relevant promotional offers."
                    },
                    {
                        "type": "p",
                        "text": "With custom development, these features can be designed to work together as part of one shopping experience."
                    },
                    {
                        "type": "p",
                        "text": "Some can also be implemented within Shopify. The difference is the level of flexibility, integration and ongoing control available to the business."
                    }
                ]
            },
            {
                "heading": "4. Business management",
                "blocks": [
                    {
                        "type": "p",
                        "text": "An online shop should support the people running the business, not just the customers purchasing products."
                    },
                    {
                        "type": "p",
                        "text": "Shopify provides an established administration dashboard for managing products, orders, inventory and reporting."
                    },
                    {
                        "type": "p",
                        "text": "A custom administration dashboard can extend beyond standard e-commerce management and include tools designed around specific business processes."
                    },
                    {
                        "type": "p",
                        "text": "These may include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Product, category and inventory management.",
                            "Automatic promotional campaigns.",
                            "Order processing and delivery management.",
                            "Invoice generation.",
                            "Editable website sections and banners.",
                            "Wholesale customer management.",
                            "Sales and revenue reporting.",
                            "Product performance statistics.",
                            "Customer purchasing behaviour.",
                            "Order source tracking.",
                            "Staff access and permissions."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, a business could manage its online orders, [wholesale enquiries](/blog/template-or-custom-when-a-uk-wholesaler-outgrows-shopify-themes/), promotional offers and sales statistics from a single administration dashboard."
                    },
                    {
                        "type": "p",
                        "text": "This can reduce the need to switch between different applications and manually transfer information between systems."
                    }
                ]
            },
            {
                "heading": "5. Automation and integrations",
                "blocks": [
                    {
                        "type": "p",
                        "text": "As order volumes increase, repetitive administrative tasks can become a significant operating expense."
                    },
                    {
                        "type": "p",
                        "text": "Custom development can help automate processes such as:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Manual task",
                            "Potential automation"
                        ],
                        "rows": [
                            [
                                "Creating invoices",
                                "Automatic invoice generation"
                            ],
                            [
                                "Updating stock across systems",
                                "Inventory synchronisation"
                            ],
                            [
                                "Checking promotional eligibility",
                                "Automatic discount calculations"
                            ],
                            [
                                "Processing wholesale applications",
                                "Account approval workflows"
                            ],
                            [
                                "Preparing sales reports",
                                "Automated business reporting"
                            ],
                            [
                                "Sending order updates",
                                "Automated customer notifications"
                            ],
                            [
                                "Transferring order information",
                                "Accounting and fulfilment integrations"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "Shopify also supports automation through its own tools and third-party applications."
                    },
                    {
                        "type": "p",
                        "text": "Custom development becomes particularly useful when existing solutions cannot accommodate specific business rules or when several applications need to work together."
                    },
                    {
                        "type": "p",
                        "text": "The objective is to reduce unnecessary work, minimise errors and allow the team to focus on growing the business."
                    }
                ]
            },
            {
                "heading": "6. Performance and SEO",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Shopify provides a strong foundation for e-commerce SEO and website performance."
                    },
                    {
                        "type": "p",
                        "text": "However, large themes, multiple applications, tracking scripts and unoptimised images can affect loading times."
                    },
                    {
                        "type": "p",
                        "text": "Custom development gives developers greater control over:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Website code and loading strategies.",
                            "Product filtering and search.",
                            "Image optimisation.",
                            "Database performance.",
                            "Page structure and URLs.",
                            "Technical SEO.",
                            "Caching.",
                            "Third-party integrations."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "This flexibility can be especially valuable for businesses with [large product catalogues](/blog/behind-the-build-structuring-a-large-product-catalogue-for-search/) and complex shopping functionality."
                    },
                    {
                        "type": "p",
                        "text": "However, a custom website is not automatically faster or better for SEO. Performance and search visibility depend on the quality of development, content and ongoing optimisation."
                    }
                ]
            },
            {
                "heading": "7. Long-term costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Shopify generally requires a lower initial investment, but businesses may face additional recurring expenses as their requirements grow."
                    },
                    {
                        "type": "p",
                        "text": "These can include platform subscriptions, premium applications, transaction fees where applicable, development support and staff time spent on manual processes."
                    },
                    {
                        "type": "p",
                        "text": "Custom development typically requires a higher upfront investment but may reduce reliance on recurring application subscriptions."
                    },
                    {
                        "type": "h3",
                        "text": "Three-year cost comparison"
                    },
                    {
                        "type": "p",
                        "text": "Consider an established online shop that requires advanced promotions, product recommendations, reporting and order automation."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Expense",
                            "Shopify",
                            "Custom e‑commerce"
                        ],
                        "rows": [
                            [
                                "Initial development",
                                "£1,500",
                                "£3,000"
                            ],
                            [
                                "Platform subscription or hosting",
                                "£360/year",
                                "£240/year"
                            ],
                            [
                                "Paid applications and services",
                                "£1,200/year",
                                "£240/year"
                            ],
                            [
                                "Maintenance and support",
                                "£360/year",
                                "£600/year"
                            ],
                            [
                                "First-year total",
                                "£3,420",
                                "£4,080"
                            ],
                            [
                                "Second-year total",
                                "£1,920",
                                "£1,080"
                            ],
                            [
                                "Third-year total",
                                "£1,920",
                                "£1,080"
                            ],
                            [
                                "Three-year total",
                                "£7,260",
                                "£6,240"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Potential three-year savings with custom development: £1,020."
                    },
                    {
                        "type": "p",
                        "text": "This example does not include potential savings from automation or reduced administrative work."
                    },
                    {
                        "type": "p",
                        "text": "The figures are illustrative, not official Shopify prices or fixed development quotes. Actual costs depend on the selected plan, applications, payment provider, functionality and maintenance requirements. Payment processing fees and applicable taxes are excluded from both options."
                    },
                    {
                        "type": "p",
                        "text": "For businesses requiring several paid applications, custom development may become more cost-effective over time."
                    }
                ]
            },
            {
                "heading": "8. Ownership and flexibility",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Shopify websites operate within the Shopify ecosystem. Businesses can export certain information, but platform-specific functionality and themes cannot generally be transferred directly to an independent system."
                    },
                    {
                        "type": "p",
                        "text": "Custom development can provide greater flexibility over hosting, source code, database structure and future development."
                    },
                    {
                        "type": "p",
                        "text": "Before commissioning a website, clarify:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Who owns the source code?",
                            "Who controls the hosting and domain?",
                            "Can business data be exported?",
                            "Can another developer maintain the website?",
                            "Are there dependencies on third-party services?",
                            "Who is responsible for security and maintenance?"
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Ownership and portability depend on the development agreement, architecture and software licences."
                    }
                ]
            },
            {
                "heading": "9. When to choose Shopify",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Shopify may be the right choice if you:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Are launching your first online shop.",
                            "Have a limited initial budget.",
                            "Sell products with straightforward purchasing requirements.",
                            "Need to launch quickly.",
                            "Prefer a managed e-commerce platform.",
                            "Can meet your requirements using existing features and applications."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For many small and growing retailers, Shopify provides everything necessary to operate successfully."
                    }
                ]
            },
            {
                "heading": "10. When to go custom",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Custom e-commerce development is worth considering if you:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Need advanced product customisation.",
                            "Require complex pricing or promotional rules.",
                            "Want a dedicated wholesale ordering system.",
                            "Rely on multiple paid applications.",
                            "Spend significant time on repetitive administrative tasks.",
                            "Need a personalised administration dashboard.",
                            "Require specialised integrations.",
                            "Want greater control over the customer experience.",
                            "Have outgrown the limitations of your existing website."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For established product businesses, a custom website can become more than an online shop. It can serve as a central system for managing sales, customers, products and daily operations."
                    }
                ]
            },
            {
                "heading": "11. Moving from Shopify",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Moving to a custom e-commerce website requires careful planning."
                    },
                    {
                        "type": "p",
                        "text": "Before migration, consider:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Product information, categories and images.",
                            "Customer accounts and order history.",
                            "Inventory and pricing information.",
                            "Payment and delivery integrations.",
                            "Existing promotional rules.",
                            "SEO settings and URL redirects.",
                            "Analytics and conversion tracking.",
                            "Order fulfilment and refund processes."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Not all information can be transferred directly. Customer passwords, for example, may require an account activation or password reset process."
                    },
                    {
                        "type": "p",
                        "text": "The new website should be fully tested before switching the domain, including payments, orders, stock management and customer notifications."
                    }
                ]
            },
            {
                "heading": "12. Which option is right for your business?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Shopify is a practical solution for businesses that need a reliable, ready-made e-commerce platform."
                    },
                    {
                        "type": "p",
                        "text": "Custom development becomes particularly valuable when a business needs greater flexibility, advanced functionality, automation and a website that supports its individual operations."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we build custom-coded e-commerce websites from scratch, combining individual design with bespoke functionality and business management tools."
                    },
                    {
                        "type": "p",
                        "text": "If you are unsure whether your existing Shopify website meets your requirements, we offer a free website review to help identify opportunities for improvement."
                    }
                ]
            }
        ],
    },
    {
        slug: "why-your-business-needs-a-professional-website-not-just-a-template",
        seoTitle: "Why your business needs a professional website",
        title:
            "Why your business needs a professional website, not just a template",
        excerpt:
            "How to choose between templates and custom development based on your business needs, functionality and long-term costs.",
        listingExcerpt:
            "Compare templates and custom websites, from design and business tools to ownership, scalability and ongoing costs.",
        seoDescription:
            "Discover when a template fits your business and when custom website development is worth considering. Compare functionality, ownership and long-term costs.",
        category: "web-design",
        publishedAt: "2026-07-01",
        updatedAt: "2026-12-09",
        readingMinutes: 12,
        cover: {
            tone: "accent",
            src: "/images/blog/professional-website-design-monitors.webp",
            alt: "Two desktop monitors showing professional website design layouts being reviewed",
            width: 1600,
            height: 800,
        },
        "intro": "Website templates make it possible to launch a website quickly and at a relatively low cost. For some businesses, they are a perfectly reasonable starting point.",
        "lead": [
            {
                "type": "p",
                "text": "However, choosing an attractive template is only one part of building an effective website. Your website also needs to reflect how your business operates, meet your customers’ needs, support your marketing activities and adapt as your company grows."
            },
            {
                "type": "p",
                "text": "The difference between a ready-made template and a professionally developed website becomes particularly important when your business needs more than a basic online presence."
            }
        ],
        "takeaways": [
            "A professional website is designed around your business objectives, customer needs and internal processes.",
            "Templates can be a suitable starting point, but their limitations may become more noticeable as your business grows.",
            "Custom functionality can improve the customer experience and reduce manual administrative work.",
            "The initial development cost is only one part of the total cost of owning a website.",
            "Not every business needs a custom-built website. The right solution depends on your requirements, budget and future plans."
        ],
        "sections": [
            {
                "heading": "1. Business needs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "When you choose a template, you start with an existing structure and adapt your content to fit it."
                    },
                    {
                        "type": "p",
                        "text": "Professional website development starts with a different set of questions:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Who are your customers?",
                            "What information do they need before making a purchase?",
                            "How do they currently contact or buy from you?",
                            "What tasks take up your team’s time?",
                            "What would you like your website to achieve?",
                            "How might your business change over the next few years?"
                        ]
                    },
                    {
                        "type": "p",
                        "text": "The answers influence the website’s structure, design, functionality and management system."
                    },
                    {
                        "type": "p",
                        "text": "For example, a bespoke furniture manufacturer may need a website that allows customers to select materials, provide dimensions, upload photographs and request a personalised quote."
                    },
                    {
                        "type": "p",
                        "text": "A coffee brand may need subscriptions, personalised product recommendations, wholesale accounts and easy reordering."
                    },
                    {
                        "type": "p",
                        "text": "Both businesses need a website, but their requirements are completely different."
                    },
                    {
                        "type": "p",
                        "text": "A professional approach ensures that the website supports those requirements rather than forcing the business to work around a predetermined layout."
                    }
                ]
            },
            {
                "heading": "2. Brand identity",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Templates are created to appeal to a wide range of businesses. Their layouts, navigation, typography and page structures are often designed around common industry requirements."
                    },
                    {
                        "type": "p",
                        "text": "This can be useful, but it can also make it harder to create a distinctive online experience."
                    },
                    {
                        "type": "p",
                        "text": "Professional website design considers your brand identity, product positioning, target audience and the way customers interact with your business."
                    },
                    {
                        "type": "p",
                        "text": "For example, a premium skincare brand might benefit from detailed product photography, ingredient comparisons and a personalised skincare recommendation tool."
                    },
                    {
                        "type": "p",
                        "text": "A children’s activity centre might need a more colourful design, clear age categories, availability information and a straightforward booking process."
                    },
                    {
                        "type": "p",
                        "text": "The purpose of custom design is not simply to make a website look different. It is to present your business in a way that makes sense to your customers."
                    }
                ]
            },
            {
                "heading": "3. Custom functionality",
                "blocks": [
                    {
                        "type": "p",
                        "text": "One of the biggest advantages of professional web development is the ability to introduce functionality that solves specific business problems."
                    },
                    {
                        "type": "p",
                        "text": "Many businesses continue to manage important processes manually because their existing websites cannot support them."
                    },
                    {
                        "type": "p",
                        "text": "Customers send messages to check availability. Staff calculate prices using spreadsheets. Wholesale orders arrive through email. Product recommendations are provided individually through social media."
                    },
                    {
                        "type": "p",
                        "text": "Some of these processes could be simplified through website functionality."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Business requirement",
                            "Potential website solution"
                        ],
                        "columnLayout": "balanced",
                        "rows": [
                            [
                                "Customers struggle to choose a suitable product",
                                "Personalised product recommendation quiz"
                            ],
                            [
                                "Customers frequently request price estimates",
                                "Interactive price calculator"
                            ],
                            [
                                "Products have multiple customisation options",
                                "Product configurator"
                            ],
                            [
                                "Appointments are arranged manually",
                                "Online booking system"
                            ],
                            [
                                "Customers regularly reorder the same products",
                                "Subscriptions and quick reordering"
                            ],
                            [
                                "Wholesale orders are processed through email",
                                "Dedicated wholesale customer portal"
                            ],
                            [
                                "Customers want personalised gifts",
                                "Build-your-own gift box"
                            ],
                            [
                                "Customers cannot find nearby retailers",
                                "Interactive stockist map"
                            ],
                            [
                                "Staff answer repetitive questions",
                                "Automated shopping assistant or chatbot"
                            ],
                            [
                                "Business information is spread across several platforms",
                                "Centralised management dashboard"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Some of these features can be added to template-based websites through existing applications or integrations. Others may require custom development, particularly when the business has specific rules or workflows."
                    },
                    {
                        "type": "p",
                        "text": "The important question is not whether a feature is technically possible, but whether it works in the way your business needs it to."
                    }
                ]
            },
            {
                "heading": "4. Website management",
                "blocks": [
                    {
                        "type": "p",
                        "text": "The customer-facing website is only one part of the system."
                    },
                    {
                        "type": "p",
                        "text": "Behind it, your team needs tools to manage products, content, enquiries, bookings and other business activities."
                    },
                    {
                        "type": "p",
                        "text": "A standard administration dashboard may provide everything a small business needs. However, more complex operations may require additional functionality."
                    },
                    {
                        "type": "p",
                        "text": "For example, an online retailer might want to:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Manage products, stock and orders.",
                            "Create automatic promotional offers.",
                            "Edit homepage sections and banners.",
                            "Generate invoices and sales reports.",
                            "Track order sources.",
                            "Identify popular products.",
                            "Monitor repeat purchases.",
                            "Manage wholesale customers separately.",
                            "Give different staff members different access permissions."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "A professionally developed management system can bring relevant information and processes together."
                    },
                    {
                        "type": "p",
                        "text": "Consider how much time your team currently spends switching between different platforms, copying information into spreadsheets or manually completing repetitive tasks."
                    },
                    {
                        "type": "p",
                        "text": "If a website improvement saves several hours of administrative work every week, its value extends beyond the customer-facing design."
                    }
                ]
            },
            {
                "heading": "5. Performance and SEO",
                "blocks": [
                    {
                        "type": "p",
                        "text": "An attractive website is not necessarily a fast or search-friendly website."
                    },
                    {
                        "type": "p",
                        "text": "Some templates include scripts, animations and functionality that a particular business does not need. Additional applications and integrations can also increase the amount of code a website loads."
                    },
                    {
                        "type": "p",
                        "text": "Professional development provides an opportunity to make more deliberate decisions about website architecture, performance and search visibility."
                    },
                    {
                        "type": "p",
                        "text": "Important considerations include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Optimised images and fonts.",
                            "Efficient loading of website content.",
                            "Mobile usability.",
                            "Clear page structures.",
                            "Unique SEO titles and descriptions.",
                            "Search-friendly URLs.",
                            "Internal linking.",
                            "Structured data where appropriate.",
                            "Accessible navigation and forms."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "However, custom development does not automatically guarantee better performance or higher Google rankings. A well-built template-based website can perform better than a poorly developed custom website."
                    },
                    {
                        "type": "p",
                        "text": "The quality of implementation matters more than the development approach alone."
                    },
                    {
                        "type": "p",
                        "text": "You can check your existing website using Google PageSpeed Insights and Google Search Console."
                    }
                ]
            },
            {
                "heading": "6. Long-term costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A template-based website will often have a [lower initial development cost](/blog/how-much-does-a-website-cost-in-the-uk/). However, the initial price does not always reflect what the website will cost to operate over several years."
                    },
                    {
                        "type": "p",
                        "text": "Depending on the platform and your requirements, ongoing expenses may include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Platform subscriptions.",
                            "Premium themes.",
                            "Paid applications and plugins.",
                            "Transaction or payment processing fees.",
                            "Third-party integrations.",
                            "Maintenance and security updates.",
                            "Developer support.",
                            "Additional functionality."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Custom websites also have ongoing costs, including hosting, maintenance, security, technical support and future development."
                    },
                    {
                        "type": "p",
                        "text": "Before choosing an approach, compare the complete cost over a realistic period."
                    },
                    {
                        "type": "h3",
                        "text": "An example of recurring application costs"
                    },
                    {
                        "type": "p",
                        "text": "Imagine an online shop uses several paid applications to support its operations."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Application",
                            "Illustrative monthly cost"
                        ],
                        "columnLayout": "label-wide",
                        "rows": [
                            [
                                "Product recommendation quiz",
                                "£25"
                            ],
                            [
                                "Subscription management",
                                "£35"
                            ],
                            [
                                "Product bundles",
                                "£20"
                            ],
                            [
                                "Advanced reporting",
                                "£30"
                            ],
                            [
                                "Wholesale functionality",
                                "£40"
                            ],
                            [
                                "Total",
                                "£150"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "That would represent £1,800 per year, or £5,400 over three years, excluding the main platform subscription and other expenses."
                    },
                    {
                        "type": "p",
                        "text": "These figures are illustrative rather than actual application prices."
                    },
                    {
                        "type": "p",
                        "text": "Custom development may reduce dependence on certain paid applications, but it also requires an initial investment and ongoing maintenance. In some cases, an existing application will remain the more economical solution."
                    },
                    {
                        "type": "p",
                        "text": "The best approach is to compare the costs and benefits of each option against your actual business requirements."
                    }
                ]
            },
            {
                "heading": "7. Scalability",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A website that meets your needs today may not meet them in two or three years."
                    },
                    {
                        "type": "p",
                        "text": "As your business develops, you might introduce new product ranges, expand into different markets, work with wholesale customers or open additional locations."
                    },
                    {
                        "type": "p",
                        "text": "An online shop that initially sells ten products might eventually need hundreds of products, advanced filtering, different customer groups and integrations with stock management systems."
                    },
                    {
                        "type": "p",
                        "text": "A local service business might expand into several locations and require separate booking calendars, staff accounts and centralised reporting."
                    },
                    {
                        "type": "p",
                        "text": "Before investing in a website, consider your likely future requirements."
                    },
                    {
                        "type": "p",
                        "text": "Ask your developer:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Can new features be added later?",
                            "Can the website support additional products, services or locations?",
                            "Can it integrate with other business systems?",
                            "Can customer and product data be exported?",
                            "What happens if I change developers?",
                            "Who owns the website code, design and content?",
                            "How will future updates be managed?"
                        ]
                    },
                    {
                        "type": "p",
                        "text": "The answers can help you avoid investing in a solution that becomes difficult or expensive to change later."
                    }
                ]
            },
            {
                "heading": "8. Website ownership",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Website ownership is an important consideration that businesses sometimes overlook."
                    },
                    {
                        "type": "p",
                        "text": "Before starting a project, establish who controls the following:"
                    },
                    {
                        "type": "table",
                        columnLayout: "description",
                        "head": [
                            "Website asset",
                            "What to clarify"
                        ],
                        "rows": [
                            [
                                "Domain name",
                                "Is it registered in your business’s name or account?"
                            ],
                            [
                                "Hosting",
                                "Who controls the hosting account?"
                            ],
                            [
                                "Source code",
                                "What ownership and usage rights are included in the agreement?"
                            ],
                            [
                                "Website content",
                                "Can you access and export your content?"
                            ],
                            [
                                "Customer data",
                                "Can you securely access and transfer relevant data?"
                            ],
                            [
                                "Third-party services",
                                "Are subscriptions registered under your business account?"
                            ],
                            [
                                "Analytics",
                                "Does your business have administrative access?"
                            ],
                            [
                                "Documentation",
                                "Will another developer be able to understand and maintain the website?"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "A custom-built website does not automatically mean you own all its source code. Ownership and licensing arrangements depend on your development agreement."
                    },
                    {
                        "type": "p",
                        "text": "Similarly, using a template-based platform does not necessarily mean you lack control over your business data."
                    },
                    {
                        "type": "p",
                        "text": "Discuss these arrangements before signing a contract. Your website should remain a manageable business asset, even if your relationship with a developer changes."
                    }
                ]
            },
            {
                "heading": "9. When to use a template",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Not every business needs a fully custom website."
                    },
                    {
                        "type": "p",
                        "text": "A template-based solution may be appropriate if:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "You are launching a new business and testing demand.",
                            "Your budget is limited.",
                            "You need a website within a short timeframe.",
                            "Your requirements are relatively straightforward.",
                            "Existing platform features meet your needs.",
                            "You do not currently require complex integrations or functionality."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, a new independent consultant who needs a homepage, information about services and a contact form may not benefit from investing in a complex custom system."
                    },
                    {
                        "type": "p",
                        "text": "An early-stage product business may also prefer to launch with an existing e-commerce platform before investing in more advanced functionality."
                    },
                    {
                        "type": "p",
                        "text": "Starting with a simpler website can be a sensible business decision."
                    }
                ]
            },
            {
                "heading": "10. When to go custom",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Custom development becomes more relevant when your website needs to support requirements that existing solutions cannot meet effectively."
                    },
                    {
                        "type": "p",
                        "text": "Common situations include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Your team relies on several paid applications to complete essential tasks.",
                            "Your website cannot support your pricing or promotional rules.",
                            "Customers need advanced product customisation.",
                            "Your team spends significant time on repetitive administrative work.",
                            "You need a specialised booking or ordering system.",
                            "Your existing website is difficult to maintain or expand.",
                            "You require integrations between several business systems.",
                            "You want a customer experience that cannot be achieved easily within your current platform."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "In these situations, custom development can provide greater flexibility."
                    },
                    {
                        "type": "p",
                        "text": "However, replacing the entire website is not always necessary. Developing a new feature, improving an existing integration or redesigning an important section may be enough."
                    }
                ]
            },
            {
                "heading": "11. Templates vs custom websites",
                "blocks": [
                    {
                        "type": "table",
                        "head": [
                            "Consideration",
                            "Template-based website",
                            "Custom-built website"
                        ],
                        "rows": [
                            [
                                "Initial cost",
                                "Generally lower",
                                "Generally higher"
                            ],
                            [
                                "Development time",
                                "Usually shorter",
                                "Depends on project complexity"
                            ],
                            [
                                "Design flexibility",
                                "Depends on the theme and platform",
                                "Can be tailored to specific requirements"
                            ],
                            [
                                "Functionality",
                                "Built-in features, applications and custom extensions",
                                "Developed around agreed business requirements"
                            ],
                            [
                                "Administration",
                                "Existing platform dashboard",
                                "Existing or bespoke management system"
                            ],
                            [
                                "Performance",
                                "Depends on implementation and integrations",
                                "Depends on architecture and implementation"
                            ],
                            [
                                "SEO",
                                "Can support effective SEO",
                                "Can support effective SEO with greater architectural flexibility"
                            ],
                            [
                                "Ongoing costs",
                                "Platform, applications and maintenance",
                                "Hosting, maintenance and development"
                            ],
                            [
                                "Scalability",
                                "Depends on platform capabilities",
                                "Depends on architecture and development quality"
                            ],
                            [
                                "Ownership",
                                "Depends on platform terms and agreements",
                                "Depends on development agreements and licensing"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Neither approach is automatically better in every situation."
                    },
                    {
                        "type": "p",
                        "text": "The right choice depends on the complexity of your business, your available budget and the role your website plays in your operations."
                    }
                ]
            },
            {
                "heading": "12. Choosing the right solution",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Before investing in a new website, review your current situation."
                    },
                    {
                        "type": "p",
                        "text": "Ask yourself the following questions:"
                    },
                    {
                        "type": "list",
                        "ordered": true,
                        "items": [
                            "What are the three most important things my website needs to achieve?",
                            "What problems do customers experience when using it?",
                            "What tasks does my team currently complete manually?",
                            "Which applications and subscriptions am I paying for?",
                            "Are there features I need but cannot implement effectively?",
                            "Can my team update the website without technical assistance?",
                            "What changes do I expect in my business over the next three years?",
                            "Would improving the existing website solve these problems, or is a new system necessary?"
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Write down your answers before requesting development quotes."
                    },
                    {
                        "type": "p",
                        "text": "This will help you compare proposals based on what each solution delivers rather than simply comparing design examples and prices."
                    },
                    {
                        "type": "p",
                        "text": "A professional developer should be able to explain which requirements can be met using existing tools, which require custom development and which may not be worth investing in at your current stage."
                    }
                ]
            },
            {
                "heading": "Final thoughts",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A professional website is not defined by whether it uses a template or is built entirely from scratch."
                    },
                    {
                        "type": "p",
                        "text": "It is defined by how well it supports your customers, your team and your business objectives."
                    },
                    {
                        "type": "p",
                        "text": "Templates can provide a practical foundation. Custom development can provide additional flexibility when your requirements become more complex."
                    },
                    {
                        "type": "p",
                        "text": "The most valuable investment is a website that solves real business problems, is reliable to operate and can adapt as your business grows."
                    },
                    {
                        "type": "h3",
                        "text": "Need help deciding which approach is right for your business?"
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we specialise in building custom websites, online shops and business-specific functionality from scratch."
                    },
                    {
                        "type": "p",
                        "text": "Whether you need a new website, additional features, a custom management dashboard or improvements to your existing website, we can help you explore the available options."
                    },
                    {
                        "type": "p",
                        "text": "We offer a complimentary website review to identify practical improvements and help you decide whether your business [needs a redesign](/blog/7-signs-your-business-needs-a-website-redesign/), additional functionality or a completely new website."
                    },
                ]
            }
        ],
    },
    {
        slug: "custom-web-design-vs-website-templates-which-is-better-for-your-business",
        seoTitle: "Custom web design vs website templates",
        title:
            "Custom web design vs website templates: which is better for your business?",
        excerpt:
            "Compare website templates and custom development across design, functionality, performance and long-term costs.",
        listingExcerpt:
            "Understand the differences between templates and custom websites, and choose an approach that supports your business requirements and growth plans.",
        seoDescription:
            "Custom web design vs website templates: compare design, functionality, performance, SEO and long-term costs to choose the right approach for your business.",
        category: "web-development",
        publishedAt: "2026-06-10",
        updatedAt: "2026-12-09",
        readingMinutes: 4,
        cover: {
            tone: "paper",
            src: "/images/blog/custom-vs-template-website-design-illustration.webp",
            alt: "Illustration comparing a template-based website with a custom-designed one",
            width: 1600,
            height: 800,
        },
        "intro": "Choosing between a website template and custom web development is not just a design decision. It affects how your website works, how customers interact with your business and how easily you can introduce new features as your company grows.",
        "lead": [
            {
                "type": "p",
                "text": "While templates offer a quick and affordable starting point, custom websites provide greater flexibility and control over the entire online experience."
            }
        ],
        "takeaways": [
            "Templates are generally quicker and cheaper to launch.",
            "Custom websites offer greater design and functionality flexibility.",
            "Bespoke development can reduce reliance on paid plugins and manual processes.",
            "The right investment depends on your business requirements and growth plans."
        ],
        "sections": [
            {
                "heading": "1. Key differences",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A website template provides a ready-made structure that you customise with your branding, content and images."
                    },
                    {
                        "type": "p",
                        "text": "A custom website is designed and developed from scratch around your business requirements, customer needs and objectives."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Feature",
                            "Website template",
                            "Custom website"
                        ],
                        "rows": [
                            [
                                "Initial cost",
                                "Generally lower",
                                "Generally higher"
                            ],
                            [
                                "Development time",
                                "Usually shorter",
                                "Depends on requirements"
                            ],
                            [
                                "Design",
                                "Based on existing layouts",
                                "Tailored to your brand"
                            ],
                            [
                                "Functionality",
                                "Platform and plugin dependent",
                                "Built around your requirements"
                            ],
                            [
                                "Performance",
                                "Depends on theme and implementation",
                                "Greater control over optimisation"
                            ],
                            [
                                "Administration",
                                "Standard dashboard",
                                "Tailored management tools"
                            ],
                            [
                                "Scalability",
                                "Platform dependent",
                                "Flexible with appropriate architecture"
                            ],
                            [
                                "Ownership",
                                "Depends on platform terms",
                                "Depends on development agreement"
                            ]
                        ]
                    }
                ]
            },
            {
                "heading": "2. Design and branding",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Templates are designed to suit many different businesses. Although you can customise their appearance, the underlying structure may remain similar to other websites using the same theme."
                    },
                    {
                        "type": "p",
                        "text": "Custom design allows you to create a website around your brand identity, products and target audience."
                    },
                    {
                        "type": "p",
                        "text": "For example, a furniture manufacturer may need detailed material comparisons, interactive product displays and personalised quotation forms. A standard template might require compromises in how these elements are presented."
                    },
                    {
                        "type": "p",
                        "text": "With custom development, the design follows your business requirements rather than the other way around."
                    }
                ]
            },
            {
                "heading": "3. Custom functionality",
                "blocks": [
                    {
                        "type": "p",
                        "text": "As your business grows, standard website features may no longer be enough."
                    },
                    {
                        "type": "p",
                        "text": "Custom development allows you to introduce functionality that addresses specific business needs."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Business need",
                            "Custom solution"
                        ],
                        "rows": [
                            [
                                "Helping customers choose products",
                                "Product recommendation quiz"
                            ],
                            [
                                "Personalising products",
                                "Interactive product configurator"
                            ],
                            [
                                "Simplifying repeat purchases",
                                "Quick reordering and subscriptions"
                            ],
                            [
                                "Managing wholesale customers",
                                "Dedicated trade portal"
                            ],
                            [
                                "Reducing manual work",
                                "Automated business processes"
                            ],
                            [
                                "Understanding sales performance",
                                "Custom analytics dashboard"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "Some of these features are available through existing plugins and applications. However, bespoke development allows them to be designed around your specific rules and integrated into a consistent customer experience."
                    }
                ]
            },
            {
                "heading": "4. Performance and SEO",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Templates may include functionality, scripts and design elements that your business does not need."
                    },
                    {
                        "type": "p",
                        "text": "Custom development provides greater control over website code, image optimisation, loading strategies, page structure and [technical SEO](/blog/what-is-seo-and-why-does-your-business-need-it/)."
                    },
                    {
                        "type": "p",
                        "text": "This can be particularly valuable for e-commerce websites with [large product catalogues](/blog/behind-the-build-structuring-a-large-product-catalogue-for-search/), advanced filters and complex functionality."
                    },
                    {
                        "type": "p",
                        "text": "However, custom development does not automatically guarantee better performance or search rankings. Both depend on the quality of implementation and ongoing optimisation."
                    }
                ]
            },
            {
                "heading": "5. Long-term costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Templates usually require a smaller initial investment, but additional expenses can accumulate over time."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Template-based website",
                            "Custom website"
                        ],
                        "rows": [
                            [
                                "Platform subscriptions",
                                "Hosting"
                            ],
                            [
                                "Premium themes",
                                "Initial design and development"
                            ],
                            [
                                "Paid plugins and applications",
                                "Maintenance and support"
                            ],
                            [
                                "Customisation costs",
                                "Future feature development"
                            ],
                            [
                                "Potential manual workarounds",
                                "Potential automation savings"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "A custom website may cost more initially but can become more cost-effective when a business requires multiple paid applications, specialised functionality or significant automation."
                    },
                    {
                        "type": "p",
                        "text": "Compare the total cost over three years rather than focusing only on the initial development price."
                    }
                ]
            },
            {
                "heading": "6. Which should you choose?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A website template may be suitable if you are launching a new business, have a limited budget and need relatively straightforward functionality."
                    },
                    {
                        "type": "p",
                        "text": "Custom development is worth considering if you:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Want a distinctive website tailored to your brand.",
                            "Need advanced e-commerce functionality.",
                            "Want to automate repetitive business processes.",
                            "Require a personalised administration dashboard.",
                            "Need greater control over performance and integrations.",
                            "Plan to expand your products, services or operations."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For established businesses, a website should be more than an online presence. It should support sales, simplify daily operations and adapt to changing business requirements."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we build custom-coded websites from scratch, combining individual design with functionality tailored to your business."
                    },
                    {
                        "type": "p",
                        "text": "If you are unsure whether your current website meets your needs, we offer a free website review to help you identify potential improvements."
                    }
                ]
            }
        ],
    },
    {
        slug: "7-signs-your-business-needs-a-website-redesign",
        seoTitle: "7 signs your website needs a redesign",
        title: "7 signs your business needs a website redesign",
        excerpt:
            "Seven signs your website needs attention, how to check them and when to refresh, redesign or rebuild.",
        listingExcerpt:
            "Review design, mobile usability, speed, conversions, functionality, management and SEO before deciding whether your website needs a redesign.",
        seoDescription:
            "Explore seven signs your business needs a website redesign, practical checks, a planning checklist and ways to protect SEO during a rebuild.",
        category: "web-design",
        publishedAt: "2026-05-19",
        updatedAt: "2026-12-09",
        readingMinutes: 12,
        cover: {
            tone: "ink",
            src: "/images/blog/website-redesign-seven-signs.webp",
            alt: "Illustration of a cracked old website being transformed into a new one, with a number seven badge",
            width: 1600,
            height: 800,
        },
        "intro": "Your website may have worked well when your business first launched, but businesses change. Products evolve, customer expectations increase and new technologies create opportunities to improve the online experience.",
        "lead": [
            {
                "type": "p",
                "text": "A website that no longer reflects your business or supports your customers can become an obstacle to growth."
            },
            {
                "type": "p",
                "text": "But how do you know whether your website needs a complete redesign or just a few improvements?"
            },
            {
                "type": "p",
                "text": "Here are seven signs to look for, how to identify them and what you can do about them."
            }
        ],
        "takeaways": [
            "An outdated website can affect customer trust, usability and business performance.",
            "Poor mobile usability, slow loading and low conversion rates deserve investigation.",
            "A website should support your current business needs and future growth.",
            "Not every problem requires a complete redesign. Identify the underlying cause before investing.",
            "Protect existing search visibility, customer data and valuable content during a redesign."
        ],
        "sections": [
            {
                "heading": "1. Outdated design and branding",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Your website should reflect the quality and positioning of your business today."
                    },
                    {
                        "type": "p",
                        "text": "If your business has developed significantly since your website was launched, its design may no longer represent what you offer."
                    },
                    {
                        "type": "p",
                        "text": "Common signs include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Outdated or inconsistent branding.",
                            "Low-quality product photographs.",
                            "Crowded layouts and difficult-to-read text.",
                            "Inconsistent colours, fonts and buttons.",
                            "Old information about your products, services or team.",
                            "A website that looks noticeably less professional than those of your competitors."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, a furniture manufacturer may have expanded into premium bespoke interiors, while its website still presents the business as a small local workshop."
                    },
                    {
                        "type": "p",
                        "text": "The problem is not necessarily the age of the website. It is the difference between how the business operates today and how it is presented online."
                    },
                    {
                        "type": "p",
                        "text": "How to check: Compare your website with three relevant competitors. Look at product presentation, photography, navigation, clarity and ease of making an enquiry. Identify where your website falls short rather than simply comparing visual styles."
                    },
                    {
                        "type": "p",
                        "text": "What to do: A visual refresh may be enough if the website structure and functionality still work well. If the entire customer experience no longer reflects your brand, a broader redesign may be appropriate."
                    }
                ]
            },
            {
                "heading": "2. Poor mobile experience",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A website should be as easy to use on a smartphone as it is on a desktop computer."
                    },
                    {
                        "type": "p",
                        "text": "Simply having a responsive layout does not guarantee a good mobile experience."
                    },
                    {
                        "type": "p",
                        "text": "Common mobile usability problems include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Text that is too small to read comfortably.",
                            "Buttons that are difficult to tap.",
                            "Navigation menus that are confusing or unreliable.",
                            "Pop-ups covering important content.",
                            "Images extending beyond the screen.",
                            "Product filters that are difficult to use.",
                            "Forms that are frustrating to complete.",
                            "Complicated checkout or booking processes."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "These issues become particularly important when customers discover your business through social media, online advertising or mobile searches."
                    },
                    {
                        "type": "p",
                        "text": "How to check: Open your website on a real smartphone using mobile data. Complete the same actions your customers would take, from finding a product or service to submitting an enquiry or completing a purchase."
                    },
                    {
                        "type": "p",
                        "text": "If you use Google Analytics, compare mobile and desktop conversion rates. A substantial difference may indicate a mobile usability problem, although traffic sources and customer behaviour should also be considered."
                    },
                    {
                        "type": "p",
                        "text": "What to do: Fix individual mobile issues where possible. If problems appear throughout the website, consider redesigning the mobile experience rather than repeatedly adjusting individual elements."
                    }
                ]
            },
            {
                "heading": "3. Slow website performance",
                "blocks": [
                    {
                        "type": "p",
                        "text": "[Slow loading times](/blog/why-site-speed-is-a-sales-feature-for-product-businesses/) can make browsing frustrating and interrupt the customer journey."
                    },
                    {
                        "type": "p",
                        "text": "Performance problems often develop gradually as businesses add more products, images, applications, tracking scripts and other functionality."
                    },
                    {
                        "type": "p",
                        "text": "Common causes include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Large, unoptimised images.",
                            "Unnecessary JavaScript.",
                            "Excessive third-party applications.",
                            "Heavy animations and video backgrounds.",
                            "Inefficient hosting or server configuration.",
                            "Poorly optimised website architecture."
                        ]
                    },
                    {
                        "type": "h3",
                        "text": "How to measure website speed"
                    },
                    {
                        "type": "p",
                        "text": "Use Google PageSpeed Insights to test your homepage and several important product or service pages."
                    },
                    {
                        "type": "links",
                        "label": "Tool",
                        "items": [
                            {
                                "label": "Google PageSpeed Insights",
                                "href": "https://pagespeed.web.dev/"
                            }
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Pay attention to the following Core Web Vitals:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Metric",
                            "Recommended result"
                        ],
                        "rows": [
                            [
                                "Largest Contentful Paint (LCP)",
                                "2.5 seconds or less"
                            ],
                            [
                                "Interaction to Next Paint (INP)",
                                "200 milliseconds or less"
                            ],
                            [
                                "Cumulative Layout Shift (CLS)",
                                "0.1 or less"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "LCP measures how quickly the main visible content loads. INP measures responsiveness to user interactions. CLS measures unexpected movement of page elements."
                    },
                    {
                        "type": "p",
                        "text": "These thresholds apply at the 75th percentile of real-user experiences when sufficient data is available."
                    },
                    {
                        "type": "p",
                        "text": "A low PageSpeed score alone does not mean your website needs rebuilding. Laboratory results can vary, and individual performance problems may be relatively straightforward to fix."
                    },
                    {
                        "type": "p",
                        "text": "What to do: Start by identifying the cause of poor performance. If the underlying theme, platform or code repeatedly creates performance problems that cannot be resolved efficiently, redevelopment may be worth considering."
                    }
                ]
            },
            {
                "heading": "4. Low enquiries and sales",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Your website should support measurable business objectives, whether that means generating enquiries, selling products or receiving bookings."
                    },
                    {
                        "type": "p",
                        "text": "If your website attracts relevant visitors but very few take action, investigate where the customer journey breaks down."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Problem",
                            "Possible cause"
                        ],
                        "rows": [
                            [
                                "Visitors leave product pages without buying",
                                "Insufficient product information, pricing or delivery details"
                            ],
                            [
                                "Customers abandon their baskets",
                                "Unexpected costs or complicated checkout"
                            ],
                            [
                                "Service pages receive visits but few enquiries",
                                "Unclear offers, limited evidence or weak calls to action"
                            ],
                            [
                                "Visitors start forms but do not finish",
                                "Too many fields or technical problems"
                            ],
                            [
                                "Customers repeatedly ask basic questions",
                                "Important information is missing or difficult to find"
                            ],
                            [
                                "Enquiries are submitted but never received",
                                "Form or email delivery problems"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "h3",
                        "text": "How to identify the problem"
                    },
                    {
                        "type": "p",
                        "text": "Google Analytics 4 can help you understand which pages attract visitors and which actions they complete."
                    },
                    {
                        "type": "p",
                        "text": "Microsoft Clarity can provide heatmaps and session recordings to help identify usability problems, such as repeated clicks, confusing navigation or overlooked buttons. Use appropriate privacy and consent controls when implementing these tools."
                    },
                    {
                        "type": "p",
                        "text": "You should also test your enquiry forms, booking systems and checkout yourself."
                    },
                    {
                        "type": "p",
                        "text": "What to do: Identify whether the problem relates to design, functionality, pricing, content or the quality of incoming traffic. A redesign can address website-related problems, but it cannot automatically solve weak demand or ineffective marketing."
                    }
                ]
            },
            {
                "heading": "5. Limited website functionality",
                "blocks": [
                    {
                        "type": "p",
                        "text": "As your business grows, your website may need to do more than display products and services."
                    },
                    {
                        "type": "p",
                        "text": "You may find yourself relying on manual processes because your existing website cannot support the way your business operates."
                    },
                    {
                        "type": "p",
                        "text": "For example, customers may need to contact your team to check availability, request prices, personalise products or place wholesale orders."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Current limitation",
                            "Potential improvement"
                        ],
                        "rows": [
                            [
                                "Customers struggle to choose products",
                                "Product recommendation quiz"
                            ],
                            [
                                "Prices are calculated manually",
                                "Interactive price calculator"
                            ],
                            [
                                "Products require individual customisation",
                                "Product configurator"
                            ],
                            [
                                "Bookings are managed through messages",
                                "Online booking system"
                            ],
                            [
                                "Repeat orders are processed manually",
                                "Subscriptions and quick reordering"
                            ],
                            [
                                "Wholesale customers order through email",
                                "Dedicated wholesale portal"
                            ],
                            [
                                "Customers frequently ask where to buy",
                                "Interactive stockist map"
                            ],
                            [
                                "Staff answer repetitive questions",
                                "Website or messaging chatbot"
                            ],
                            [
                                "Business data is spread across platforms",
                                "Centralised management dashboard"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "The right functionality can make the website more useful for customers while reducing repetitive administrative work."
                    },
                    {
                        "type": "p",
                        "text": "How to check: Write down the tasks your team performs manually every week. Identify which tasks could be simplified through website functionality or automation."
                    },
                    {
                        "type": "p",
                        "text": "What to do: Determine whether these features can be added to your existing website. If your current platform creates significant restrictions or requires complicated workarounds, a custom rebuild may offer greater flexibility."
                    }
                ]
            },
            {
                "heading": "6. Difficult website management",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Your team should be able to make routine website updates without depending on a developer for every small change."
                    },
                    {
                        "type": "p",
                        "text": "If updating a product price, adding a photograph or changing a homepage banner requires technical assistance, your website may not be supporting your daily operations effectively."
                    },
                    {
                        "type": "p",
                        "text": "Depending on your business, your administration dashboard should allow authorised team members to:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Add and edit products or services.",
                            "Update prices and stock availability.",
                            "Change website content and photographs.",
                            "Manage orders, enquiries and bookings.",
                            "Create discounts and promotional offers.",
                            "Access relevant sales and customer statistics.",
                            "Manage staff permissions."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For an e-commerce business, it may also be useful to manage invoices, delivery information, wholesale customers and order sources from one dashboard."
                    },
                    {
                        "type": "p",
                        "text": "How to check: Ask the person responsible for your website to complete three routine tasks: update a price, replace a banner and add a new product or project."
                    },
                    {
                        "type": "p",
                        "text": "Record how long each task takes and whether technical assistance is required."
                    },
                    {
                        "type": "p",
                        "text": "What to do: Improving the content management system may solve the problem without changing the public-facing website. If the existing administration system cannot support your requirements, redevelopment may be necessary."
                    }
                ]
            },
            {
                "heading": "7. Poor SEO and website structure",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Your website may have grown over time without a clear plan for how its pages should be organised."
                    },
                    {
                        "type": "p",
                        "text": "New products, services and categories may have been added individually, creating confusing navigation and making important pages difficult to find."
                    },
                    {
                        "type": "p",
                        "text": "Common signs include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Important pages are missing from Google Search.",
                            "Several pages use identical SEO titles.",
                            "Different services are combined on one general page.",
                            "Products are difficult to find through navigation.",
                            "Important pages have few internal links.",
                            "Broken links and outdated pages remain accessible.",
                            "Website content no longer reflects what customers search for."
                        ]
                    },
                    {
                        "type": "h3",
                        "text": "How to check your search visibility"
                    },
                    {
                        "type": "p",
                        "text": "Use Google Search Console to review your website’s performance in Google Search."
                    },
                    {
                        "type": "links",
                        "label": "Tool",
                        "items": [
                            {
                                "label": "Google Search Console",
                                "href": "https://search.google.com/search-console/"
                            }
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Look at:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Which pages receive organic traffic.",
                            "Which search terms bring visitors to your website.",
                            "Whether important pages are indexed.",
                            "Whether Google reports technical indexing problems.",
                            "Which pages receive impressions but relatively few clicks."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, a furniture company offering bespoke kitchens, fitted wardrobes and home office furniture may benefit from dedicated pages for each service rather than one general services page."
                    },
                    {
                        "type": "p",
                        "text": "Each page should answer relevant customer questions and provide a clear next step."
                    },
                    {
                        "type": "p",
                        "text": "What to do: Improve individual pages, navigation and [technical SEO](/blog/what-is-seo-and-why-does-your-business-need-it/) first. If the website’s entire structure no longer reflects your business, a redesign may provide an opportunity to reorganise it more effectively."
                    },
                    {
                        "type": "p",
                        "text": "Remember that a redesign does not automatically improve Google rankings. Search visibility depends on many factors, including content quality, competition and technical implementation."
                    }
                ]
            },
            {
                "heading": "8. Redesign vs redevelopment",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Website redesign and website redevelopment are related but different services."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Website redesign",
                            "Website redevelopment"
                        ],
                        "rows": [
                            [
                                "Updates the visual appearance",
                                "Changes the underlying code or platform"
                            ],
                            [
                                "Improves layouts and navigation",
                                "Introduces new technical capabilities"
                            ],
                            [
                                "Refreshes branding and content",
                                "Replaces outdated architecture"
                            ],
                            [
                                "Improves the customer journey",
                                "Enables custom functionality and integrations"
                            ],
                            [
                                "May retain the existing platform",
                                "May require migration to a new system"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "You may need one without the other."
                    },
                    {
                        "type": "p",
                        "text": "A website with outdated branding but reliable functionality may only need a redesign."
                    },
                    {
                        "type": "p",
                        "text": "A website that looks professional but cannot support essential business processes may need redevelopment."
                    },
                    {
                        "type": "p",
                        "text": "Some businesses need both, particularly when their existing website has significant design and technical limitations."
                    }
                ]
            },
            {
                "heading": "9. Update, redesign or rebuild?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Use the following table as a starting point when deciding what level of work your website needs."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Situation",
                            "Recommended approach"
                        ],
                        "rows": [
                            [
                                "One broken form or feature",
                                "Targeted repair"
                            ],
                            [
                                "Outdated photographs and content",
                                "Content refresh"
                            ],
                            [
                                "Inconsistent colours and typography",
                                "Visual refresh"
                            ],
                            [
                                "Poor mobile experience across multiple pages",
                                "Website redesign"
                            ],
                            [
                                "Confusing navigation and page structure",
                                "Structural redesign"
                            ],
                            [
                                "Missing business-specific functionality",
                                "Custom feature development"
                            ],
                            [
                                "Difficult content management",
                                "Administration system improvements"
                            ],
                            [
                                "Significant platform restrictions",
                                "Website redevelopment"
                            ],
                            [
                                "Widespread design and technical problems",
                                "Complete redesign and rebuild"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "Before committing to a full redesign, identify the underlying problems and establish what a successful improvement would look like."
                    }
                ]
            },
            {
                "heading": "10. Website redesign checklist",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Before contacting a web developer, review your existing website and prepare the following information:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Area",
                            "What to review"
                        ],
                        "rows": [
                            [
                                "Business objectives",
                                "What should the website achieve?"
                            ],
                            [
                                "Customer experience",
                                "Where do customers experience difficulties?"
                            ],
                            [
                                "Mobile usability",
                                "Can customers complete important tasks on a phone?"
                            ],
                            [
                                "Performance",
                                "Which pages load slowly?"
                            ],
                            [
                                "SEO",
                                "Which pages generate organic traffic?"
                            ],
                            [
                                "Functionality",
                                "Which features are missing or unreliable?"
                            ],
                            [
                                "Administration",
                                "Which tasks are difficult for your team?"
                            ],
                            [
                                "Integrations",
                                "Which external systems must remain connected?"
                            ],
                            [
                                "Content",
                                "What needs updating, removing or keeping?"
                            ],
                            [
                                "Budget",
                                "What can the business realistically invest?"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "This information will help a developer recommend appropriate solutions and provide a more accurate project estimate."
                    }
                ]
            },
            {
                "heading": "11. Protecting your SEO during a redesign",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If your existing website receives organic traffic, protecting its search visibility should be part of the redesign process."
                    },
                    {
                        "type": "p",
                        "text": "Before launching a redesigned website:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Identify pages that already generate traffic, enquiries or sales.",
                            "Record existing website performance and conversion data.",
                            "Keep valuable content and existing URLs where practical.",
                            "Create permanent 301 redirects for URLs that need to change.",
                            "Update internal links and the XML sitemap.",
                            "Preserve relevant SEO titles and descriptions or improve them where necessary.",
                            "Check indexing settings and canonical URLs.",
                            "Test analytics, enquiry forms, booking systems and checkout functionality.",
                            "Monitor Google Search Console after launch."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For e-commerce websites, also plan the migration of products, customer accounts, order information and other essential business data where applicable."
                    },
                    {
                        "type": "p",
                        "text": "Temporary changes in search visibility can occur following a significant website migration. Careful planning helps reduce unnecessary disruption."
                    },
                ]
            },
            {
                "heading": "12. Measuring redesign success",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A successful redesign should be evaluated against business objectives, not just visual appearance."
                    },
                    {
                        "type": "p",
                        "text": "Record relevant measurements before the project begins and compare them after launch."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Objective",
                            "Measurement"
                        ],
                        "rows": [
                            [
                                "Generate more enquiries",
                                "Qualified enquiries and form completion rate"
                            ],
                            [
                                "Improve online sales",
                                "Purchase conversion rate and revenue"
                            ],
                            [
                                "Improve mobile experience",
                                "Mobile task completion and conversion rates"
                            ],
                            [
                                "Increase search visibility",
                                "Organic clicks and relevant search impressions"
                            ],
                            [
                                "Reduce administrative work",
                                "Time spent completing routine tasks"
                            ],
                            [
                                "Improve website speed",
                                "Core Web Vitals and real-user performance"
                            ],
                            [
                                "Improve customer experience",
                                "Customer feedback and usability testing"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Compare results over similar periods and consider other factors, such as advertising campaigns, seasonal demand and pricing changes."
                    },
                    {
                        "type": "p",
                        "text": "A redesign is most valuable when it addresses identifiable problems and creates measurable improvements for the business."
                    }
                ]
            },
            {
                "heading": "13. Is it time to redesign your website?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If several of these seven signs apply to your website, it may be worth reviewing your current setup."
                    },
                    {
                        "type": "p",
                        "text": "Start with the problems that have the greatest impact on customers and daily business operations. Some can be resolved through targeted improvements, while others may require a more substantial redesign or rebuild."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we design and develop custom websites, online shops and business-specific functionality."
                    },
                    {
                        "type": "p",
                        "text": "We offer a complimentary website review covering design, usability, performance, SEO and potential functionality improvements."
                    },
                    {
                        "type": "p",
                        "text": "We will help you understand what is working, what needs attention and whether a redesign is the right investment for your business."
                    },
                ]
            }
        ],
    },
    {
        slug: "how-much-does-a-website-cost-in-the-uk",
        seoTitle: "Website costs in the UK in 2027",
        title: "How much does a website cost in the UK in 2027?",
        excerpt:
            "Plan your website budget with indicative development prices, additional feature costs and ongoing expenses.",
        listingExcerpt:
            "Explore indicative UK website costs for 2027, from landing pages to custom e-commerce, with running costs, quote comparisons and long-term value examples.",
        seoDescription:
            "How much does a website cost in the UK in 2027? Explore indicative development ranges, optional features, running costs and advice on comparing quotes.",
        category: "tips-insights",
        publishedAt: "2026-05-05",
        updatedAt: "2026-12-13",
        readingMinutes: 9,
        cover: {
            tone: "accent",
            src: "/images/blog/website-cost-uk-pound-sign.webp",
            alt: "Illustration of a large pound sterling sign on an orange podium",
            width: 1600,
            height: 800,
        },
        "intro": "The cost of a professional website in the UK can range from £600 for a simple landing page to £10,000 or more for a complex e-commerce website or custom web application.",
        "lead": [
            {
                "type": "p",
                "text": "The final price depends on the type of website, design requirements, functionality, integrations and ongoing support."
            },
            {
                "type": "p",
                "text": "Understanding what you are paying for can help you choose the right solution, avoid unexpected expenses and make a better long-term investment in your business."
            }
        ],
        "takeaways": [
            "Professional website development can start from £600.",
            "Custom e-commerce websites can start from £2,500.",
            "Website functionality often affects the price more than the number of pages.",
            "Hosting, maintenance and external services should be included in your budget.",
            "Custom development can offer better long-term value for businesses with specific requirements."
        ],
        "sections": [
            {
                "heading": "1. Website development costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "The following prices provide an indicative guide to website development costs."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Website type",
                            "Estimated cost"
                        ],
                        "rows": [
                            [
                                "Landing page",
                                "£600–£1,000"
                            ],
                            [
                                "Small business website",
                                "£900–£2,000"
                            ],
                            [
                                "Multi-page business website",
                                "£1,500–£3,500"
                            ],
                            [
                                "Portfolio website",
                                "£900–£2,000"
                            ],
                            [
                                "Product catalogue website",
                                "£1,700–£3,500"
                            ],
                            [
                                "Small e-commerce website",
                                "£2,500–£3,500"
                            ],
                            [
                                "Medium-sized e-commerce website",
                                "£3,500–£5,000"
                            ],
                            [
                                "Advanced e-commerce website",
                                "£5,000–£8,000"
                            ],
                            [
                                "Complex custom website or web application",
                                "£5,000–£10,000+"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "These are indicative budgeting ranges, not verified UK market averages or fixed quotes."
                    },
                    {
                        "type": "p",
                        "text": "A simple website with ten pages may cost less than a three-page website that includes advanced booking functionality, automated calculations and external integrations."
                    }
                ]
            },
            {
                "heading": "2. What affects the price?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Several factors determine the final cost of website development."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Factor",
                            "What affects the cost"
                        ],
                        "rows": [
                            [
                                "Design",
                                "Custom layouts, branding and interactive elements"
                            ],
                            [
                                "Number of pages",
                                "Number of unique layouts and content requirements"
                            ],
                            [
                                "Functionality",
                                "Booking systems, payments, calculators and customer accounts"
                            ],
                            [
                                "Product catalogue",
                                "Product variations, categories, search and filtering"
                            ],
                            [
                                "Administration dashboard",
                                "Content management, orders, reporting and staff permissions"
                            ],
                            [
                                "Integrations",
                                "Accounting, CRM, payment and delivery systems"
                            ],
                            [
                                "Automation",
                                "Automated emails, invoices, promotions and workflows"
                            ],
                            [
                                "SEO",
                                "Technical optimisation, metadata and website structure"
                            ],
                            [
                                "Migration",
                                "Transferring existing content, products and customer data"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "The more specialised your business requirements are, the more development and testing may be needed."
                    }
                ]
            },
            {
                "heading": "3. What is included?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A professional custom website development project can include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Individual website design.",
                            "Custom-coded development.",
                            "Responsive layouts for mobile, tablet and desktop.",
                            "Content management system.",
                            "Contact forms and enquiry functionality.",
                            "Technical SEO setup.",
                            "Website performance optimisation.",
                            "Analytics integration.",
                            "Security configuration.",
                            "Website testing.",
                            "Domain and hosting configuration.",
                            "Website launch.",
                            "Administration dashboard training."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For e-commerce websites, the project may also include product management, shopping basket functionality, checkout, payment integration, delivery options and order management."
                    },
                    {
                        "type": "p",
                        "text": "The exact scope should be agreed before development begins."
                    }
                ]
            },
            {
                "heading": "4. Additional functionality",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Custom website development allows businesses to introduce features that support their specific requirements."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Additional feature",
                            "Estimated development cost"
                        ],
                        "rows": [
                            [
                                "Product recommendation quiz",
                                "£150–£400"
                            ],
                            [
                                "Interactive stockist map",
                                "£150–£350"
                            ],
                            [
                                "Online quotation calculator",
                                "£150–£500"
                            ],
                            [
                                "Build-your-own product bundle",
                                "£200–£600"
                            ],
                            [
                                "Advanced promotional rules",
                                "£150–£500"
                            ],
                            [
                                "Subscription functionality",
                                "£250–£700"
                            ],
                            [
                                "Booking system integration",
                                "£100–£400"
                            ],
                            [
                                "Product configurator",
                                "£400–£1,200+"
                            ],
                            [
                                "Custom analytics dashboard",
                                "£200–£700"
                            ],
                            [
                                "Customer accounts",
                                "£1,500"
                            ],
                            [
                                "Wholesale customer portal",
                                "£1,500+"
                            ],
                            [
                                "External system integration",
                                "£200–£800+"
                            ],
                            [
                                "AI-powered customer support chatbot",
                                "£150–£500+"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "Additional functionality is often more cost-effective when included in the initial development rather than added to an existing website later."
                    },
                    {
                        "type": "p",
                        "text": "Prices depend on complexity and do not include third-party subscription or usage fees."
                    }
                ]
            },
            {
                "heading": "5. Running costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Every website has ongoing expenses, regardless of how it was developed."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Expense",
                            "Indicative cost"
                        ],
                        "rows": [
                            [
                                "Domain name",
                                "£10–£30/year"
                            ],
                            [
                                "Website hosting",
                                "£10–£50+/month"
                            ],
                            [
                                "SSL certificate",
                                "Often included with hosting"
                            ],
                            [
                                "Maintenance and technical support",
                                "£35–£150+/month"
                            ],
                            [
                                "Business email services",
                                "£0–£20+/month"
                            ],
                            [
                                "Third-party software",
                                "Depends on requirements"
                            ],
                            [
                                "Payment processing",
                                "Depends on payment provider"
                            ],
                            [
                                "Ongoing SEO and marketing",
                                "Depends on scope"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "A fully custom-coded website does not necessarily require a subscription to a website-building or e-commerce platform. However, hosting, maintenance and external services still need to be considered."
                    }
                ]
            },
            {
                "heading": "6. Long-term costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "When comparing website prices, consider not only the initial development cost but also the ongoing expenses."
                    },
                    {
                        "type": "p",
                        "text": "A template-based website may cost less initially but require monthly platform subscriptions and additional paid applications. A custom-coded website may require a higher initial investment but have lower recurring costs."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Expense",
                            "Template-based website",
                            "Custom-coded website"
                        ],
                        "rows": [
                            [
                                "Initial development",
                                "£1,500",
                                "£3,000"
                            ],
                            [
                                "Hosting or platform subscription",
                                "£360/year",
                                "£180/year"
                            ],
                            [
                                "Additional applications and services",
                                "£600/year",
                                "£120/year"
                            ],
                            [
                                "Maintenance and support",
                                "£300/year",
                                "£360/year"
                            ],
                            [
                                "First-year total",
                                "£2,760",
                                "£3,660"
                            ],
                            [
                                "Second-year cost",
                                "£1,260",
                                "£660"
                            ],
                            [
                                "Third-year cost",
                                "£1,260",
                                "£660"
                            ],
                            [
                                "Total cost over 3 years",
                                "£5,280",
                                "£4,980"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "In this example, the custom-coded website costs £1,500 more to develop but becomes £300 cheaper over three years."
                    },
                    {
                        "type": "p",
                        "text": "It can also offer additional long-term value through custom functionality, business automation and reduced reliance on paid applications."
                    },
                    {
                        "type": "p",
                        "text": "These figures are illustrative. Actual costs depend on functionality, hosting, maintenance and third-party services. Payment processing fees, taxes and future development are not included."
                    }
                ]
            },
            {
                "heading": "7. Template vs custom websites",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Website builders and custom-coded websites offer different advantages."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Feature",
                            "Template-based website",
                            "Custom-coded website"
                        ],
                        "rows": [
                            [
                                "Initial cost",
                                "Generally lower",
                                "Generally higher"
                            ],
                            [
                                "Development time",
                                "Usually shorter",
                                "Depends on requirements"
                            ],
                            [
                                "Design flexibility",
                                "Limited by the platform and theme",
                                "Designed around your brand"
                            ],
                            [
                                "Custom functionality",
                                "Depends on available tools and integrations",
                                "Developed around your requirements"
                            ],
                            [
                                "Administration dashboard",
                                "Standard platform interface",
                                "Can be individually designed"
                            ],
                            [
                                "Business automation",
                                "Often uses existing applications",
                                "Can be tailored to business processes"
                            ],
                            [
                                "Scalability",
                                "Depends on platform capabilities",
                                "Can be planned around business growth"
                            ],
                            [
                                "Running costs",
                                "Platform subscriptions and additional services",
                                "Hosting, maintenance and external services"
                            ],
                            [
                                "Source code ownership",
                                "Subject to platform restrictions",
                                "Depends on the development agreement"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "A [template-based website](/blog/custom-web-design-vs-website-templates-which-is-better-for-your-business/) can be a suitable starting point for businesses with straightforward requirements."
                    },
                    {
                        "type": "p",
                        "text": "Custom development becomes particularly valuable when a business needs specialised functionality, advanced integrations, greater flexibility or more efficient internal management tools."
                    }
                ]
            },
            {
                "heading": "8. Website development stages",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Understanding the development process helps you understand what your investment covers."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Stage",
                            "What happens"
                        ],
                        "rows": [
                            [
                                "Discovery",
                                "Understanding your business, customers and requirements"
                            ],
                            [
                                "Planning",
                                "Defining website structure, functionality and project scope"
                            ],
                            [
                                "Design",
                                "Creating individual website layouts and user journeys"
                            ],
                            [
                                "Development",
                                "Building the website, database and administration tools"
                            ],
                            [
                                "Integration",
                                "Connecting payments, analytics and external systems"
                            ],
                            [
                                "Testing",
                                "Checking functionality, responsiveness and performance"
                            ],
                            [
                                "Launch",
                                "Publishing the website and completing technical configuration"
                            ],
                            [
                                "Handover",
                                "Providing access, instructions and management guidance"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "A professional development process should include sufficient time for testing and feedback before the website goes live."
                    }
                ]
            },
            {
                "heading": "9. Website redesign costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "[Redesigning an existing website](/blog/7-signs-your-business-needs-a-website-redesign/) can sometimes require as much work as building a new one."
                    },
                    {
                        "type": "p",
                        "text": "The cost depends on whether you need visual improvements, additional functionality or complete redevelopment."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Type of improvement",
                            "Indicative cost"
                        ],
                        "rows": [
                            [
                                "Individual page redesign",
                                "£150–£400"
                            ],
                            [
                                "Landing page redesign",
                                "£400–£800"
                            ],
                            [
                                "Small business website redesign",
                                "£800–£2,000"
                            ],
                            [
                                "E-commerce website redesign",
                                "£2,000–£5,000+"
                            ],
                            [
                                "Complete custom redevelopment",
                                "£2,500–£10,000+"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "When redesigning an existing website, it is important to consider existing content, product data, customer accounts, SEO rankings and external integrations."
                    },
                    {
                        "type": "p",
                        "text": "A well-planned migration should include redirects from old URLs, updated metadata, content transfer and post-launch testing."
                    }
                ]
            },
            {
                "heading": "10. Return on investment",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A website should be viewed as a business investment rather than simply a design expense."
                    },
                    {
                        "type": "p",
                        "text": "For example, imagine a business invests £3,000 in a custom website that automates several repetitive administrative tasks."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Measurement",
                            "Example"
                        ],
                        "rows": [
                            [
                                "Website development cost",
                                "£3,000"
                            ],
                            [
                                "Working time saved per week",
                                "3 hours"
                            ],
                            [
                                "Staff cost per hour",
                                "£20"
                            ],
                            [
                                "Annual working time saved",
                                "156 hours"
                            ],
                            [
                                "Annual value of time saved",
                                "£3,120"
                            ],
                            [
                                "Three-year value of time saved",
                                "£9,360"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "In this example, the annual value of the time saved exceeds the initial website development cost."
                    },
                    {
                        "type": "p",
                        "text": "A website can also support business growth through:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Increased online sales.",
                            "More qualified customer enquiries.",
                            "Improved customer experience.",
                            "Reduced manual administrative work.",
                            "Lower reliance on additional software.",
                            "Improved product and order management.",
                            "Better access to business statistics."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "These figures are illustrative, not guaranteed financial returns. The actual value depends on how effectively the website addresses your business requirements."
                    }
                ]
            },
            {
                "heading": "11. How to reduce costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "You can reduce your initial website development costs without compromising essential functionality."
                    },
                    {
                        "type": "p",
                        "text": "Consider:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Launching with the most important features.",
                            "Adding advanced functionality in later development stages.",
                            "Preparing product information, text and photography in advance.",
                            "Reusing layouts for similar pages.",
                            "Connecting existing payment, booking or accounting systems.",
                            "Defining your requirements before development begins.",
                            "Avoiding functionality that does not solve a real business problem."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "However, avoid cutting costs on security, mobile responsiveness, technical SEO, performance and essential testing."
                    },
                    {
                        "type": "p",
                        "text": "These areas can be more expensive to fix after launch."
                    }
                ]
            },
            {
                "heading": "12. Comparing development quotes",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Before choosing a web developer, make sure you understand exactly what each quote includes."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Question",
                            "Why it matters"
                        ],
                        "rows": [
                            [
                                "Is the design custom or template-based?",
                                "Determines design flexibility"
                            ],
                            [
                                "What functionality is included?",
                                "Helps avoid unexpected development costs"
                            ],
                            [
                                "Is an administration dashboard included?",
                                "Allows independent website management"
                            ],
                            [
                                "Is technical SEO included?",
                                "Supports search engine accessibility"
                            ],
                            [
                                "Is mobile optimisation included?",
                                "Ensures usability across devices"
                            ],
                            [
                                "Are integrations included?",
                                "Clarifies connections with existing systems"
                            ],
                            [
                                "Who owns the website and source code?",
                                "Determines future development flexibility"
                            ],
                            [
                                "What are the ongoing costs?",
                                "Helps calculate long-term expenses"
                            ],
                            [
                                "Is post-launch support included?",
                                "Clarifies how technical issues will be handled"
                            ],
                            [
                                "How are additional changes priced?",
                                "Helps manage future development costs"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "A professional website quote should clearly explain the project scope, deliverables, timeline, payment terms and any additional expenses."
                    }
                ]
            },
            {
                "heading": "13. Common pricing mistakes",
                "blocks": [
                    {
                        "type": "p",
                        "text": "When planning your website budget, avoid these common mistakes:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Choosing a developer based only on the lowest price.",
                            "Comparing quotes with different functionality.",
                            "Ignoring monthly subscriptions and maintenance costs.",
                            "Paying for unnecessary features.",
                            "Overlooking website ownership.",
                            "Failing to plan for future growth.",
                            "Ignoring administration and business management requirements.",
                            "Paying for guaranteed Google rankings.",
                            "Starting development without a clearly defined scope."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "The cheapest website is not necessarily the most cost-effective solution, particularly if it needs significant redevelopment as your business grows."
                    }
                ]
            },
            {
                "heading": "14. Get a personalised website estimate",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Every business has different requirements, which is why website development costs vary."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we design and build custom-coded websites from scratch, with no templates and functionality tailored to your business."
                    },
                    {
                        "type": "p",
                        "text": "We develop professional business websites, e-commerce websites, product catalogues, wholesale portals, custom administration dashboards and specialised functionality."
                    },
                    {
                        "type": "p",
                        "text": "Use our free Price Estimator to explore different website options, select the features you need and get an initial idea of your development costs."
                    },
                    {
                        "type": "p",
                        "text": "If you already have a website and are considering improvements or a complete redesign, request a free website review. We will help you identify opportunities to improve your website’s functionality, performance, SEO and customer experience."
                    }
                ]
            }
        ],
    },
    {
        slug: "template-or-custom-when-a-uk-wholesaler-outgrows-shopify-themes",
        seoTitle: "When UK wholesalers outgrow Shopify themes",
        title:
            "Template or custom: when a UK wholesaler outgrows Shopify themes",
        excerpt:
            "Explore when wholesale pricing, ordering and account management need a custom e-commerce solution.",
        listingExcerpt:
            "Compare wholesale requirements, trade portals, management tools and automation, and recognise when your business has outgrown its Shopify setup.",
        seoDescription:
            "Learn when a UK wholesaler outgrows Shopify themes and how custom B2B functionality, trade portals and automation can support wholesale operations.",
        category: "ecommerce",
        publishedAt: "2026-04-09",
        updatedAt: "2026-12-09",
        readingMinutes: 5,
        cover: {
            tone: "accent",
            src: "/images/blog/wholesaler-online-order-card-laptop.webp",
            alt: "Hands holding a payment card while placing an order in an online shop on a laptop",
            width: 1600,
            height: 800,
        },
        "intro": "Running a wholesale business online involves more than displaying products and accepting payments. Trade customers may require individual pricing, minimum order quantities, bulk discounts, flexible payment terms and access to previous orders.",
        "lead": [
            {
                "type": "p",
                "text": "Shopify provides tools for B2B commerce, but as wholesale operations become more complex, businesses may need additional applications, integrations or custom development."
            },
            {
                "type": "p",
                "text": "A bespoke e-commerce website can bring these requirements together into a system designed specifically for wholesale operations."
            }
        ],
        "takeaways": [
            "Wholesale businesses often require more specialised functionality than standard online retailers.",
            "Custom development allows pricing, ordering and account management to follow individual business rules.",
            "Automation can reduce repetitive administrative work and ordering errors.",
            "A dedicated trade portal can simplify purchasing for returning wholesale customers."
        ],
        "sections": [
            {
                "heading": "1. Wholesale requirements",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Unlike retail customers, wholesale buyers often place larger, more frequent orders and expect purchasing conditions based on their business relationship."
                    },
                    {
                        "type": "p",
                        "text": "A wholesale website may need to support:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Individual customer pricing.",
                            "Minimum order quantities.",
                            "Bulk discounts.",
                            "Products sold in cases or packs.",
                            "Trade account applications and approvals.",
                            "Payment terms and credit limits.",
                            "VAT-exclusive and VAT-inclusive pricing where appropriate.",
                            "Downloadable invoices.",
                            "Quick reordering.",
                            "Restricted product catalogues."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "[Shopify](/blog/shopify-vs-custom-e-commerce-websites-which-is-right-for-your-business/) supports various B2B features, although availability and flexibility depend on the subscription plan, applications and technical setup."
                    },
                    {
                        "type": "p",
                        "text": "When several requirements need to work together, a custom solution may provide greater control."
                    }
                ]
            },
            {
                "heading": "2. Custom B2B functionality",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A bespoke wholesale website can be developed around the purchasing habits of trade customers."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Business requirement",
                            "Custom solution"
                        ],
                        "rows": [
                            [
                                "Different prices for different customers",
                                "Individual price lists"
                            ],
                            [
                                "Discounts based on order quantity",
                                "Automatic volume pricing"
                            ],
                            [
                                "Products sold in specific quantities",
                                "Custom pack and minimum order rules"
                            ],
                            [
                                "Restricted wholesale products",
                                "Customer-specific catalogues"
                            ],
                            [
                                "Frequent repeat orders",
                                "Quick reorder functionality"
                            ],
                            [
                                "Trade account applications",
                                "Automated approval workflows"
                            ],
                            [
                                "Orders requiring internal approval",
                                "Multi-user purchasing accounts"
                            ],
                            [
                                "Large product catalogues",
                                "Advanced search and filtering"
                            ],
                            [
                                "Special delivery requirements",
                                "Custom delivery calculations"
                            ],
                            [
                                "Customer-specific payment arrangements",
                                "Configurable payment terms"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "The advantage of custom development is that these features can share the same business rules and data rather than operating as separate tools."
                    }
                ]
            },
            {
                "heading": "3. Dedicated trade portals",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A dedicated wholesale portal gives approved business customers access to a personalised purchasing experience."
                    },
                    {
                        "type": "p",
                        "text": "After signing in, customers could:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "View their agreed prices and discounts.",
                            "Browse products available to their account.",
                            "Check current stock availability.",
                            "Place bulk orders.",
                            "Repeat previous purchases.",
                            "Download invoices.",
                            "Track deliveries.",
                            "Manage company account details.",
                            "Request personalised quotations."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For example, a lighting wholesaler could allow electricians, interior designers and retail partners to access different pricing structures and product ranges."
                    },
                    {
                        "type": "p",
                        "text": "This creates a more convenient purchasing experience while reducing the need for telephone and email orders."
                    }
                ]
            },
            {
                "heading": "4. Business management",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A custom administration dashboard can help wholesalers manage their operations from one place."
                    },
                    {
                        "type": "p",
                        "text": "Depending on the business requirements, it could include:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Management area",
                            "Functionality"
                        ],
                        "rows": [
                            [
                                "Customers",
                                "Trade accounts, approvals and pricing"
                            ],
                            [
                                "Products",
                                "Stock, specifications and pack sizes"
                            ],
                            [
                                "Orders",
                                "Processing, fulfilment and order status"
                            ],
                            [
                                "Finance",
                                "Invoices, payment status and agreed terms"
                            ],
                            [
                                "Reporting",
                                "Revenue, popular products and customer activity"
                            ],
                            [
                                "Staff",
                                "Individual access levels and permissions"
                            ],
                            [
                                "Integrations",
                                "Accounting, warehouse and delivery systems"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Instead of switching between spreadsheets, emails and multiple applications, staff can access relevant information through a centralised system."
                    }
                ]
            },
            {
                "heading": "5. Automation and cost savings",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Manual processes can become expensive as wholesale order volumes increase."
                    },
                    {
                        "type": "p",
                        "text": "Consider a business processing 40 wholesale orders per week. If staff spend 15 minutes manually checking prices, transferring information or preparing documents for each order, this represents a significant amount of working time."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Measurement",
                            "Result"
                        ],
                        "rows": [
                            [
                                "Weekly orders",
                                "40"
                            ],
                            [
                                "Manual work per order",
                                "15 minutes"
                            ],
                            [
                                "Weekly administrative work",
                                "10 hours"
                            ],
                            [
                                "Annual administrative work",
                                "520 hours"
                            ],
                            [
                                "Staff cost per hour",
                                "£20"
                            ],
                            [
                                "Annual cost of this work",
                                "£10,400"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "If automation reduces this workload by 70%, the potential value of the time saved would be £7,280 per year."
                    },
                    {
                        "type": "p",
                        "text": "This is an illustrative example rather than a guaranteed saving. Actual results depend on order volumes, existing automation and the processes being improved."
                    },
                    {
                        "type": "p",
                        "text": "For established wholesalers, reducing repetitive work can be just as valuable as increasing online sales."
                    }
                ]
            },
            {
                "heading": "6. Signs you have outgrown Shopify",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Custom development may be worth considering if:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Your business relies on several paid applications to manage wholesale orders.",
                            "Your pricing rules are difficult to implement or maintain.",
                            "Staff regularly transfer order information between systems.",
                            "Customers frequently place orders through email instead of the website.",
                            "Your administration dashboard does not provide the information your team needs.",
                            "Existing integrations cannot support your business processes.",
                            "Introducing new functionality requires increasingly complicated workarounds."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Before replacing your website, identify which limitations come from the theme, platform, applications or existing integrations."
                    },
                    {
                        "type": "p",
                        "text": "Sometimes a targeted improvement is enough. However, when several essential processes require workarounds, a custom system may provide a more sustainable solution."
                    }
                ]
            },
            {
                "heading": "7. Planning the transition",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Moving to a custom wholesale website requires careful planning."
                    },
                    {
                        "type": "p",
                        "text": "The development process should consider:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Existing customer accounts and price lists.",
                            "Product catalogues and stock information.",
                            "Order history and invoices.",
                            "Payment and delivery arrangements.",
                            "Accounting and warehouse integrations.",
                            "Existing search visibility and URL redirects.",
                            "Staff training and ongoing technical support."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Test the new system with a small group of existing trade customers before making it available to everyone."
                    },
                    {
                        "type": "p",
                        "text": "The goal is to improve the purchasing experience without interrupting daily business operations."
                    }
                ]
            },
            {
                "heading": "8. Build a website around your wholesale business",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A wholesale website should do more than accept orders. It should help customers purchase efficiently, reduce administrative work and support the business as it grows."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we develop custom-coded e-commerce websites, dedicated trade portals, bespoke administration dashboards and automated business processes."
                    },
                    {
                        "type": "p",
                        "text": "If your existing website no longer supports the way your wholesale business operates, we offer a free website review to help identify potential improvements."
                    }
                ]
            }
        ],
    },
    {
        slug: "5-signs-your-product-catalogue-has-outgrown-its-template",
        // Hidden from the blog, the sitemap and the build until `hidden` is removed.
        hidden: true,
        title: "5 signs your product catalogue has outgrown its template",
        excerpt:
            "Five checks to run with real products before ordering a rebuild.",
        listingExcerpt:
            "Five checks to run with real products, and the smallest fix to try for each before ordering a rebuild.",
        seoDescription:
            "5 signs your product catalogue has outgrown its template: test SKU search, filters, variants, updates and enquiries before a rebuild.",
        category: "ecommerce",
        publishedAt: "2026-03-17",
        updatedAt: "2026-12-07",
        readingMinutes: 2,
        cover: { tone: "ink" },
        intro: "A catalogue with 500 products can be easier to use than one with 50. The difference is whether people can find the right item and whether staff can maintain the data behind it. Run these five checks with real products before ordering a rebuild.",
        takeaways: [
            "Product count matters less than whether buyers can find items and staff can maintain the data.",
            "If most problems come from inconsistent data, fix the data first.",
            "Test a new structure on one category before changing the whole catalogue.",
        ],
        sections: [
            {
                heading: "1. Five checks",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Sign",
                            "Test it with real products",
                            "Smallest fix to try",
                        ],
                        rows: [
                            [
                                "Buyers search for a SKU and get nothing",
                                "Search five known codes, including one with a hyphen.",
                                "Index SKU fields and check how search handles punctuation.",
                            ],
                            [
                                "Filters miss relevant items",
                                "Compare one attribute, such as “warm white”, across five products.",
                                "Standardise field values.",
                            ],
                            [
                                "Variants are hard to understand",
                                "Ask someone to choose a valid colour and size on a phone.",
                                "Name options clearly and show what is unavailable.",
                            ],
                            [
                                "Updates take several passes",
                                "Change one specification used on a listing, product page and download.",
                                "Keep that data in one place.",
                            ],
                            [
                                "Staff keep correcting enquiries",
                                "Check whether requests include SKU and variant.",
                                "Prefill the item on the form and show it in the email.",
                            ],
                        ],
                    },
                ],
            },
            {
                heading: "2. Keep a one-week log",
                blocks: [
                    {
                        type: "p",
                        text: "Note failed searches, catalogue edits and enquiries that needed correcting, with the time each took. A week of real cases shows which problem happens often and which only feels annoying.",
                    },
                ],
            },
            {
                heading: "3. Decide what to change",
                blocks: [
                    {
                        type: "p",
                        text: "If most issues trace to inconsistent data, clean the data first: a new design would only display the same errors. If the site still cannot represent valid combinations, or staff cannot edit product information once, test a new structure on one category before touching the whole catalogue.",
                    },
                    {
                        type: "p",
                        text: "Compare the result with your log. Expand only if searches, edits and enquiries actually improve.",
                    },
                ],
            },
        ],
    },
    {
        slug: "how-much-does-a-custom-e-commerce-website-cost-in-the-uk",
        seoTitle: "Custom e-commerce website costs in the UK",
        title: "How much does a custom e-commerce website cost in the UK?",
        excerpt:
            "Explore indicative custom e-commerce development costs, additional features and ongoing expenses for UK businesses.",
        listingExcerpt:
            "Plan a custom online shop with indicative development ranges, feature costs, running expenses, a real project example and advice on comparing quotes.",
        seoDescription:
            "How much does a custom e-commerce website cost in the UK? Explore indicative development prices, feature costs, running expenses and budgeting advice.",
        category: "ecommerce",
        publishedAt: "2026-02-26",
        updatedAt: "2026-12-13",
        readingMinutes: 7,
        cover: {
            tone: "paper",
            src: "/images/blog/custom-ecommerce-website-cost-uk.webp",
            alt: "Illustration of an online store window with a shopping cart and bag",
            width: 1600,
            height: 800,
        },
        "intro": "A custom e-commerce website in the UK can cost between £2,500 and £10,000 or more, depending on the design, functionality and complexity of the project.",
        "lead": [
            {
                "type": "p",
                "text": "Unlike template-based online shops, custom websites are designed and developed from scratch around your business requirements. This allows you to create a personalised shopping experience, automate business processes and introduce functionality that supports your growth."
            },
            {
                "type": "p",
                "text": "In this guide, we explain what affects the cost of custom e-commerce development, what you can expect to receive and how to plan your budget."
            }
        ],
        "takeaways": [
            "Custom e-commerce websites can start from £2,500.",
            "The price depends on functionality, design and business requirements.",
            "Additional features can be introduced during development or added later.",
            "Custom development can reduce reliance on paid plugins and applications.",
            "Hosting, maintenance and third-party services should be considered separately."
        ],
        "sections": [
            {
                "heading": "1. Website development costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "The following price ranges provide an indicative guide to custom e-commerce development."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Website type",
                            "Estimated cost"
                        ],
                        "rows": [
                            [
                                "Small online shop",
                                "£2,500–£3,500"
                            ],
                            [
                                "Medium-sized online shop",
                                "£3,500–£5,000"
                            ],
                            [
                                "Advanced e‑commerce website",
                                "£5,000–£8,000"
                            ],
                            [
                                "Complex e‑commerce or B2B platform",
                                "£8,000–£10,000+"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "A smaller online shop may only require a [product catalogue](/blog/behind-the-build-structuring-a-large-product-catalogue-for-search/), checkout and administration dashboard, while a more advanced website may include personalised shopping features, complex promotions, automation and external integrations."
                    },
                    {
                        "type": "p",
                        "text": "These are indicative development costs rather than fixed quotes or UK market averages."
                    }
                ]
            },
            {
                "heading": "2. What is included?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Depending on the project requirements, a custom e-commerce website can include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Individual website design tailored to your brand.",
                            "Custom-coded website development.",
                            "Responsive layouts for mobile, tablet and desktop.",
                            "Product catalogue and category pages.",
                            "Product search, sorting and filtering.",
                            "Shopping basket and checkout.",
                            "Secure payment integration.",
                            "Delivery and collection options.",
                            "Administration dashboard.",
                            "Product and order management.",
                            "Editable website content.",
                            "Technical SEO setup.",
                            "Performance optimisation.",
                            "Testing and website launch."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "A custom administration dashboard allows your team to manage products, update prices, process orders and edit website content without needing technical knowledge."
                    },
                    {
                        "type": "p",
                        "text": "The exact functionality is agreed before development begins."
                    }
                ]
            },
            {
                "heading": "3. What affects the price?",
                "blocks": [
                    {
                        "type": "p",
                        "text": "The cost of an e-commerce website depends on more than the number of pages or products."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Cost factor",
                            "What affects the price"
                        ],
                        "rows": [
                            [
                                "Website design",
                                "Number of unique layouts and interactive elements"
                            ],
                            [
                                "Product catalogue",
                                "Product variations, attributes and filtering"
                            ],
                            [
                                "Promotions",
                                "Complexity of discounts, bundles and special offers"
                            ],
                            [
                                "Checkout",
                                "Payment methods, delivery rules and purchasing requirements"
                            ],
                            [
                                "Administration",
                                "Management tools, statistics and reporting"
                            ],
                            [
                                "Integrations",
                                "Accounting, CRM, delivery and warehouse systems"
                            ],
                            [
                                "Automation",
                                "Complexity of automated business processes"
                            ],
                            [
                                "Migration",
                                "Transferring products, customers, orders and existing content"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "For example, an online shop selling 200 straightforward products may cost less to develop than a shop selling 20 products with advanced personalisation options."
                    },
                    {
                        "type": "p",
                        "text": "The complexity of the functionality is often more important than the size of the catalogue."
                    }
                ]
            },
            {
                "heading": "4. Additional functionality",
                "blocks": [
                    {
                        "type": "p",
                        "text": "One of the main advantages of custom e-commerce development is the ability to build features specifically for your business."
                    },
                    {
                        "type": "p",
                        "text": "These features can improve the customer experience, support sales and simplify daily operations."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Additional feature",
                            "Indicative development cost"
                        ],
                        "rows": [
                            [
                                "Product recommendation quiz",
                                "£150–£400"
                            ],
                            [
                                "Interactive stockist map",
                                "£150–£350"
                            ],
                            [
                                "Build-your-own product bundle",
                                "£200–£600"
                            ],
                            [
                                "Advanced promotional rules",
                                "£150–£500"
                            ],
                            [
                                "Subscription functionality",
                                "£250–£700"
                            ],
                            [
                                "Product configurator",
                                "£400–£1,200+"
                            ],
                            [
                                "Custom analytics dashboard",
                                "£200–£700"
                            ],
                            [
                                "Customer accounts",
                                "£1,500"
                            ],
                            [
                                "Wholesale customer portal",
                                "£1,500+"
                            ],
                            [
                                "External system integration",
                                "£200–£800+"
                            ],
                            [
                                "AI-powered customer support chatbot",
                                "£150–£500+"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "These prices are indicative and depend on the complexity of each feature. Additional functionality is often more cost-effective when included in the initial website development rather than added later."
                    },
                    {
                        "type": "p",
                        "text": "Third-party subscription and usage fees are not included."
                    }
                ]
            },
            {
                "heading": "5. Real project example",
                "blocks": [
                    {
                        "type": "p",
                        "text": "One of our recent e-commerce projects at Dashly Studio is SoWhite, an oral-care brand."
                    },
                    {
                        "type": "p",
                        "text": "The website was developed from scratch and includes functionality tailored to the business, such as:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "A personalised product recommendation quiz.",
                            "Automatic promotional offers.",
                            "Advanced product filtering.",
                            "A custom administration dashboard.",
                            "Order and delivery management.",
                            "Invoice management.",
                            "Sales statistics.",
                            "Order source tracking.",
                            "Editable website sections."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "The administration dashboard allows the team to manage products, update website content, monitor sales and process orders from one place."
                    },
                    {
                        "type": "p",
                        "text": "Rather than relying on multiple separate applications, these features were developed to work together within the website."
                    },
                    {
                        "type": "p",
                        "text": "This is an example of how custom development can support both online sales and internal business operations."
                    }
                ]
            },
            {
                "heading": "6. Running costs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "After launching an e-commerce website, businesses should budget for hosting, maintenance and any external services they use."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Expense",
                            "Indicative cost"
                        ],
                        "rows": [
                            [
                                "Domain name",
                                "£10–£30/year"
                            ],
                            [
                                "Website hosting",
                                "£10–£50+/month"
                            ],
                            [
                                "SSL certificate",
                                "Often included with hosting"
                            ],
                            [
                                "Maintenance and technical support",
                                "£35–£150+/month"
                            ],
                            [
                                "Email services",
                                "£0–£20+/month"
                            ],
                            [
                                "Payment processing",
                                "Depends on payment provider"
                            ],
                            [
                                "Additional external services",
                                "Depends on requirements"
                            ]
                        ],
                        "columnLayout": "balanced"
                    },
                    {
                        "type": "p",
                        "text": "Running costs vary depending on website traffic, infrastructure, functionality and support requirements."
                    },
                    {
                        "type": "p",
                        "text": "Unlike many [template-based platforms](/blog/custom-web-design-vs-website-templates-which-is-better-for-your-business/), a fully custom-coded website does not require a subscription to an e-commerce platform. However, hosting, maintenance, payment processing and any third-party services still need to be considered."
                    }
                ]
            },
            {
                "heading": "7. Long-term value",
                "blocks": [
                    {
                        "type": "p",
                        "text": "When investing in an e-commerce website, it is important to consider what the website can deliver beyond online sales."
                    },
                    {
                        "type": "p",
                        "text": "Custom development can help businesses reduce repetitive administrative work, automate processes and reduce reliance on paid applications."
                    },
                    {
                        "type": "p",
                        "text": "Consider a business that invests £3,000 in a custom online shop with functionality that saves its team three hours of administrative work each week."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Measurement",
                            "Example"
                        ],
                        "rows": [
                            [
                                "Initial website investment",
                                "£3,000"
                            ],
                            [
                                "Working time saved per week",
                                "3 hours"
                            ],
                            [
                                "Staff cost per hour",
                                "£20"
                            ],
                            [
                                "Annual working time saved",
                                "156 hours"
                            ],
                            [
                                "Annual value of time saved",
                                "£3,120"
                            ],
                            [
                                "Three-year value of time saved",
                                "£9,360"
                            ]
                        ],
                        "columnLayout": "label-wide"
                    },
                    {
                        "type": "p",
                        "text": "In this example, the value of the time saved over three years is more than three times the initial development investment."
                    },
                    {
                        "type": "p",
                        "text": "These figures are illustrative and do not represent guaranteed financial savings. The actual benefits depend on the business, order volumes and processes being automated."
                    },
                    {
                        "type": "p",
                        "text": "A well-planned e-commerce website should help your business operate more efficiently, not simply provide a place to sell products."
                    }
                ]
            },
            {
                "heading": "8. Comparing quotes",
                "blocks": [
                    {
                        "type": "p",
                        "text": "When comparing e-commerce development quotes, make sure you understand exactly what is included."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Question",
                            "Why it matters"
                        ],
                        "rows": [
                            [
                                "Is the website custom-coded?",
                                "Determines the level of design and development flexibility"
                            ],
                            [
                                "Is an administration dashboard included?",
                                "Allows your team to manage the website independently"
                            ],
                            [
                                "Are integrations included?",
                                "Helps prevent unexpected development costs"
                            ],
                            [
                                "Is technical SEO included?",
                                "Provides a foundation for search visibility"
                            ],
                            [
                                "Is mobile optimisation included?",
                                "Supports customers shopping on different devices"
                            ],
                            [
                                "Who owns the source code?",
                                "Affects future development and supplier flexibility"
                            ],
                            [
                                "What are the ongoing costs?",
                                "Helps you understand the long-term investment"
                            ],
                            [
                                "Is post-launch support available?",
                                "Ensures technical issues can be addressed"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "A professional development quote should clearly explain what is included, what is optional and what may require additional investment."
                    }
                ]
            },
            {
                "heading": "9. Building in phases",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Not every feature needs to be developed immediately."
                    },
                    {
                        "type": "p",
                        "text": "Building your website in phases allows you to manage your initial budget while gradually introducing new functionality."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Phase",
                            "Main functionality"
                        ],
                        "rows": [
                            [
                                "Phase 1",
                                "Website design, product catalogue, checkout and administration dashboard"
                            ],
                            [
                                "Phase 2",
                                "Product quizzes, personalised recommendations and advanced promotions"
                            ],
                            [
                                "Phase 3",
                                "Automation, reporting and external integrations"
                            ],
                            [
                                "Phase 4",
                                "Wholesale portals, loyalty programmes and further expansion"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "A custom website can be designed with future functionality in mind, allowing new features to be introduced as your business grows."
                    }
                ]
            },
            {
                "heading": "10. Get a personalised estimate",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Every e-commerce business has different requirements. The right website investment depends on your products, customers, business processes and long-term goals."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we design and build custom-coded e-commerce websites from scratch, with no templates and functionality tailored to your business."
                    },
                    {
                        "type": "p",
                        "text": "Whether you need a straightforward online shop, an advanced e-commerce website or a dedicated wholesale platform, we can help you identify the right functionality and plan your development budget."
                    },
                    {
                        "type": "p",
                        "text": "Use our free Price Estimator to get an initial idea of how much your website could cost."
                    },
                    {
                        "type": "p",
                        "text": "Already have an online shop? Request a free website review to discover how your existing website could be improved."
                    }
                ]
            }
        ],
    },
    {
        slug: "why-site-speed-is-a-sales-feature-for-product-businesses",
        seoTitle: "Why website speed matters for product sales",
        title: "Why site speed is a sales feature for product businesses",
        excerpt:
            "How website speed affects product browsing, mobile shopping and purchases, and where to start improving performance.",
        listingExcerpt:
            "Explore how speed affects product pages, filters and checkout, how to measure Core Web Vitals and how to track business results.",
        seoDescription:
            "Learn why website speed matters for product businesses, how to measure performance and which improvements can make shopping easier.",
        category: "web-development",
        publishedAt: "2026-02-04",
        updatedAt: "2026-12-09",
        readingMinutes: 5,
        cover: {
            tone: "accent",
            src: "/images/blog/site-speed-analytics-laptop.webp",
            alt: "Laptop screen showing a website analytics dashboard with live visitors and pageviews",
            width: 1600,
            height: 800,
        },
        "intro": "Website speed is not just a technical concern. It directly affects how customers browse products, compare options and complete purchases.",
        "lead": [
            {
                "type": "p",
                "text": "A customer should not have to wait several seconds every time they open a product, apply a filter or add something to their basket. Even a beautifully designed online shop can create a frustrating shopping experience if these actions are slow."
            },
            {
                "type": "p",
                "text": "For product businesses, website performance should be considered part of the sales strategy, not simply a development task."
            }
        ],
        "takeaways": [
            "Slow websites can discourage customers from completing purchases.",
            "Product pages, filters and checkout are just as important as homepage speed.",
            "Mobile performance deserves particular attention.",
            "Custom development provides greater control over performance optimisation.",
            "Measure customer behaviour alongside technical performance."
        ],
        "sections": [
            {
                "heading": "1. Speed and sales",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Imagine a customer browsing an online furniture shop. They want to compare several products, check available finishes and explore delivery options."
                    },
                    {
                        "type": "p",
                        "text": "If every product page takes several seconds to load, comparing ten products becomes unnecessarily time-consuming."
                    },
                    {
                        "type": "p",
                        "text": "The same applies to other shopping experiences:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Customer action",
                            "Potential problem"
                        ],
                        "rows": [
                            [
                                "Browsing products",
                                "Slow-loading images interrupt browsing"
                            ],
                            [
                                "Applying filters",
                                "Delayed results make product discovery frustrating"
                            ],
                            [
                                "Selecting product options",
                                "Unresponsive controls create uncertainty"
                            ],
                            [
                                "Adding to basket",
                                "Delayed feedback may lead to repeated clicks"
                            ],
                            [
                                "Completing checkout",
                                "Slow responses can discourage customers from finishing"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "A faster website removes unnecessary friction and makes it easier for customers to complete their purchases."
                    }
                ]
            },
            {
                "heading": "2. Mobile performance",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Customers often discover products through Instagram, Facebook, Google Search and online advertisements while using their phones."
                    },
                    {
                        "type": "p",
                        "text": "Mobile visitors may have slower internet connections and less powerful devices than desktop users."
                    },
                    {
                        "type": "p",
                        "text": "A website that performs well on a laptop may still provide a poor mobile experience."
                    },
                    {
                        "type": "p",
                        "text": "This is particularly important when investing in paid advertising. You are paying to attract potential customers, so the landing page should load quickly and allow them to explore your products without unnecessary delays."
                    },
                    {
                        "type": "p",
                        "text": "Test your website on a real smartphone using mobile data, not just a desktop browser connected to Wi-Fi."
                    }
                ]
            },
            {
                "heading": "3. Measuring website speed",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Google PageSpeed Insights is a free tool that helps identify website performance problems."
                    },
                    {
                        "type": "p",
                        "text": "Enter your website address and review the mobile and desktop results."
                    },
                    {
                        "type": "p",
                        "text": "Three important performance measurements are known as Core Web Vitals."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Metric",
                            "Recommended result",
                            "What it measures"
                        ],
                        "rows": [
                            [
                                "LCP",
                                "≤ 2.5 seconds",
                                "How quickly the main visible content loads"
                            ],
                            [
                                "INP",
                                "≤ 200 milliseconds",
                                "How quickly the website responds to interactions"
                            ],
                            [
                                "CLS",
                                "≤ 0.1",
                                "How much content unexpectedly moves"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "These thresholds are assessed at the 75th percentile of real-user experiences when sufficient data is available."
                    },
                    {
                        "type": "p",
                        "text": "Do not test only your homepage. Check your category pages, popular product pages and other important landing pages."
                    },
                    {
                        "type": "p",
                        "text": "PageSpeed Insights provides simulated performance tests and, where available, real-user data. Real-user data covers a rolling 28-day period, so improvements may not appear immediately."
                    }
                ]
            },
            {
                "heading": "4. Common performance problems",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Online shops often become slower as their [product catalogues](/blog/behind-the-build-structuring-a-large-product-catalogue-for-search/), integrations and functionality expand."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Problem",
                            "Potential solution"
                        ],
                        "rows": [
                            [
                                "Large product images",
                                "Compress images and use WebP or AVIF formats"
                            ],
                            [
                                "Too many plugins and applications",
                                "Remove unnecessary integrations"
                            ],
                            [
                                "Heavy JavaScript",
                                "Reduce unnecessary code and improve loading strategies"
                            ],
                            [
                                "Slow product filtering",
                                "Optimise database queries and filtering logic"
                            ],
                            [
                                "Slow server responses",
                                "Review hosting, caching and backend performance"
                            ],
                            [
                                "Excessive tracking scripts",
                                "Review which scripts are necessary and when they load"
                            ],
                            [
                                "Large videos and animations",
                                "Optimise media and avoid unnecessary visual effects"
                            ],
                            [
                                "Unexpected layout movement",
                                "Reserve space for images and dynamic content"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "The most effective solution depends on the underlying cause. Compressing images will not resolve a slow database query, and upgrading hosting will not necessarily fix inefficient JavaScript."
                    }
                ]
            },
            {
                "heading": "5. Custom development",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Custom-coded websites give developers greater control over what loads, when it loads and how information is processed."
                    },
                    {
                        "type": "p",
                        "text": "Instead of relying on multiple plugins to deliver individual features, developers can build functionality around the specific requirements of the business."
                    },
                    {
                        "type": "p",
                        "text": "This can include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Efficient product filtering and search.",
                            "Optimised product catalogues.",
                            "Faster basket interactions.",
                            "Personalised product recommendations.",
                            "Selective loading of third-party scripts.",
                            "Advanced caching strategies.",
                            "Optimised database queries."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "This flexibility is particularly valuable for established product businesses with large catalogues or complex shopping functionality."
                    },
                    {
                        "type": "p",
                        "text": "However, custom development does not automatically guarantee a fast website. Performance must be considered throughout development and monitored after launch."
                    }
                ]
            },
            {
                "heading": "6. Measuring business impact",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A higher PageSpeed score is useful, but it should not be the only measure of success."
                    },
                    {
                        "type": "p",
                        "text": "Use Google Analytics and customer behaviour tools to monitor relevant business outcomes."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Measurement",
                            "What it helps you understand"
                        ],
                        "rows": [
                            [
                                "Purchase conversion rate",
                                "Whether visitors complete purchases"
                            ],
                            [
                                "Add-to-basket rate",
                                "Whether product visitors take the next step"
                            ],
                            [
                                "Checkout completion rate",
                                "Whether customers finish their orders"
                            ],
                            [
                                "Mobile conversion rate",
                                "How effectively the website serves mobile shoppers"
                            ],
                            [
                                "Core Web Vitals",
                                "How real visitors experience website performance"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Record these measurements before making significant performance improvements and compare them afterwards."
                    },
                    {
                        "type": "p",
                        "text": "Consider changes in advertising, seasonal demand, pricing and traffic quality when evaluating the results."
                    }
                ]
            },
            {
                "heading": "7. Where to start",
                "blocks": [
                    {
                        "type": "p",
                        "text": "If you are concerned about your website’s performance, start with five simple checks:"
                    },
                    {
                        "type": "list",
                        "ordered": true,
                        "items": [
                            "Test your homepage and three popular product pages using PageSpeed Insights.",
                            "Browse your catalogue on a phone using mobile data.",
                            "Apply several product filters and check how quickly results appear.",
                            "Add products to your basket and test the checkout process.",
                            "Review mobile customer behaviour and conversion data."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Prioritise problems that affect important purchasing decisions rather than chasing a perfect performance score."
                    },
                    {
                        "type": "p",
                        "text": "A fast website should make shopping easier, support your marketing investment and provide a reliable experience as your business grows."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we build custom-coded e-commerce and catalogue websites with performance, usability and scalability in mind."
                    },
                    {
                        "type": "p",
                        "text": "If you are unsure what is slowing down your website, we offer a free website review to help identify performance problems and potential improvements."
                    }
                ]
            }
        ],
    },
    {
        slug: "case-study-a-custom-e-commerce-site-for-a-uk-lighting-retailer",
        // Hidden from the blog, the sitemap and the build until `hidden` is removed.
        hidden: true,
        title:
            "Case study: a custom e-commerce site for a UK lighting retailer",
        excerpt:
            "How a product catalogue helps buyers identify the right fitting and send a useful enquiry.",
        listingExcerpt:
            "How a product catalogue helps buyers identify the right fitting and gives the retailer enough information to handle the enquiry.",
        seoDescription:
            "A case study outline for a UK lighting retailer: how buyers find the right fitting and what the retailer receives.",
        category: "web-design",
        publishedAt: "2026-01-14",
        updatedAt: "2026-12-07",
        readingMinutes: 1,
        cover: { tone: "ink" },
        intro: "A product catalogue has two jobs: help customers identify the right fitting and give the retailer enough information to handle the enquiry. A photo gallery can do the first only partly; a generic contact form often leaves the second to an email back-and-forth.",
        takeaways: [
            "A catalogue should help customers identify the right fitting.",
            "It should also give the retailer enough information to handle the enquiry.",
            "Following one fitting shows this better than a tour of the whole site.",
        ],
        // Internal editorial note (not page copy): keep hidden until permission
        // to use the client name, the launch status, the implemented purchase or
        // enquiry flow and the evidence listed in the table are all confirmed.
        lead: [
            {
                type: "p",
                text: "For this project, the most useful walkthrough would follow one fitting rather than give a tour of the whole site. Start with the question a buyer asks, show how they find the right product and finish on what information the retailer receives. The table below sets out what to demonstrate once the build and launch details are signed off.",
            },
            {
                type: "table",
                head: [
                    "Part of the walkthrough",
                    "Evidence to add before publication",
                ],
                rows: [
                    [
                        "What the buyer needed",
                        "A client-approved example of a product question or enquiry that the old setup didn’t handle well.",
                    ],
                    [
                        "How the site handles it",
                        "A screenshot of an actual product, its relevant specification and the next step.",
                    ],
                    [
                        "What the team receives",
                        "A redacted example showing which details carry over, only if implemented and tested.",
                    ],
                    [
                        "What changed",
                        "A verified deliverable, an approved client quote or a measured before-and-after result. Don’t use estimated sales uplift.",
                    ],
                ],
            },
        ],
        sections: [],
    },
    {
        slug: "behind-the-build-structuring-a-large-product-catalogue-for-search",
        seoTitle: "Structuring large product catalogues for SEO",
        title:
            "Behind the build: structuring a large product catalogue for search",
        excerpt:
            "Structure products, categories and attributes to make a large catalogue easier to search, manage and grow.",
        listingExcerpt:
            "Plan catalogue categories, product data, filtering, indexing and administration tools to support search visibility and customer experience.",
        seoDescription:
            "Learn how to structure a large product catalogue for SEO, with consistent data, useful categories, filtering, indexing and efficient management tools.",
        category: "seo",
        publishedAt: "2025-12-10",
        updatedAt: "2026-12-09",
        readingMinutes: 7,
        cover: {
            tone: "accent",
            src: "/images/blog/product-catalogue-structure-illustration.webp",
            alt: "Illustration of connected website tools, a product data chart and a gear representing catalogue structure",
            width: 1600,
            height: 800,
        },
        "intro": "Building an e-commerce website with hundreds or thousands of products requires more than an attractive design. The way products, categories and attributes are organised directly affects how customers find products, how employees manage the catalogue and how search engines discover individual pages.",
        "lead": [
            {
                "type": "p",
                "text": "Without a well-planned structure, a growing product catalogue can become difficult to navigate, manage and optimise for search engines."
            },
            {
                "type": "p",
                "text": "In this guide, we explain how to structure a large e-commerce catalogue to support SEO, customer experience and long-term business growth."
            }
        ],
        "takeaways": [
            "A well-structured product catalogue supports SEO and customer experience.",
            "Consistent product data makes filtering, searching and management easier.",
            "Not every filter combination should become an indexed page.",
            "Custom administration tools can simplify large catalogue management.",
            "Catalogue architecture should be planned before development begins."
        ],
        "sections": [
            {
                "heading": "1. Catalogue structure",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A product catalogue should reflect how customers search for and purchase products."
                    },
                    {
                        "type": "p",
                        "text": "For example, a lighting retailer might organise its catalogue into the following categories:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Indoor lighting",
                            "Outdoor lighting",
                            "Commercial lighting"
                        ],
                        "children": {
                            "0": [
                                "Wall lights",
                                "Ceiling lights",
                                "Pendant lights",
                                "Table lamps"
                            ],
                            "1": [
                                "Outdoor wall lights",
                                "Garden lighting",
                                "Security lighting"
                            ],
                            "2": [
                                "Office lighting",
                                "Retail lighting",
                                "Industrial lighting"
                            ]
                        }
                    },
                    {
                        "type": "p",
                        "text": "Additional product characteristics, such as colour, material, dimensions and wattage, can be managed through product attributes and filters."
                    },
                    {
                        "type": "p",
                        "text": "This creates a logical structure without introducing unnecessary categories."
                    }
                ]
            },
            {
                "heading": "2. Product data",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Consistent product data is essential when managing a large catalogue."
                    },
                    {
                        "type": "p",
                        "text": "Without standardised product fields, filters may return incorrect results, product information may become inconsistent and employees may spend unnecessary time correcting data."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Product field",
                            "Inconsistent data",
                            "Structured data"
                        ],
                        "rows": [
                            [
                                "Colour",
                                "Black, BLACK, Matt black",
                                "Standardised colour options"
                            ],
                            [
                                "Width",
                                "20cm, 200 mm, 0.2m",
                                "200 mm"
                            ],
                            [
                                "Colour temperature",
                                "Warm, warm white, 3000K",
                                "3000K"
                            ],
                            [
                                "Material",
                                "Brass, BRS, brass effect",
                                "Separate predefined material options"
                            ],
                            [
                                "Product code",
                                "Included in the description",
                                "Dedicated SKU field"
                            ],
                            [
                                "Availability",
                                "Available, Yes, In stock",
                                "Standardised stock status"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "A structured product database allows the same information to be used across product pages, filters, search results, downloadable specifications and administration tools."
                    },
                    {
                        "type": "p",
                        "text": "When a product detail changes, it can be updated in one place rather than across multiple pages."
                    }
                ]
            },
            {
                "heading": "3. Categories and filters",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Categories and filters serve different purposes."
                    },
                    {
                        "type": "p",
                        "text": "Categories organise the main product ranges, while filters help customers narrow their selection."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Element",
                            "Example",
                            "Purpose"
                        ],
                        "rows": [
                            [
                                "Main category",
                                "Wall lights",
                                "Organise the product range"
                            ],
                            [
                                "Subcategory",
                                "Outdoor wall lights",
                                "Group related products"
                            ],
                            [
                                "Product attribute",
                                "Brass finish",
                                "Describe product characteristics"
                            ],
                            [
                                "Filter",
                                "Brass, under £100",
                                "Help customers narrow their search"
                            ],
                            [
                                "SEO landing page",
                                "Brass wall lights",
                                "Target a specific relevant search"
                            ]
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Creating a separate category for every colour, size and material can make a website unnecessarily complicated."
                    },
                    {
                        "type": "p",
                        "text": "Instead, businesses should create dedicated category pages where there is a clear customer need and use filters for more specific combinations."
                    }
                ]
            },
            {
                "heading": "4. SEO-friendly URLs",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A clear URL structure helps customers and search engines understand the organisation of your website."
                    },
                    {
                        "type": "p",
                        "text": "For example:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "/lighting",
                            "/lighting/wall-lights",
                            "/lighting/pendant-lights",
                            "/lighting/brass-wall-lights",
                            "/products/brass-wall-light-001"
                        ]
                    },
                    {
                        "type": "p",
                        "text": "URLs should be descriptive, consistent and stable."
                    },
                    {
                        "type": "p",
                        "text": "Avoid generating unnecessary indexable URLs for every possible filter combination, sorting option or price range."
                    },
                    {
                        "type": "p",
                        "text": "For example, a filter combination involving colour, price, size and sorting may be useful for customers but does not necessarily need its own page in Google."
                    }
                ]
            },
            {
                "heading": "5. Filtered pages and indexing",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Large e-commerce websites can generate thousands of URLs through product filters alone."
                    },
                    {
                        "type": "p",
                        "text": "Consider a catalogue with five filter groups, each containing five options. Even if customers select only one option from each group, this creates 3,125 possible combinations."
                    },
                    {
                        "type": "p",
                        "text": "Not all of these combinations provide enough unique value to deserve a separate [indexed page](/blog/why-is-my-website-not-showing-up-on-google/)."
                    },
                    {
                        "type": "p",
                        "text": "A dedicated SEO landing page may be useful when:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Customers actively search for that product combination.",
                            "The business offers a meaningful range of relevant products.",
                            "The page can provide useful, original information.",
                            "The product range is expected to remain available."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "Technical tools can help manage unnecessary URLs."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Tool",
                            "Purpose"
                        ],
                        "rows": [
                            [
                                "Canonical tags",
                                "Indicate the preferred version of similar pages"
                            ],
                            [
                                "Noindex directives",
                                "Prevent accessible pages from being indexed"
                            ],
                            [
                                "Robots.txt",
                                "Control crawler access"
                            ],
                            [
                                "XML sitemap",
                                "Help search engines discover important pages"
                            ],
                            [
                                "Internal links",
                                "Support product discovery and website navigation"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "These tools perform different functions and should be configured according to the catalogue structure."
                    }
                ]
            },
            {
                "heading": "6. Product page SEO",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Every important product page should provide enough information for customers to make an informed purchasing decision."
                    },
                    {
                        "type": "p",
                        "text": "A well-structured product page can include:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Unique product title and description.",
                            "Product specifications.",
                            "High-quality product images.",
                            "Price and availability.",
                            "Product variations.",
                            "Delivery and returns information.",
                            "Related products.",
                            "Downloadable technical documents.",
                            "Product structured data.",
                            "Editable SEO title and meta description."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "For businesses selling technical products, detailed specifications and downloadable documents can be particularly valuable."
                    },
                    {
                        "type": "p",
                        "text": "Product information should be accessible directly on the page rather than requiring customers to contact the business for basic details."
                    }
                ]
            },
            {
                "heading": "7. Product search",
                "blocks": [
                    {
                        "type": "p",
                        "text": "As a product catalogue grows, effective website search becomes increasingly important."
                    },
                    {
                        "type": "p",
                        "text": "Customers should be able to find products using different types of information, including:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Product names.",
                            "Product codes and SKUs.",
                            "Brand names.",
                            "Materials.",
                            "Technical specifications.",
                            "Product categories.",
                            "Alternative product names."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "More advanced search functionality can also include autocomplete suggestions, spelling tolerance and relevant product recommendations."
                    },
                    {
                        "type": "p",
                        "text": "Tracking searches that return no results can help businesses identify missing products, inconsistent terminology and opportunities to improve catalogue navigation."
                    }
                ]
            },
            {
                "heading": "8. Catalogue management",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A large catalogue needs an administration system that makes everyday management efficient."
                    },
                    {
                        "type": "p",
                        "text": "Custom administration functionality can include:"
                    },
                    {
                        "type": "table",
                        "head": [
                            "Feature",
                            "Business benefit"
                        ],
                        "rows": [
                            [
                                "Bulk product editing",
                                "Update multiple products simultaneously"
                            ],
                            [
                                "CSV or Excel import",
                                "Add large numbers of products efficiently"
                            ],
                            [
                                "Standardised product attributes",
                                "Maintain consistent product information"
                            ],
                            [
                                "Bulk price updates",
                                "Reduce repetitive administrative work"
                            ],
                            [
                                "Inventory management",
                                "Monitor stock availability"
                            ],
                            [
                                "Category management",
                                "Organise and expand product ranges"
                            ],
                            [
                                "SEO management",
                                "Edit metadata without changing code"
                            ],
                            [
                                "Product statistics",
                                "Identify popular products and customer interests"
                            ],
                            [
                                "Automated document generation",
                                "Reduce manual preparation of product information"
                            ],
                            [
                                "User permissions",
                                "Control what different employees can access"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "For businesses managing hundreds or thousands of products, these tools can be just as important as the customer-facing website."
                    },
                    {
                        "type": "p",
                        "text": "A custom administration dashboard can be developed around existing business processes rather than requiring employees to adapt to a fixed system."
                    }
                ]
            },
            {
                "heading": "9. Out-of-stock products",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Product availability changes regularly, and each situation requires a suitable approach."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Product status",
                            "Recommended action"
                        ],
                        "rows": [
                            [
                                "Temporarily out of stock",
                                "Keep the page available and display the stock status"
                            ],
                            [
                                "Expected to return",
                                "Offer a back-in-stock notification where appropriate"
                            ],
                            [
                                "Permanently discontinued",
                                "Consider keeping useful product information or removing the page"
                            ],
                            [
                                "Replaced by a similar product",
                                "Redirect to the replacement if it is genuinely relevant"
                            ],
                            [
                                "Removed without a replacement",
                                "Return an appropriate 404 or 410 status"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Automatically deleting every unavailable product can remove useful content and existing search visibility."
                    },
                    {
                        "type": "p",
                        "text": "Product availability should be managed through a clear catalogue strategy rather than individual decisions made without [considering SEO](/blog/what-is-seo-and-why-does-your-business-need-it/)."
                    }
                ]
            },
            {
                "heading": "10. Performance and scalability",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Large product catalogues can create additional performance challenges."
                    },
                    {
                        "type": "p",
                        "text": "As the number of products increases, businesses need to consider:"
                    },
                    {
                        "type": "list",
                        "items": [
                            "Database performance.",
                            "Efficient product filtering.",
                            "Search functionality.",
                            "Image optimisation.",
                            "Product pagination.",
                            "Server-side rendering where appropriate.",
                            "Caching.",
                            "Mobile performance.",
                            "Hosting infrastructure."
                        ]
                    },
                    {
                        "type": "p",
                        "text": "A catalogue containing 100 products may have very different technical requirements from one containing 10,000 products."
                    },
                    {
                        "type": "p",
                        "text": "Custom development allows the website architecture, database and administration tools to be designed around expected catalogue growth."
                    }
                ]
            },
            {
                "heading": "11. Planning before development",
                "blocks": [
                    {
                        "type": "p",
                        "text": "Before building or redesigning a large e-commerce catalogue, define the following requirements."
                    },
                    {
                        "type": "table",
                        "head": [
                            "Planning area",
                            "Questions to answer"
                        ],
                        "rows": [
                            [
                                "Products",
                                "How many products and variations will the website contain?"
                            ],
                            [
                                "Categories",
                                "How do customers naturally browse the product range?"
                            ],
                            [
                                "Attributes",
                                "Which product characteristics should be searchable and filterable?"
                            ],
                            [
                                "SEO",
                                "Which categories and product combinations should appear on Google?"
                            ],
                            [
                                "Administration",
                                "How will employees add and update products?"
                            ],
                            [
                                "Integrations",
                                "Does the catalogue need to connect with external systems?"
                            ],
                            [
                                "Growth",
                                "How is the product range expected to expand?"
                            ]
                        ],
                        "columnLayout": "description"
                    },
                    {
                        "type": "p",
                        "text": "Start by testing the proposed structure with a small selection of products representing different categories and specifications."
                    },
                    {
                        "type": "p",
                        "text": "Once the structure works correctly, it can be applied across the wider catalogue."
                    },
                    {
                        "type": "p",
                        "text": "This helps prevent expensive restructuring as the business grows."
                    }
                ]
            },
            {
                "heading": "12. Build a catalogue that grows with your business",
                "blocks": [
                    {
                        "type": "p",
                        "text": "A successful e-commerce catalogue should be easy for customers to navigate, efficient for employees to manage and accessible to search engines."
                    },
                    {
                        "type": "p",
                        "text": "At Dashly Studio, we build custom-coded e-commerce and catalogue websites from scratch, with structured product databases, advanced filtering, custom administration dashboards and technical SEO foundations."
                    },
                    {
                        "type": "p",
                        "text": "Whether you manage hundreds of products or are planning to expand your existing catalogue, we can develop a website around your specific business requirements."
                    },
                    {
                        "type": "p",
                        "text": "Already have a product catalogue? Request a free website review to identify potential improvements in catalogue structure, SEO, performance and usability."
                    }
                ]
            }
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

/** Editorially related guides; keep comparison, diagnosis and pricing journeys connected. */
const RELATED_JOURNAL_ARTICLES = {
    "what-makes-a-good-business-website": [
        "how-to-choose-the-right-website-for-your-business",
        "7-signs-your-business-needs-a-website-redesign",
        "what-is-seo-and-why-does-your-business-need-it"
    ],
    "wix-vs-custom-websites-which-is-better-for-your-business": [
        "custom-web-design-vs-website-templates-which-is-better-for-your-business",
        "shopify-vs-custom-e-commerce-websites-which-is-right-for-your-business",
        "how-to-choose-the-right-website-for-your-business"
    ],
    "how-to-choose-the-right-website-for-your-business": [
        "what-makes-a-good-business-website",
        "how-much-does-a-website-cost-in-the-uk",
        "custom-web-design-vs-website-templates-which-is-better-for-your-business"
    ],
    "what-is-seo-and-why-does-your-business-need-it": [
        "how-to-get-your-business-website-to-rank-higher-on-google",
        "why-is-my-website-not-showing-up-on-google",
        "behind-the-build-structuring-a-large-product-catalogue-for-search"
    ],
    "how-to-get-your-business-website-to-rank-higher-on-google": [
        "what-is-seo-and-why-does-your-business-need-it",
        "why-is-my-website-not-showing-up-on-google",
        "behind-the-build-structuring-a-large-product-catalogue-for-search"
    ],
    "why-is-my-website-not-showing-up-on-google": [
        "what-is-seo-and-why-does-your-business-need-it",
        "how-to-get-your-business-website-to-rank-higher-on-google",
        "7-signs-your-business-needs-a-website-redesign"
    ],
    "shopify-vs-custom-e-commerce-websites-which-is-right-for-your-business": [
        "template-or-custom-when-a-uk-wholesaler-outgrows-shopify-themes",
        "how-much-does-a-custom-e-commerce-website-cost-in-the-uk",
        "wix-vs-custom-websites-which-is-better-for-your-business"
    ],
    "why-your-business-needs-a-professional-website-not-just-a-template": [
        "custom-web-design-vs-website-templates-which-is-better-for-your-business",
        "7-signs-your-business-needs-a-website-redesign",
        "how-to-choose-the-right-website-for-your-business"
    ],
    "custom-web-design-vs-website-templates-which-is-better-for-your-business": [
        "why-your-business-needs-a-professional-website-not-just-a-template",
        "wix-vs-custom-websites-which-is-better-for-your-business",
        "shopify-vs-custom-e-commerce-websites-which-is-right-for-your-business"
    ],
    "7-signs-your-business-needs-a-website-redesign": [
        "what-makes-a-good-business-website",
        "why-is-my-website-not-showing-up-on-google",
        "why-site-speed-is-a-sales-feature-for-product-businesses"
    ],
    "how-much-does-a-website-cost-in-the-uk": [
        "how-much-does-a-custom-e-commerce-website-cost-in-the-uk",
        "how-to-choose-the-right-website-for-your-business",
        "custom-web-design-vs-website-templates-which-is-better-for-your-business"
    ],
    "template-or-custom-when-a-uk-wholesaler-outgrows-shopify-themes": [
        "shopify-vs-custom-e-commerce-websites-which-is-right-for-your-business",
        "behind-the-build-structuring-a-large-product-catalogue-for-search",
        "how-much-does-a-custom-e-commerce-website-cost-in-the-uk"
    ],
    "how-much-does-a-custom-e-commerce-website-cost-in-the-uk": [
        "shopify-vs-custom-e-commerce-websites-which-is-right-for-your-business",
        "how-much-does-a-website-cost-in-the-uk",
        "template-or-custom-when-a-uk-wholesaler-outgrows-shopify-themes"
    ],
    "why-site-speed-is-a-sales-feature-for-product-businesses": [
        "what-makes-a-good-business-website",
        "how-to-get-your-business-website-to-rank-higher-on-google",
        "how-much-does-a-custom-e-commerce-website-cost-in-the-uk"
    ],
    "behind-the-build-structuring-a-large-product-catalogue-for-search": [
        "what-is-seo-and-why-does-your-business-need-it",
        "how-to-get-your-business-website-to-rank-higher-on-google",
        "template-or-custom-when-a-uk-wholesaler-outgrows-shopify-themes"
    ]
};

/** Renamed articles, old slug to new. The build leaves a redirect at each old address. */
export const ARTICLE_REDIRECTS = {
    "how-much-does-a-website-cost-in-the-uk-in-2027": "how-much-does-a-website-cost-in-the-uk",
};

/** Newest articles, as listed on the homepage and in its prerendered copy. */
export function getLatestArticles(count = 5) {
    return [...JOURNAL_ARTICLES]
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
        .slice(0, count);
}

/** Same-category articles first, then the newest of the rest. */
export function getRelatedArticles(article, count = 3) {
    const curated = (RELATED_JOURNAL_ARTICLES[article.slug] ?? [])
        .map((slug) => getArticleBySlug(slug))
        .filter(Boolean);
    const others = JOURNAL_ARTICLES.filter(
        (item) => item.slug !== article.slug && !curated.some((guide) => guide.slug === item.slug),
    ).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    const sameCategory = others.filter(
        (item) => item.category === article.category,
    );
    const rest = others.filter((item) => item.category !== article.category);

    return [...curated, ...sameCategory, ...rest].slice(0, count);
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
