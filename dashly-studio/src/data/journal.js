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
        title: "What makes a good business website? A practical guide for business owners",
        excerpt:
            "What a good business website does, how to spot common problems and which fixes to make first.",
        listingExcerpt:
            "A practical guide for business owners: what a good website does, how to find what is going wrong and a 30-minute audit you can run yourself.",
        seoDescription:
            "What makes a good business website? Clear messaging, trust, mobile usability, speed, SEO and the right features, plus a 30-minute audit and a way to prioritise fixes.",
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
                        "text": "Slow websites can make browsing frustrating, particularly when customers are using mobile data. Large images, unnecessary scripts, third-party integrations and inefficient code can all contribute to performance problems."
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
                        "text": "Even a well-designed website has limited value if potential customers cannot discover it. Search engine optimisation, or SEO, helps search engines understand your website and connect relevant pages with people searching for your products or services. Start with these basic checks."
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
                    {
                        "type": "links",
                        "label": "Related guide",
                        "items": [
                            {
                                "label": "7 signs your business needs a website redesign",
                                "href": "/blog/7-signs-your-business-needs-a-website-redesign/"
                            }
                        ]
                    }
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
        title: "Wix vs custom websites: which is better for your business?",
        excerpt:
            "Compare editing, integrations and portability, then test three real tasks before choosing.",
        listingExcerpt:
            "What your team needs the website to do every week should decide it. Compare editing, integrations and portability, then test three real tasks.",
        seoDescription:
            "Wix vs custom websites: compare everyday editing, integrations and portability, test three real tasks and compare quotes over the same period.",
        category: "web-development",
        publishedAt: "2026-11-04",
        updatedAt: "2026-12-07",
        readingMinutes: 4,
        cover: {
            tone: "accent",
            src: "/images/blog/wix-vs-custom-website-builder-vs-code.webp",
            alt: "Illustration comparing a Wix drag-and-drop website with a custom-coded website, separated by VS",
            width: 1600,
            height: 800,
        },
        intro: "If you need a site for three services, a gallery and a contact form, start by seeing what Wix can already do. If your site must calculate quotes from dozens of product rules or bring separate teams into one workflow, look at custom development, after prototyping the hard part in Wix. The question is not which looks more professional. It is what your team needs it to do every week.",
        takeaways: [
            "Decide by what your team needs the website to do every week, not by which platform looks more professional.",
            "Ask each supplier to demonstrate three real tasks and explain what happens if an integration fails.",
            "Compare build, software, maintenance and manual work over the same period.",
        ],
        sections: [
            {
                heading: "1. What you are choosing between",
                blocks: [
                    {
                        type: "p",
                        text: "Wix is a hosted website builder. You edit visually, and hosting and platform security are handled for you. It includes tools for bookings, shops and forms, and developers can extend it with code and integrations.",
                    },
                    {
                        type: "p",
                        text: "A custom website is designed and built for your business. Structure, features and editing screens follow your requirements, and someone has to be responsible for hosting and maintenance.",
                    },
                ],
            },
            {
                heading: "2. Test the awkward parts before choosing",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Decision",
                            "Wix may suit you if…",
                            "Scope custom development if…",
                        ],
                        rows: [
                            [
                                "Everyday editing",
                                "Your team wants to edit pages and use standard forms or bookings.",
                                "Staff need dedicated screens for pricing, approvals or product imports.",
                            ],
                            [
                                "Features",
                                "Built-in tools and apps cover what customers do.",
                                "An important step only works through a workaround.",
                            ],
                            [
                                "Integrations",
                                "Your tools already connect and data arrives in the right place.",
                                "Systems must share data both ways and existing options miss your exceptions.",
                            ],
                            [
                                "Portability",
                                "You’re happy to stay on Wix and keep your domain and original assets.",
                                "You need code that another team can host or maintain.",
                            ],
                            [
                                "Upkeep",
                                "You want the platform to look after the technical side.",
                                "You have someone to maintain the site.",
                            ],
                        ],
                    },
                ],
            },
            {
                heading: "3. Compare three actual tasks",
                blocks: [
                    {
                        type: "p",
                        text: "Pick three tasks, such as adding a service, updating a price and sending an enquiry to the right person. If booking is the hard part, use a real case such as rescheduling a group booking. Ask each supplier to demonstrate all three and to explain what happens if an integration fails.",
                    },
                    {
                        type: "p",
                        text: "Include the person who will use the site. An editing screen that suits a developer may not suit them. A custom site can be just as easy to edit as a builder, or much harder, depending on what is built.",
                    },
                ],
            },
            {
                heading: "4. Two examples",
                blocks: [
                    {
                        type: "h3",
                        text: "Where Wix is the sensible choice",
                    },
                    {
                        type: "p",
                        text: "A photographer needs a portfolio, a short description of each service, prices from a given amount and a booking enquiry. They want to add new work themselves after each shoot. Built-in galleries and forms cover this. Paying to have the same things coded would not help them get a single extra booking.",
                    },
                    {
                        type: "h3",
                        text: "Where custom work deserves a look",
                    },
                    {
                        type: "p",
                        text: "A company hires out event equipment. The price depends on dates, quantities, delivery distance and which items must go together. Today, staff check a spreadsheet before replying to every request. The value is not a nicer homepage. It is whether the site can apply those rules, show what is available and pass a complete request to the team.",
                    },
                    {
                        type: "p",
                        text: "Even here, the first step is to write down the rules and test whether an existing tool handles them.",
                    },
                ],
            },
            {
                heading: "5. Search and speed",
                blocks: [
                    {
                        type: "p",
                        text: "Wix includes common SEO settings such as page titles, descriptions and redirects, and a Wix site can appear well in search. A custom build gives more control over page structure, addresses and what loads, which matters more for large or unusual catalogues.",
                    },
                    {
                        type: "p",
                        text: "Neither guarantees a ranking or a fast page. Content, images, added apps and ongoing care have a large effect on both. Compare real pages on a phone.",
                    },
                ],
            },
            {
                heading: "6. Questions to ask before you decide",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "Which task would cost us most if it failed?",
                            "Can we do it in Wix today, in a trial?",
                            "Who will make changes, and how often?",
                            "What will we pay each year once the site is live?",
                            "What would we have to rebuild if we left?",
                        ],
                    },
                ],
            },
            {
                heading: "7. Ownership and portability",
                blocks: [
                    {
                        type: "p",
                        text: "With Wix you can own your domain, branding and content, but the site runs on Wix’s platform. Moving elsewhere generally means rebuilding it. Owning the domain is not the same as owning a site you can move intact.",
                    },
                    {
                        type: "p",
                        text: "Custom does not guarantee freedom either. Ask before signing:",
                    },
                    {
                        type: "list",
                        items: [
                            "Who owns the code, and when does ownership pass?",
                            "Are the domain and hosting accounts in your name?",
                            "Can your data be exported?",
                            "Is there documentation another developer could follow?",
                            "Does anything depend on the supplier’s own licensed software?",
                        ],
                    },
                ],
            },
            {
                heading: "8. Compare cost over the same period",
                blocks: [
                    {
                        type: "p",
                        text: "Add the build, recurring software, hosting, maintenance and the staff time spent on anything done by hand. Look at three years rather than the first invoice.",
                    },
                    {
                        type: "p",
                        text: "Wix usually costs less to start and may stay cheaper for a simple business. Paid apps and manual steps can narrow the gap. A custom build costs more at the start and still needs maintenance, so it should solve a problem you can name.",
                    },
                ],
            },
            {
                heading: "9. Signs you may have outgrown Wix",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "Staff copy information by hand because the site cannot pass it on",
                            "You pay for several apps to complete one simple process",
                            "A new service or pricing model does not fit without compromise",
                            "Each change needs a more complicated workaround",
                        ],
                    },
                    {
                        type: "p",
                        text: "One of these is a reason to investigate, not to rebuild. Check whether a Wix feature, app or small piece of code solves it first.",
                    },
                ],
            },
            {
                heading: "10. If you do move",
                blocks: [
                    {
                        type: "p",
                        text: "A move is a rebuild. List the pages that bring clicks or enquiries, the data you can export and the features that must work on day one. Redirect each changed address to its new equivalent, test forms and payments before switching and keep the old site until the new one is checked.",
                    },
                    {
                        type: "p",
                        text: "If the current site does what you need, keeping it is a perfectly good decision.",
                    },
                    {
                        type: "links",
                        label: "Further reading",
                        items: [
                            {
                                label: "Wix: exporting or embedding a site",
                                href: "https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "how-to-choose-the-right-website-for-your-business",
        title: "How to choose the right website for your business",
        excerpt:
            "Match the website to your customer’s main task, and decide what can wait.",
        listingExcerpt:
            "Match the website to your customer’s main task: what to build first, what can wait and a short brief you can send to any developer.",
        seoDescription:
            "How to choose the right website for your business: what to build first for each customer task, what can wait and a brief you can send to any developer.",
        category: "tips-insights",
        publishedAt: "2026-10-14",
        updatedAt: "2026-12-07",
        readingMinutes: 8,
        cover: {
            tone: "accent",
            src: "/images/blog/how-to-choose-website-team-at-laptop.webp",
            alt: "Two people discussing a website on a laptop at a wooden table",
            width: 1600,
            height: 800,
        },
        intro: "Write this sentence before you ask anyone for a quote: “A visitor should be able to ___ without having to ___.” For example: “A buyer should be able to find a compatible fitting without emailing us a photo.” That tells a developer more than “We need a modern site with five pages”, and it gives you a way to judge every idea that follows.",
        takeaways: [
            "Start with the task a visitor should be able to complete without extra help.",
            "Choose the type of website from that task and your business model, not from your industry.",
            "Separate launch essentials from later features, and decide who will run the site.",
        ],
        sections: [
            {
                heading: "1. Match the website to the customer’s main task",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Customer’s main task",
                            "What to build first",
                            "What can wait",
                        ],
                        rows: [
                            [
                                "Respond to one campaign",
                                "A landing page with one offer and one form.",
                                "A large navigation menu or blog.",
                            ],
                            [
                                "Compare services and request a quote",
                                "A small site with separate pages for the services buyers compare.",
                                "An instant quote calculator until pricing rules are clear.",
                            ],
                            [
                                "Buy a product online",
                                "A shop with a catalogue, delivery information, payments and order confirmations.",
                                "A loyalty programme or product quiz unless the launch depends on it.",
                            ],
                            [
                                "Reserve a time",
                                "A service page tied to a booking tool and clear cancellation information.",
                                "A bespoke calendar if your existing tool works.",
                            ],
                            [
                                "Request pricing for technical products",
                                "A searchable trade catalogue and a form that includes the selected product or SKU.",
                                "Online payment if you still need to review each order.",
                            ],
                            [
                                "See documents or manage repeat purchases",
                                "A customer portal, if customers need a secure place to do this repeatedly.",
                                "Building the portal before testing demand or access needs.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "These types combine. A business website can have a booking tool, and a shop can have a portfolio. Choose the one that carries the main task and add the others only when they have a job to do.",
                    },
                ],
            },
            {
                heading: "2. What each type has to get right",
                blocks: [
                    {
                        type: "h3",
                        text: "Landing page",
                    },
                    {
                        type: "p",
                        text: "A landing page suits one offer: a campaign, a launch, an event or a new idea you want to test. It needs a heading that names the offer, who it is for, the price or how pricing works, one piece of evidence and one action. If you find yourself adding a second and third offer, you probably need separate pages.",
                    },
                    {
                        type: "h3",
                        text: "Business website",
                    },
                    {
                        type: "p",
                        text: "Choose this if you sell several services or buyers need detail before they get in touch. Give each service that people compare its own page, with what is included, an example of the work and a way to ask about that service. A builder offering kitchens, bathrooms and extensions should not make a kitchen customer read through loft conversions to find the form.",
                    },
                    {
                        type: "h3",
                        text: "Portfolio",
                    },
                    {
                        type: "p",
                        text: "If people hire you on the strength of past work, the projects are the product. A gallery alone leaves questions open. For each project, say what the client asked for, what made it difficult and what you did. Three well explained jobs help more than thirty unlabelled photographs.",
                    },
                    {
                        type: "h3",
                        text: "Booking website",
                    },
                    {
                        type: "p",
                        text: "Write down your booking rules before choosing a tool: services and their length, which staff can do what, deposits, cancellations, reminders and calendar syncing. A salon where only two people offer a particular treatment needs a tool that knows that. Test rescheduling as well as booking.",
                    },
                    {
                        type: "h3",
                        text: "Online shop",
                    },
                    {
                        type: "p",
                        text: "Ten handmade items and several thousand parts from different suppliers are different projects. Before choosing a platform, list your product options, delivery rules, promotions, trade prices and how stock is updated. These decide the cost far more than the look of the homepage.",
                    },
                    {
                        type: "h3",
                        text: "Customer portal or web application",
                    },
                    {
                        type: "p",
                        text: "A portal gives signed-in customers their own documents, prices or order history. A web application performs a task, such as calculating a quote from dimensions, materials and quantity. Both need decisions about who can see what, where the data lives and what happens when something fails.",
                    },
                ],
            },
            {
                heading: "3. Your business model matters more than your industry",
                blocks: [
                    {
                        type: "p",
                        text: "Consider three furniture businesses.",
                    },
                    {
                        type: "table",
                        head: [
                            "Business",
                            "What the website mainly has to do",
                        ],
                        rows: [
                            [
                                "Sells standard furniture to households",
                                "Show products, take payment and arrange delivery.",
                            ],
                            [
                                "Makes furniture to order",
                                "Collect dimensions and finishes, then support a quote rather than a checkout.",
                            ],
                            [
                                "Supplies hotels and offices",
                                "Handle trade accounts, agreed prices, bulk orders and invoices.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "All three sell furniture. Copying the website of the first would leave the other two working around it every day. When you look for reference sites, choose businesses that sell the way you do.",
                    },
                ],
            },
            {
                heading: "4. Follow one customer from search to sale",
                blocks: [
                    {
                        type: "p",
                        text: "Write down the steps a typical customer takes, from first hearing about you to paying. Next to each step, note what they need to know and what they might worry about. Three recent enquiries are a good source: the questions in them are the content your site is missing.",
                    },
                    {
                        type: "p",
                        text: "For someone buying expensive furniture, the steps might be: check the style, compare materials, confirm the dimensions fit, understand delivery, then order. Each one points to something the site needs. A step with no question and no action attached to it does not need a page.",
                    },
                ],
            },
            {
                heading: "5. Sort features before you price them",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Priority",
                            "Meaning",
                            "Examples",
                        ],
                        rows: [
                            [
                                "Essential",
                                "The main task fails without it.",
                                "Product catalogue, checkout, enquiry form",
                            ],
                            [
                                "Useful",
                                "It saves time or removes friction.",
                                "Better filters, automatic emails, a calculator",
                            ],
                            [
                                "Later",
                                "Worth doing once demand is proven.",
                                "Loyalty scheme, extra languages, customer dashboard",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Be strict with the first row. A new retailer may need a catalogue, checkout and order management at launch, and nothing from the third row. Tell your developer about the later items anyway, because some of them affect how data should be structured from the start.",
                    },
                ],
            },
            {
                heading: "6. Decide who will run it",
                blocks: [
                    {
                        type: "p",
                        text: "Someone has to change prices, add products, update opening hours and answer enquiries. Name that person now and list the changes they will make in a normal month. Ask each supplier to show how they would make three of them.",
                    },
                    {
                        type: "p",
                        text: "A service business may only need to edit text, photos and case studies. A shop may need stock, orders, discounts and different access levels for different staff. A site that looks right but needs a developer for every price change will fall out of date.",
                    },
                ],
            },
            {
                heading: "7. Budget for the whole job",
                blocks: [
                    {
                        type: "p",
                        text: "A quote for design and development is only part of the cost. Ask about:",
                    },
                    {
                        type: "list",
                        items: [
                            "Copy, photography and product data, and who prepares them",
                            "Payment, booking, accounting or delivery integrations",
                            "Domain, hosting and software subscriptions",
                            "Maintenance, support and who fixes faults",
                            "Who owns the domain, content, code and accounts",
                        ],
                    },
                    {
                        type: "p",
                        text: "Building in phases can help: launch the essential task, watch how people use it, then add the next piece. It only works if the first version was planned with the next one in mind.",
                    },
                ],
            },
            {
                heading: "8. Builder, shop platform or custom build",
                blocks: [
                    {
                        type: "p",
                        text: "The type of website and the way it is built are separate decisions. Settle the first, then look at these three routes.",
                    },
                    {
                        type: "table",
                        head: [
                            "Route",
                            "Fits when",
                            "Check before committing",
                        ],
                        rows: [
                            [
                                "Website builder",
                                "Your needs are standard and you want to edit the site yourself.",
                                "Can it do your hardest task, and what can you take with you if you leave?",
                            ],
                            [
                                "Shop platform",
                                "Selling online is the main job and your selling rules are common ones.",
                                "Which features need a paid plan or app?",
                            ],
                            [
                                "Custom build",
                                "An important process does not fit existing tools.",
                                "Who maintains it, who owns the code and what does a small change cost?",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "You can also mix them. A custom calculator can sit inside a standard site, and an established booking or payment service can sit inside a custom one. Build only the part that is genuinely yours.",
                    },
                ],
            },
            {
                heading: "9. Work through an example",
                blocks: [
                    {
                        type: "p",
                        text: "A florist wants a new website. “We need an online shop” sounds complete, but look at what customers actually do.",
                    },
                    {
                        type: "p",
                        text: "Most orders are bouquets for a particular day within a local area. So the main task is: “A customer should be able to order flowers for a chosen date without phoning to ask whether you deliver there.”",
                    },
                    {
                        type: "p",
                        text: "That sentence sets the priorities. At launch the site needs a small range, a delivery postcode check, available dates with a cut-off time, a gift message and payment. A loyalty scheme, a blog and a bouquet builder can wait. Weddings are a different journey with a different decision, so they get their own page with past work and an enquiry form, not a checkout.",
                    },
                    {
                        type: "p",
                        text: "The same exercise works for any business. Name the common order, the rule that makes it awkward and the journey that is different enough to need its own route.",
                    },
                ],
            },
            {
                heading: "10. Test before you commit",
                blocks: [
                    {
                        type: "p",
                        text: "Ask each supplier, or try yourself in a trial account:",
                    },
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "Complete the main task on a phone, from first page to confirmation.",
                            "Enter one awkward case, such as a sold-out date or an address you don’t serve.",
                            "Make one routine change as the person who will run the site.",
                            "Export the data you would need if you moved.",
                        ],
                    },
                    {
                        type: "p",
                        text: "A demonstration using your own products tells you far more than a gallery of other people’s sites.",
                    },
                ],
            },
            {
                heading: "11. Mistakes that make websites expensive",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "Choosing a design before agreeing what visitors need to do",
                            "Asking for every feature at launch, then testing none of them properly",
                            "Leaving copy and photographs until the design is finished",
                            "Building a customer login because competitors have one",
                            "Replacing a booking or stock system that already works",
                            "Not asking who holds the domain and account passwords",
                        ],
                    },
                    {
                        type: "p",
                        text: "Each of these is easier to avoid in a one-page brief than to correct after launch.",
                    },
                ],
            },
            {
                heading: "12. After launch, check the choice was right",
                blocks: [
                    {
                        type: "p",
                        text: "Pick two or three measures that match the main task before the site goes live: completed bookings, quote requests with enough detail, orders without a follow-up call. Note where you are today.",
                    },
                    {
                        type: "p",
                        text: "After a month or two, compare. Look at where people give up and what they still phone to ask. That list should decide what you build next, rather than the feature list you wrote before anyone had used the site.",
                    },
                ],
            },
            {
                heading: "13. A brief you can send to any developer",
                blocks: [
                    {
                        type: "p",
                        text: "Keep it to one page:",
                    },
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "The main customer task and the one action that means success.",
                            "The systems your team uses today.",
                            "Three non-negotiables, such as “Stock is managed in one place”.",
                            "Three things that can wait.",
                            "The person who will change prices and answer enquiries after launch.",
                            "Your budget range and any date that cannot move.",
                        ],
                    },
                    {
                        type: "p",
                        text: "Send the same brief to each supplier. You do not need technical answers. A good supplier will ask about the process behind each line and tell you which items they would not build yet.",
                    },
                    {
                        type: "links",
                        label: "Related guide",
                        items: [
                            {
                                label: "How much does a website cost in the UK in 2027?",
                                href: "/blog/how-much-does-a-website-cost-in-the-uk-in-2027/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "what-is-seo-and-why-does-your-business-need-it",
        title: "What is SEO and why does your business need it?",
        excerpt:
            "Match each search to the page that answers it, starting with one offer.",
        listingExcerpt:
            "SEO helps people find your pages in unpaid search results. Match each search to the right page and start with one offer you already sell.",
        seoDescription:
            "What is SEO and why does your business need it? How people search, which page answers each question and how to start with one offer.",
        category: "seo",
        publishedAt: "2026-09-24",
        updatedAt: "2026-12-07",
        readingMinutes: 4,
        cover: {
            tone: "accent",
            src: "/images/blog/what-is-seo-notes-notepad.webp",
            alt: "Hand-drawn SEO mind map with keyword research, backlinks and on-page notes on a notepad",
            width: 1600,
            height: 800,
        },
        intro: "SEO, or search engine optimisation, helps people find your pages in unpaid search results. For a small business, one distinction matters first: someone looking for an answer may not need a supplier yet, while someone searching for a specific service may be ready to get in touch. One page written for both usually serves neither well.",
        takeaways: [
            "SEO helps people find your pages in unpaid search results.",
            "Match each kind of search to the page that answers it.",
            "Start with one offer and track relevant enquiries, not just impressions.",
        ],
        sections: [
            {
                heading: "1. How a page gets into search results",
                blocks: [
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "Crawling: Google discovers pages by following links and reading sitemaps.",
                            "Indexing: it analyses a page and decides whether to keep it.",
                            "Ranking: for each search, it orders indexed pages by how useful they are likely to be.",
                        ],
                    },
                    {
                        type: "p",
                        text: "An indexed page is eligible to appear, but it won’t automatically rank for the search you want. A page that is not indexed will not normally appear at all.",
                    },
                ],
            },
            {
                heading: "2. Match the question to the page",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Example search",
                            "What the reader needs",
                            "Page to create or improve",
                        ],
                        rows: [
                            [
                                "bespoke alcove cupboards Aberdeen",
                                "A supplier, examples and an idea of cost or lead time",
                                "Service page with finished jobs and a clear enquiry route",
                            ],
                            [
                                "how to measure an alcove for cupboards",
                                "Instructions they can use at home",
                                "Guide with a checklist and a link to the service",
                            ],
                            [
                                "a business name + opening hours",
                                "Reliable location and hours",
                                "Contact page and, if eligible, Google Business Profile",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "These are examples, not keyword volume data. The aim is to understand what the person is trying to do.",
                    },
                ],
            },
            {
                heading: "3. The parts of SEO",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Area",
                            "What it covers",
                            "A first step",
                        ],
                        rows: [
                            [
                                "Content and pages",
                                "Titles, headings, useful text, images and internal links",
                                "Describe your main service in the words customers use.",
                            ],
                            [
                                "Technical",
                                "Crawling, indexing, mobile layout, speed and redirects",
                                "Check that important pages are indexed.",
                            ],
                            [
                                "Local",
                                "Location details, reviews and Google Business Profile",
                                "Make hours, address and service area accurate.",
                            ],
                            [
                                "Reputation",
                                "Links and mentions from other relevant sites",
                                "Ask partners or trade bodies that already know you.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Online shops have extra work: product data, categories, filters, variants and out-of-stock items.",
                    },
                ],
            },
            {
                heading: "4. Why it matters to a business",
                blocks: [
                    {
                        type: "p",
                        text: "Search reaches people at the moment they are looking. A useful service page can keep bringing visitors without a charge for each click. That does not make SEO free: it takes time, content and sometimes development.",
                    },
                    {
                        type: "p",
                        text: "It is also not suitable as your only plan if you need enquiries this week. Paid ads can show your business quickly but stop when the budget stops. Organic visibility usually builds over months and is never guaranteed. Many businesses use ads to test demand while their pages develop. Buying ads does not raise your unpaid position.",
                    },
                ],
            },
            {
                heading: "5. Think about SEO before a website is built",
                blocks: [
                    {
                        type: "p",
                        text: "Some decisions are expensive to change later. Agree these during planning:",
                    },
                    {
                        type: "list",
                        items: [
                            "Which services and categories get their own page",
                            "Readable addresses that will not need to change",
                            "Mobile layouts and reasonable loading times",
                            "Editing access to titles, headings and descriptions",
                            "Redirects from old addresses if you are replacing a site",
                        ],
                    },
                    {
                        type: "p",
                        text: "Neither a website builder nor custom code guarantees rankings. What matters is whether the pages can be found, understood and used.",
                    },
                ],
            },
            {
                heading: "6. What a well prepared page looks like",
                blocks: [
                    {
                        type: "p",
                        text: "Take a service page for a small accountancy practice. A weak version is titled “Our services” and says the firm is friendly and professional. A better one does this:",
                    },
                    {
                        type: "table",
                        head: [
                            "Part of the page",
                            "What it says",
                        ],
                        rows: [
                            [
                                "Title and heading",
                                "Bookkeeping for small businesses in Aberdeen",
                            ],
                            [
                                "Opening",
                                "Who it is for and which problems it takes off their desk",
                            ],
                            [
                                "Details",
                                "What is included each month and what is charged separately",
                            ],
                            [
                                "Evidence",
                                "Qualifications, software used and a genuine client review",
                            ],
                            [
                                "Questions",
                                "How switching works and what records to send",
                            ],
                            [
                                "Next step",
                                "One clear way to arrange a first call",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Nothing here is written for a search engine alone. It helps a person decide, and it gives Google something specific to understand.",
                    },
                ],
            },
            {
                heading: "7. Common mistakes",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "Choosing popular search terms that your customers would never use",
                            "Putting every service on one page",
                            "Repeating keywords until the text sounds unnatural",
                            "Publishing many thin articles to look active",
                            "Copying supplier or competitor descriptions",
                            "Changing page addresses without redirects",
                            "Tracking visits but not enquiries",
                        ],
                    },
                ],
            },
            {
                heading: "8. Doing it yourself or getting help",
                blocks: [
                    {
                        type: "p",
                        text: "You can check indexing, improve titles, answer customer questions and keep business details accurate yourself. Get technical help if important pages are not indexed and you cannot see why, if you are moving or rebuilding a site or if a large catalogue is creating many near-identical addresses.",
                    },
                    {
                        type: "p",
                        text: "Before paying anyone, ask what they will change, how you will see the work and how success will be judged. A useful answer names pages, tasks and measures. A promise of a position does not.",
                    },
                ],
            },
            {
                heading: "9. Start with one offer",
                blocks: [
                    {
                        type: "p",
                        text: "Pick a service customers already buy. Read three recent enquiries and list the actual questions. Answer them on that service page before writing a blog post: what is included, where you work, what affects the price, an example and how to start.",
                    },
                    {
                        type: "p",
                        text: "Make sure the title names the service, link to the page from related pages and check that it is indexed.",
                    },
                ],
            },
            {
                heading: "10. Know whether it is working",
                blocks: [
                    {
                        type: "p",
                        text: "Search Console shows impressions, clicks and the searches behind them. Analytics and your own records show what visitors did next. Count relevant enquiries or sales, and ask new customers how they found you. More impressions alone don’t mean SEO has brought useful business.",
                    },
                    {
                        type: "p",
                        text: "Be wary of anyone who guarantees first place or sells large numbers of links.",
                    },
                    {
                        type: "links",
                        label: "Further reading",
                        items: [
                            {
                                label: "Google’s SEO Starter Guide",
                                href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
                            },
                        ],
                    },
                    {
                        type: "links",
                        label: "Related guide",
                        items: [
                            {
                                label: "How to get your business website to rank higher on Google",
                                href: "/blog/how-to-get-your-business-website-to-rank-higher-on-google/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "how-to-get-your-business-website-to-rank-higher-on-google",
        title: "How to get your business website to rank higher on Google",
        excerpt:
            "Use Search Console to decide what to change first, and keep a change log.",
        listingExcerpt:
            "Start with pages that already appear for relevant searches: read the Search Console report, make one change and keep a log of what happened.",
        seoDescription:
            "How to rank higher on Google: use Search Console to choose what to check, make one change at a time and measure relevant clicks and enquiries.",
        category: "seo",
        publishedAt: "2026-09-09",
        updatedAt: "2026-12-07",
        readingMinutes: 8,
        cover: {
            tone: "accent",
            src: "/images/blog/how-to-rank-higher-on-google-illustration.webp",
            alt: "Illustration of a magnifying glass revealing a growing chart",
            width: 1600,
            height: 800,
        },
        intro: "Ranking higher is only useful if the extra visitors can buy from you. So start with the searches that matter to your business, work on the pages that should answer them and check whether the changes bring enquiries or sales. Nobody can promise a position, but you can choose where the effort goes.",
        takeaways: [
            "Improve the pages that already appear for relevant searches before writing new ones.",
            "Give each important offer its own page that answers the buyer’s real questions.",
            "Change a few things at a time, keep a log and judge results by enquiries and sales.",
        ],
        sections: [
            {
                heading: "1. Start with what Search Console already shows",
                blocks: [
                    {
                        type: "p",
                        text: "Google Search Console is free and shows which searches your pages appear for. In the Performance report, pick a commercially important page, filter by its URL and read the queries. Compare periods of similar length and allow for seasonality. Don’t chase impressions from people you can’t serve.",
                    },
                    {
                        type: "table",
                        head: [
                            "What you see",
                            "What to check first",
                            "One change to try",
                        ],
                        rows: [
                            [
                                "Impressions for relevant searches but few clicks",
                                "Does the title explain the service or product? Is the page far down the results?",
                                "Write a specific title and make sure the page delivers on it.",
                            ],
                            [
                                "Impressions for the wrong searches",
                                "Does the page use broad language or mix unrelated offers?",
                                "Make the scope explicit in the heading and opening.",
                            ],
                            [
                                "Clicks but few relevant enquiries",
                                "Does the page answer price, coverage, lead time or delivery?",
                                "Answer the biggest missing question and test the form.",
                            ],
                            [
                                "No impressions for an important page",
                                "Is it indexed? Is it linked from a relevant page?",
                                "Use URL Inspection before rewriting the content.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Average position is a blend of different searches, devices and places. Use it as a direction, not as a fixed rank. A relevant page sitting just below the first page of results is often a better opportunity than a topic you have never covered.",
                    },
                ],
            },
            {
                heading: "2. Collect the words customers use",
                blocks: [
                    {
                        type: "p",
                        text: "You may call your service “creating living spaces”. A customer types “living room designer Edinburgh”. Gather real wording from enquiry emails and calls, Search Console queries, Google’s search suggestions and, if you use one, a keyword tool.",
                    },
                    {
                        type: "p",
                        text: "Then sort the phrases by what the person wants.",
                    },
                    {
                        type: "table",
                        head: [
                            "Example search",
                            "What they are doing",
                            "Page that fits",
                        ],
                        rows: [
                            [
                                "how to measure an alcove",
                                "Looking for instructions",
                                "A guide",
                            ],
                            [
                                "fitted vs freestanding wardrobes",
                                "Comparing options",
                                "A comparison article",
                            ],
                            [
                                "how much do fitted wardrobes cost",
                                "Checking affordability",
                                "A pricing guide",
                            ],
                            [
                                "fitted wardrobes Aberdeen",
                                "Looking for a supplier",
                                "A service page",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "A specific phrase with few searches can be worth more than a broad one with thousands, because the person already knows what they need. A new business is also more likely to compete for it.",
                    },
                    {
                        type: "p",
                        text: "Search the phrase yourself before building anything. If the results are all service pages, a blog post is unlikely to be the right format. If they are all guides, a sales page may struggle.",
                    },
                ],
            },
            {
                heading: "3. Give each important offer its own page",
                blocks: [
                    {
                        type: "p",
                        text: "One page listing kitchens, bathrooms, extensions and loft conversions in a paragraph each answers none of them well. Create a page for each offer that you sell and can describe in detail. A useful service page covers:",
                    },
                    {
                        type: "list",
                        items: [
                            "What the service is and who it suits",
                            "Where you work",
                            "What is included and what costs extra",
                            "A price guide, or what affects the price",
                            "Photos and a short account of a real job",
                            "What happens after someone gets in touch",
                        ],
                    },
                    {
                        type: "p",
                        text: "For a shop, the same applies to category pages. Explain what is in the range, how products differ and how to choose, then link to the products.",
                    },
                    {
                        type: "p",
                        text: "Don’t create several pages for the same intent, such as one per slight rewording or per town you barely serve. They compete with each other and give visitors nothing new.",
                    },
                ],
            },
            {
                heading: "4. Make the search result worth clicking",
                blocks: [
                    {
                        type: "p",
                        text: "The page title is often the first thing a customer reads. “Home | ABC Studio” says nothing. “Fitted Kitchens in Edinburgh | ABC Studio” names the service and the place.",
                    },
                    {
                        type: "p",
                        text: "Write a short description that says what the visitor will find. It is not a direct ranking factor, but it can affect whether someone clicks. Google may rewrite both, so the heading and first lines of the page should say the same thing clearly. Keep promises accurate: a title offering free quotes on a page that charges for them wins a click and loses a customer.",
                    },
                ],
            },
            {
                heading: "5. Add something competitors do not",
                blocks: [
                    {
                        type: "p",
                        text: "Look at the pages ranking above you. Note which questions they answer and which they skip. The aim is not to copy them or to write more words. It is to be more useful.",
                    },
                    {
                        type: "p",
                        text: "Your own experience is the part nobody else has: a photo of a finished job with the problem you solved, the measurements customers usually get wrong, the real reason lead times vary. If competitors never mention price or process, explaining yours honestly is a good place to start.",
                    },
                    {
                        type: "p",
                        text: "Write articles for questions people ask before buying: costs, comparisons, how to choose and common problems. One article that settles a real question is worth more than several that repeat what is already online.",
                    },
                ],
            },
            {
                heading: "6. Link related pages to each other",
                blocks: [
                    {
                        type: "p",
                        text: "Links help visitors move on and help Google find pages and understand how they relate. Link a guide to the service it leads to, a case study to the matching service and a category to its main products.",
                    },
                    {
                        type: "p",
                        text: "Use link text that says where it goes. “See our fitted wardrobe projects” is clearer than “click here”. Check that every important page can be reached from at least one other relevant page, not only from the sitemap.",
                    },
                ],
            },
            {
                heading: "7. Fix the basics that block progress",
                blocks: [
                    {
                        type: "p",
                        text: "Content cannot compensate for a page that Google cannot use or people give up on. Check that:",
                    },
                    {
                        type: "list",
                        items: [
                            "Important pages are indexed and not blocked by mistake",
                            "The mobile version shows the same important content as the desktop version",
                            "Forms, menus and checkout work on a phone",
                            "The main content appears without a long wait",
                            "Old addresses redirect to the right new pages",
                        ],
                    },
                ],
            },
            {
                heading: "8. Build a reputation you can stand behind",
                blocks: [
                    {
                        type: "p",
                        text: "Links and mentions from relevant sites help people discover you. Look for ones that make sense without SEO: suppliers who list their stockists, trade associations, local press, partners you work with. A wedding photographer might be featured by the venues they work at.",
                    },
                    {
                        type: "p",
                        text: "Don’t buy links. Artificial link schemes break Google’s spam policies.",
                    },
                    {
                        type: "p",
                        text: "If you serve customers locally and are eligible, keep your Google Business Profile accurate: category, opening hours, service area and photos. Ask real customers for reviews and reply to them. Local results depend on relevance, distance and how well known the business is, so you cannot control all of it.",
                    },
                ],
            },
            {
                heading: "9. Rebuild one page, step by step",
                blocks: [
                    {
                        type: "p",
                        text: "Suppose a joinery firm has a page called “Our services” with three short paragraphs. It appears for wardrobe searches and gets few clicks. Here is a sensible order of work.",
                    },
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "Decide what the page is for: fitted wardrobes, not every service.",
                            "Change the title and main heading to name the service and area.",
                            "Open with who it is for, such as rooms with sloping ceilings or uneven walls.",
                            "Explain what is included: survey, design, making and fitting.",
                            "Say what affects the price: size, materials, doors and internal fittings.",
                            "Show two finished jobs with the problem each one solved.",
                            "Answer the questions from real enquiries about timing, disruption and what to send.",
                            "End with one action: send a photo and rough measurements.",
                            "Link to the page from the homepage and related projects.",
                            "Note the date and compare again after a few weeks.",
                        ],
                    },
                    {
                        type: "p",
                        text: "Kitchens then get their own page, written from kitchen enquiries rather than copied with the words swapped.",
                    },
                ],
            },
            {
                heading: "10. Review existing content before adding more",
                blocks: [
                    {
                        type: "p",
                        text: "List your pages with their clicks, impressions and purpose. Then decide for each one:",
                    },
                    {
                        type: "table",
                        head: [
                            "What you find",
                            "What to do",
                        ],
                        rows: [
                            [
                                "Useful and bringing relevant visits",
                                "Keep it and keep it accurate.",
                            ],
                            [
                                "Relevant but thin or out of date",
                                "Improve it.",
                            ],
                            [
                                "Two pages answering the same question",
                                "Merge them and redirect the weaker address.",
                            ],
                            [
                                "Visits that never lead anywhere relevant",
                                "Check the link to the next step before removing it.",
                            ],
                            [
                                "No purpose for any customer",
                                "Remove it, with a redirect only if there is a true equivalent.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Don’t change dates to make old pages look new. Update the content when something has actually changed.",
                    },
                ],
            },
            {
                heading: "11. Measure the right things",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Measure",
                            "What it tells you",
                            "What it doesn’t",
                        ],
                        rows: [
                            [
                                "Impressions",
                                "The page appears for searches",
                                "That anyone noticed it",
                            ],
                            [
                                "Clicks",
                                "The result persuaded people to visit",
                                "That they were the right people",
                            ],
                            [
                                "Click-through rate",
                                "How often a view becomes a visit",
                                "Why, since position and query mix affect it",
                            ],
                            [
                                "Qualified enquiries or sales",
                                "The page brings useful business",
                                "Which single change caused it",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Write down how you will count an enquiry as qualified before you start, so the definition doesn’t shift to suit the result.",
                    },
                ],
            },
            {
                heading: "12. What not to spend time on",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "Repeating a phrase until the text reads badly",
                            "Publishing pages for towns you don’t serve",
                            "Chasing a perfect tool score when pages already load and work well",
                            "Paying for guaranteed rankings",
                        ],
                    },
                    {
                        type: "p",
                        text: "If your website will not let you add pages, edit titles or set redirects, fix that limitation first. It may need a small change or a rebuild, but price the small change before assuming the larger one.",
                    },
                ],
            },
            {
                heading: "13. A 90-day plan",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Period",
                            "Focus",
                            "What to do",
                        ],
                        rows: [
                            [
                                "Days 1–30",
                                "Find the priorities",
                                "Set up Search Console, check indexing and choose three pages that matter commercially.",
                            ],
                            [
                                "Days 31–60",
                                "Improve those pages",
                                "Fix titles, answer missing questions, add evidence, add internal links and repair technical faults.",
                            ],
                            [
                                "Days 61–90",
                                "Extend and review",
                                "Publish an article or two on real customer questions, approach relevant partners and compare results.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "This is a work schedule, not a ranking deadline. Some changes show within weeks, others take months and some do nothing.",
                    },
                ],
            },
            {
                heading: "14. Keep a change log",
                blocks: [
                    {
                        type: "p",
                        text: "For every change, note the date, the page and what you did. Say a furniture page appears for “bespoke wardrobes Aberdeen” under the title “Our services”. Change the title, add a finished wardrobe with a short explanation and link to the page from a related case study.",
                    },
                    {
                        type: "p",
                        text: "Later, compare relevant queries, clicks and qualified enquiries for that page. If you changed several things together, don’t credit the improvement to one of them. If traffic rose but enquiries didn’t, look at what the page asks the visitor to do next.",
                    },
                    {
                        type: "links",
                        label: "Further reading",
                        items: [
                            {
                                label: "Google: getting started with Search Console",
                                href: "https://developers.google.com/search/docs/monitor-debug/search-console-start/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "why-is-my-website-not-showing-up-on-google",
        title: "Why is my website not showing up on Google?",
        excerpt:
            "Check the exact page with URL Inspection, then act on what it reports.",
        listingExcerpt:
            "Check the exact page you want people to find with URL Inspection, then follow the next step for the status it reports.",
        seoDescription:
            "Why is my website not showing up on Google? Check the page with URL Inspection and see what to do for noindex, robots.txt, canonical and other statuses.",
        category: "seo",
        publishedAt: "2026-08-13",
        updatedAt: "2026-12-07",
        readingMinutes: 8,
        cover: {
            tone: "accent",
            src: "/images/blog/website-not-showing-on-google.webp",
            alt: "Tablet showing the Google search page on a wooden desk",
            width: 1600,
            height: 1068,
        },
        intro: "“My website isn’t on Google” can mean three things: Google has not found the page, Google has not added it to its index, or the page is indexed but too far down for anyone to see. Each needs a different fix, so work out which one you have before changing anything.",
        takeaways: [
            "First find out whether the page is missing from Google or just ranking too low.",
            "Check the exact page in URL Inspection and act on the status it reports.",
            "Request indexing after a real fix: there is no guaranteed date.",
        ],
        sections: [
            {
                heading: "1. Find out which problem you have",
                blocks: [
                    {
                        type: "p",
                        text: "Google crawls pages to discover them, indexes the ones it decides to keep and then ranks indexed pages for each search. A page can pass one stage and stop at the next.",
                    },
                    {
                        type: "p",
                        text: "Check the exact page you want people to find, not just the business name. In Google Search Console, open URL Inspection and paste the full HTTPS address. Read the indexed result first. A successful live test shows that Google can access the current version; it doesn’t prove that version has been indexed.",
                    },
                    {
                        type: "p",
                        text: "Typing site: followed by your domain into Google gives a quick impression, but it does not list everything and is no substitute for URL Inspection.",
                    },
                ],
            },
            {
                heading: "2. What URL Inspection tells you",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "What you see",
                            "What to do next",
                        ],
                        rows: [
                            [
                                "URL is on Google",
                                "Open the Performance report and filter by the page. Missing results for a broad search are a ranking question, not an indexing fault.",
                            ],
                            [
                                "URL is unknown to Google",
                                "Link to the page from a relevant live page, check that it is in the sitemap and request indexing.",
                            ],
                            [
                                "Excluded by a noindex rule",
                                "If the page should be public, find where the CMS or server sets the rule, remove it and test again.",
                            ],
                            [
                                "Blocked by robots.txt",
                                "Check whether an accidental rule blocks an important page.",
                            ],
                            [
                                "Google selected another canonical",
                                "Compare the duplicate addresses and link consistently to the one you want indexed.",
                            ],
                            [
                                "Not found, redirected or server error",
                                "Follow the address. Fix an accidental error or link to the final live page.",
                            ],
                            [
                                "Discovered or crawled but not indexed",
                                "Check that the page is useful, distinct and linked from a relevant page.",
                            ],
                        ],
                    },
                ],
            },
            {
                heading: "3. If the website is new",
                blocks: [
                    {
                        type: "p",
                        text: "Google may take days or weeks to discover new pages, and it does not promise to index them. A new site usually has few links pointing to it, so give Google clear routes in:",
                    },
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "Set up Search Console and verify the domain.",
                            "Submit an XML sitemap that lists the pages you want indexed.",
                            "Link every important page from your navigation or from related pages.",
                            "Request indexing for the few pages that matter most.",
                            "Link to the site from profiles and partners where it makes sense.",
                        ],
                    },
                    {
                        type: "p",
                        text: "Requesting the same page again and again does not move it up a queue.",
                    },
                ],
            },
            {
                heading: "4. If something is blocking Google",
                blocks: [
                    {
                        type: "p",
                        text: "These often survive from development, a redesign or a move to new hosting.",
                    },
                    {
                        type: "h3",
                        text: "A leftover noindex rule",
                    },
                    {
                        type: "p",
                        text: "Developers often hide a site while building it. Look for a “discourage search engines” setting in the CMS, or a noindex tag in the page or server headers. Remove it only from pages that should be public.",
                    },
                    {
                        type: "h3",
                        text: "A robots.txt rule",
                    },
                    {
                        type: "p",
                        text: "Robots.txt controls crawling. A single broad rule can block a whole folder. It is also not a way to hide confidential pages: a blocked address can still appear in results, and Google cannot read a noindex tag on a page it may not crawl. Protect private content with a login.",
                    },
                    {
                        type: "h3",
                        text: "The wrong canonical address",
                    },
                    {
                        type: "p",
                        text: "A canonical tag suggests which version of similar pages to index. If product or service pages all point to the homepage, Google may leave them out. Each distinct page should normally point to itself.",
                    },
                    {
                        type: "h3",
                        text: "Errors and redirect chains",
                    },
                    {
                        type: "p",
                        text: "Server errors, missing pages and long chains of redirects waste visits. After changing addresses, redirect each old one to its closest equivalent and update internal links and the sitemap.",
                    },
                    {
                        type: "h3",
                        text: "Content that only appears after an action",
                    },
                    {
                        type: "p",
                        text: "Google can process JavaScript, but content that loads only after a click, a search or a scroll may be missed. Use real links with their own addresses for products and categories. In the live test, view the rendered page and check that your main text is there.",
                    },
                ],
            },
            {
                heading: "5. If the page is indexed but you cannot find it",
                blocks: [
                    {
                        type: "p",
                        text: "Now the question is why other pages answer the search better.",
                    },
                    {
                        type: "h3",
                        text: "The page does not say what you offer",
                    },
                    {
                        type: "p",
                        text: "“Helping your business move forward” gives Google and visitors little to work with. “Accounting for small businesses in Aberdeen” names the service, the customer and the place. Use the words customers use in the title, main heading and opening lines. Repeating them over and over does not help.",
                    },
                    {
                        type: "h3",
                        text: "There is not enough to read",
                    },
                    {
                        type: "p",
                        text: "A few lines and a stock photo rarely compete with a page that explains what is included, shows examples and answers common questions. Add information a buyer needs, not text for its own sake. Copying a manufacturer’s description onto hundreds of products leaves them looking like everyone else’s.",
                    },
                    {
                        type: "h3",
                        text: "The search is too competitive",
                    },
                    {
                        type: "p",
                        text: "A new studio is unlikely to appear quickly for “web design UK”. “Web design for furniture makers in Scotland” is a narrower search with fewer, closer competitors. Start where you can offer the best answer.",
                    },
                    {
                        type: "h3",
                        text: "Few people know about the site",
                    },
                    {
                        type: "p",
                        text: "Relevant links, mentions and reviews build up over time. Suppliers, trade bodies, local press and partners are sensible places to start. Avoid bought links, which break Google’s spam policies.",
                    },
                    {
                        type: "h3",
                        text: "Local details are missing or inconsistent",
                    },
                    {
                        type: "p",
                        text: "For searches such as “electrician near me”, check that your location and service area are clear on the site. If you are eligible, complete a Google Business Profile with the right category, hours and contact details. Distance from the searcher also counts, so you will not appear for everyone.",
                    },
                ],
            },
            {
                heading: "6. Speed and mobile problems",
                blocks: [
                    {
                        type: "p",
                        text: "Google mainly uses the mobile version of a site for indexing. Check that important text, links and images are present on a phone, and that menus and forms work.",
                    },
                    {
                        type: "p",
                        text: "Slow pages frustrate visitors and can affect performance in search, but speed alone does not normally explain a page being completely absent. Fix blocks and content first.",
                    },
                ],
            },
            {
                heading: "7. When it used to appear and has stopped",
                blocks: [
                    {
                        type: "p",
                        text: "A sudden disappearance is a different problem from never having appeared. Work back from the date it changed.",
                    },
                    {
                        type: "table",
                        head: [
                            "What happened around then",
                            "Check",
                        ],
                        rows: [
                            [
                                "Redesign or new addresses",
                                "Old addresses redirect, and no noindex rule came across from the test site.",
                            ],
                            [
                                "New host, domain or HTTPS change",
                                "The site loads without errors and the correct property is verified in Search Console.",
                            ],
                            [
                                "Pages or text removed",
                                "The content that used to earn visits still exists somewhere sensible.",
                            ],
                            [
                                "Warning in Search Console",
                                "The Manual actions and Security issues reports.",
                            ],
                            [
                                "Nothing changed on your side",
                                "Which pages and queries lost clicks, and whether demand fell or results changed.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "A hacked site can show pages or redirects you did not create. If Search Console reports a security issue, fix the compromise before asking Google to review it.",
                    },
                ],
            },
            {
                heading: "8. Don’t mistake your own search for the whole picture",
                blocks: [
                    {
                        type: "p",
                        text: "What you see depends on your location, device and search history. A customer in another town may see something else. Use Search Console’s Performance report for the queries, countries and devices where you actually appeared, rather than repeating one search on your own computer.",
                    },
                    {
                        type: "p",
                        text: "Also check the name itself. A business with a common name may be indexed but sit behind larger companies. Adding the town or what you do to your title and homepage heading helps people and Google tell you apart.",
                    },
                ],
            },
            {
                heading: "9. Example: a new service page that will not appear",
                blocks: [
                    {
                        type: "p",
                        text: "A cleaning company adds a page for end-of-tenancy cleaning. Two weeks later it cannot be found.",
                    },
                    {
                        type: "p",
                        text: "URL Inspection says the address is unknown to Google. The page was published but never linked from the menu or the services page, and the sitemap was not updated. The company adds both links, includes the page in the sitemap and requests indexing once.",
                    },
                    {
                        type: "p",
                        text: "Later the page is indexed but rarely shown. Now it is a ranking question: the page has four lines of text. The company adds what is included, the areas covered, how pricing works and what a landlord’s check usually looks at. Two different problems, two different fixes, found in the right order.",
                    },
                ],
            },
            {
                heading: "10. What will not help",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "Paying for Google Ads, which does not change unpaid indexing or ranking",
                            "Submitting the same address every day",
                            "Adding long lists of keywords or hidden text",
                            "Buying links or “submission to hundreds of search engines”",
                            "Rebuilding the whole site before reading the reason Search Console gives",
                        ],
                    },
                ],
            },
            {
                heading: "11. When to ask for help",
                blocks: [
                    {
                        type: "p",
                        text: "Get a developer or SEO specialist involved if important pages stay excluded and you cannot find the rule, if many addresses report server errors, if a move lost a large share of clicks or if the site has been compromised. Give them access to Search Console, the date the problem started and the list of changes made around it. That shortens the search considerably.",
                    },
                ],
            },
            {
                heading: "12. A twenty-minute check",
                blocks: [
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "Inspect your most important page in Search Console.",
                            "If it is not indexed, read the reason and open the page indexing report to see how many others share it.",
                            "If it is indexed, filter the Performance report by that page and read the queries.",
                            "Open the page on a phone and confirm the main information is there.",
                            "Check that at least one relevant page links to it.",
                            "Write down what you found and the one change you will make first.",
                        ],
                    },
                ],
            },
            {
                heading: "13. After the fix",
                blocks: [
                    {
                        type: "p",
                        text: "Request indexing once for each priority page. For a problem that affects many pages, use the validation option in the page indexing report. Keep a list of affected addresses and recheck them over the following weeks.",
                    },
                    {
                        type: "p",
                        text: "If you have no manual action or security warning, nothing is blocked and the pages are indexed, there is no switch left to flip. The work from here is making the pages more useful and better known than they are today.",
                    },
                    {
                        type: "links",
                        label: "Further reading",
                        items: [
                            {
                                label: "Google: URL Inspection tool",
                                href: "https://support.google.com/webmasters/answer/9012289",
                            },
                        ],
                    },
                    {
                        type: "links",
                        label: "Related guide",
                        items: [
                            {
                                label: "How to get your business website to rank higher on Google",
                                href: "/blog/how-to-get-your-business-website-to-rank-higher-on-google/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "shopify-vs-custom-e-commerce-websites-which-is-right-for-your-business",
        title:
            "Shopify vs custom e-commerce websites: which is right for your business?",
        excerpt: "Price the missing feature before pricing a migration.",
        listingExcerpt:
            "Improve the existing shop, build a custom storefront or build a custom store: what to test with a real order before you choose.",
        seoDescription:
            "Shopify vs custom e-commerce: when to improve your shop, build a custom storefront or replace it, and how to compare suppliers with a real order.",
        category: "ecommerce",
        publishedAt: "2026-07-30",
        updatedAt: "2026-12-07",
        readingMinutes: 4,
        cover: {
            tone: "accent",
            src: "/images/blog/shopify-vs-custom-ecommerce-illustration.webp",
            alt: "Illustration of an online store with product cards, a shopping bag and a cart button",
            width: 1600,
            height: 800,
        },
        intro: "If your Shopify shop works and one feature is missing, price that feature before pricing a migration. A better product finder or trade enquiry form is not the same as replacing your catalogue, checkout and order management. Start with the exact task that fails today.",
        takeaways: [
            "If one feature is missing, price that feature before pricing a migration.",
            "You can improve the shop, build a custom storefront or replace the whole store.",
            "Give every supplier the same real order to test, including fulfilment and refunds.",
        ],
        sections: [
            {
                heading: "1. What each side gives you",
                blocks: [
                    {
                        type: "p",
                        text: "Shopify is a hosted platform with products, payments, orders, themes and apps ready to use. Hosting and platform security are handled for you, which makes it a sensible choice for a first shop or a standard way of selling.",
                    },
                    {
                        type: "p",
                        text: "A custom store is built around your own rules. It can give you checkout steps, pricing and admin screens that match how you work. You also take on hosting, security updates, maintenance and future changes.",
                    },
                ],
            },
            {
                heading: "2. There are three routes, not two",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Route",
                            "When to choose it",
                            "What you need to test",
                        ],
                        rows: [
                            [
                                "Improve the existing shop",
                                "One part of the journey is awkward and the rest works.",
                                "Build a small preview: can shoppers finish the task and can staff update it?",
                            ],
                            [
                                "Keep Shopify and build a custom storefront",
                                "The shopping experience needs flexibility, but the team wants to keep products, orders and checkout.",
                                "Do apps, tracking and customer journeys still work with a separate front end?",
                            ],
                            [
                                "Build a custom store",
                                "A must-have process can’t be supported reliably by the platform or a separate tool.",
                                "Data migration, payments, stock, shipping, redirects, testing and maintenance.",
                            ],
                        ],
                    },
                ],
            },
            {
                heading: "3. Where the differences usually show",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Area",
                            "Ask this",
                        ],
                        rows: [
                            [
                                "Product options",
                                "Can a customer build a valid combination without errors?",
                            ],
                            [
                                "Promotions",
                                "Which offers combine, and what happens to them on a refund?",
                            ],
                            [
                                "Checkout",
                                "Does your plan allow the extra step or rule you need?",
                            ],
                            [
                                "Trade sales",
                                "Can the right customers see the right prices and quantities?",
                            ],
                            [
                                "Admin work",
                                "How many steps does staff need for a routine task?",
                            ],
                            [
                                "Integrations",
                                "What happens when stock or accounting data fails to sync?",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Shopify’s options depend on your plan and apps, so check the current features before deciding that something is impossible.",
                    },
                ],
            },
            {
                heading: "4. Compare a real order",
                blocks: [
                    {
                        type: "p",
                        text: "For a drinks shop, test this: “A customer chooses any 12 cans, adds enough to qualify for free delivery and uses a promotion.” Then ask your team to fulfil and partially refund the order. Include one edge case, such as a flavour going out of stock.",
                    },
                    {
                        type: "p",
                        text: "A feature isn’t finished when it works in the basket. It has to make sense in the packing room too. Give every supplier the same order and ask what is built in, what needs an app and who fixes it when a step stops working.",
                    },
                ],
            },
            {
                heading: "5. Count what the workaround costs",
                blocks: [
                    {
                        type: "p",
                        text: "Before choosing a route, put a number on the problem. Note how often the failing task happens, how long staff spend on it, which errors it causes and whether customers give up. Add any app you pay for only to get round the limit.",
                    },
                    {
                        type: "p",
                        text: "A packing rule that causes one correction a month may not be worth building. One that needs a manual check on every order probably is.",
                    },
                ],
            },
            {
                heading: "6. Check what you would take on",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Responsibility",
                            "On Shopify",
                            "With a custom store",
                        ],
                        rows: [
                            [
                                "Hosting and platform security",
                                "Handled by Shopify",
                                "Yours or your developer’s",
                            ],
                            [
                                "Payment checkout",
                                "Provided, with plan-based options",
                                "Built around a payment provider",
                            ],
                            [
                                "New features",
                                "Apps or development",
                                "Development",
                            ],
                            [
                                "Faults after an update",
                                "Shopify, the app maker or your developer",
                                "Your developer",
                            ],
                            [
                                "Out-of-hours problems",
                                "Depends on who supports each part",
                                "Depends on your support agreement",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Write a name next to each row before you choose. An unnamed responsibility usually becomes yours at the worst moment.",
                    },
                ],
            },
            {
                heading: "7. Two examples",
                blocks: [
                    {
                        type: "p",
                        text: "A shop selling a small range of candles with ordinary discount codes has little reason to leave Shopify. Better photography, clearer delivery information and a tidier theme are likely to matter more than new software.",
                    },
                    {
                        type: "p",
                        text: "A supplier whose price depends on customer group, order size and a made-to-measure option may find that several apps each solve part of the problem and conflict with one another. That is a case for testing a custom storefront or store against real orders.",
                    },
                ],
            },
            {
                heading: "8. Speed and search",
                blocks: [
                    {
                        type: "p",
                        text: "Don’t assume either one is faster or better for search. A Shopify theme can be slowed by apps, large images and tracking scripts. A custom store can be slow if it is built or hosted badly. Custom development gives more control over addresses, filters and page structure; Shopify provides a lot of the groundwork. Test the real pages.",
                    },
                ],
            },
            {
                heading: "9. Compare total cost",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Cost",
                            "Shopify",
                            "Custom store",
                        ],
                        rows: [
                            [
                                "Setup",
                                "Usually lower for standard needs",
                                "Usually higher",
                            ],
                            [
                                "Monthly",
                                "Plan, paid apps and services",
                                "Hosting, maintenance and services",
                            ],
                            [
                                "Payments",
                                "Depends on plan and provider",
                                "Depends on provider",
                            ],
                            [
                                "Changes",
                                "Apps, theme or app development",
                                "Development time",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Add the staff time spent on manual fixes, then compare over the same two or three years. A custom store makes financial sense when the problem it removes costs more than building and looking after it.",
                    },
                ],
            },
            {
                heading: "10. If you migrate",
                blocks: [
                    {
                        type: "p",
                        text: "Plan these before agreeing a date:",
                    },
                    {
                        type: "list",
                        items: [
                            "Which products, customers and order history can and should move",
                            "How customers will sign in, since passwords may not transfer",
                            "A redirect for every address that changes",
                            "Test orders, refunds, emails, tax and delivery rules",
                            "Who watches orders on launch day and how you would roll back",
                        ],
                    },
                    {
                        type: "p",
                        text: "If Shopify meets your needs reliably, stay. Changing platform is a cost, not an achievement.",
                    },
                    {
                        type: "links",
                        label: "Further reading",
                        items: [
                            {
                                label: "Shopify: B2B features by plan",
                                href: "https://help.shopify.com/en/manual/b2b/getting-started/plan-features",
                            },
                        ],
                    },
                    {
                        type: "links",
                        label: "Related guide",
                        items: [
                            {
                                label: "How much does a custom e-commerce website cost in the UK?",
                                href: "/blog/how-much-does-a-custom-e-commerce-website-cost-in-the-uk/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "why-your-business-needs-a-professional-website-not-just-a-template",
        title:
            "Why your business needs a professional website, not just a template",
        excerpt:
            "A template can look professional, but it can’t supply what customers need to decide.",
        listingExcerpt:
            "A template can look professional, but it can’t supply the information your customer needs to decide. See what to put on one page first.",
        seoDescription:
            "A template can look professional, but it can’t answer your customer’s questions. What to show on a service page before buying a new theme.",
        category: "web-design",
        publishedAt: "2026-07-01",
        updatedAt: "2026-12-07",
        readingMinutes: 2,
        cover: {
            tone: "accent",
            src: "/images/blog/professional-website-design-monitors.webp",
            alt: "Two desktop monitors showing professional website design layouts being reviewed",
            width: 1600,
            height: 800,
        },
        intro: "A template can look professional. It just can’t supply the information your customer needs to decide. Imagine someone comparing two local cabinetmakers. Both homepages show beautiful kitchens. One also explains what can be customised, shows a finished project in a similar home and says how to start. That site answers the customer’s questions.",
        takeaways: [
            "A template can look professional, but it can’t supply the information customers need to decide.",
            "Show a relevant example and explain what you need to quote, next to where people decide.",
            "Change the template only if it stops you presenting that information.",
        ],
        sections: [
            {
                heading: "1. What I’d put on that cabinetmaker’s page",
                blocks: [
                    {
                        type: "p",
                        text: "Instead of “Bespoke quality you can trust”, explain how you fitted storage into an alcove with uneven walls. Show the finished work and name one decision the client made, such as leaving space for sockets. Then tell the next customer what to send: a photo, rough dimensions and their postcode. If lead times vary, explain when you confirm them rather than promising a date you can’t keep.",
                    },
                    {
                        type: "p",
                        text: "If you sell gifts, put the last order date for delivery beside the product or basket, not only in a policy. It answers the question at the moment it affects the decision.",
                    },
                ],
            },
            {
                heading: "2. Four things a template cannot decide for you",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Decision",
                            "What to work out",
                        ],
                        rows: [
                            [
                                "The message",
                                "What you sell, who for and why someone should choose you",
                            ],
                            [
                                "The evidence",
                                "Which project, review or detail removes the customer’s doubt",
                            ],
                            [
                                "The next step",
                                "What to ask for, and what happens after it is sent",
                            ],
                            [
                                "The upkeep",
                                "Who changes prices, photos and availability",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "These are the parts that make a website work. They are needed on a template and on a custom build alike.",
                    },
                ],
            },
            {
                heading: "3. Take one page apart before buying a new theme",
                blocks: [
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "Choose a service you sell often.",
                            "Write down the questions customers ask about it.",
                            "Put a relevant example where they decide whether to enquire.",
                            "Explain what is included and what you need in order to quote.",
                            "Name the button after the next action, such as “Send a photo for a quote”.",
                            "Send a test enquiry from a phone.",
                        ],
                    },
                    {
                        type: "p",
                        text: "If your current site lets you make these changes, make them first. Then look at which enquiries arrive and which questions still come up.",
                    },
                ],
            },
            {
                heading: "4. When the template is the problem",
                blocks: [
                    {
                        type: "p",
                        text: "Revisit it if it stops you presenting what customers need: you can’t show a comparison, the form can’t collect the right details, or your team can’t update the information. A custom design is worth pricing when the same limit affects several important pages. If it affects one, price a change to that page first.",
                    },
                    {
                        type: "links",
                        label: "Related guide",
                        items: [
                            {
                                label: "Custom web design vs website templates: which is better for your business?",
                                href: "/blog/custom-web-design-vs-website-templates-which-is-better-for-your-business/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "custom-web-design-vs-website-templates-which-is-better-for-your-business",
        title:
            "Custom web design vs website templates: which is better for your business?",
        excerpt:
            "Sketch one page with your real content and see where the template gets in the way.",
        listingExcerpt:
            "Sketch one page with your real content, see where the template gets in the way and run the same handover test on either option.",
        seoDescription:
            "Custom web design vs website templates: prototype one page with real content, decide what needs to be custom and test the handover.",
        category: "web-development",
        publishedAt: "2026-06-10",
        updatedAt: "2026-12-07",
        readingMinutes: 2,
        cover: {
            tone: "paper",
            src: "/images/blog/custom-vs-template-website-design-illustration.webp",
            alt: "Illustration comparing a template-based website with a custom-designed one",
            width: 1600,
            height: 800,
        },
        intro: "The easiest way to decide is to sketch one page using your real content. For a bakery it might show a cake, serving sizes, allergy information, collection times and an enquiry button. Now place it in the template you’re considering. Where do you have to remove useful information or make the customer work harder?",
        takeaways: [
            "Sketch one page with your real content and try it in the template.",
            "If only one page needs something unusual, price that part before replacing the theme.",
            "Test either option the same way: can your team change a photo, add a product and update a message?",
        ],
        sections: [
            {
                heading: "1. The difference in practice",
                blocks: [
                    {
                        type: "p",
                        text: "A template is a ready-made layout that you fill with your text, images and colours. Custom design starts from your content and customers, and custom development builds the features behind it. There are steps between the two: a template with one custom section is often enough.",
                    },
                    {
                        type: "table",
                        head: [
                            "Question",
                            "Template",
                            "Custom",
                        ],
                        rows: [
                            [
                                "Cost to start",
                                "Usually lower",
                                "Usually higher",
                            ],
                            [
                                "Time to launch",
                                "Usually shorter",
                                "Depends on scope",
                            ],
                            [
                                "Layout",
                                "Limited by the theme",
                                "Built around your content",
                            ],
                            [
                                "Special features",
                                "Depends on platform and plugins",
                                "Built to your rules",
                            ],
                            [
                                "Upkeep",
                                "Theme, plugin and subscription changes",
                                "Maintenance and development",
                            ],
                        ],
                    },
                ],
            },
            {
                heading: "2. What the prototype tells you",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "What you see",
                            "What to choose",
                        ],
                        rows: [
                            [
                                "The content fits and you can update it.",
                                "Keep the template. Spend the time on photography and product information.",
                            ],
                            [
                                "One page needs a comparison, calculator or unusual layout.",
                                "Price one custom section before replacing the theme.",
                            ],
                            [
                                "The same compromise appears on several important pages.",
                                "Ask for a custom design with reusable layouts.",
                            ],
                            [
                                "The page looks right but the rules behind it can’t be managed.",
                                "Scope the editing process. New visuals alone won’t solve it.",
                            ],
                        ],
                    },
                ],
            },
            {
                heading: "3. Don’t assume speed or search results",
                blocks: [
                    {
                        type: "p",
                        text: "A well chosen template can be fast and easy to find. A custom site can be slow if it is built badly. Custom work gives more control over what loads and how pages are structured, and can reduce reliance on plugins, but it does not guarantee rankings. Ask to see real pages tested on a phone.",
                    },
                ],
            },
            {
                heading: "4. Ask for the same handover test either way",
                blocks: [
                    {
                        type: "p",
                        text: "Give the person who will run the site three tasks: change a photo, add a new product and update a repeated message in one place. Check what they can do without help and what breaks if they make a mistake. A good template can pass all three. A custom project should show why the extra work is worth it.",
                    },
                ],
            },
            {
                heading: "5. Compare cost over time",
                blocks: [
                    {
                        type: "p",
                        text: "For a template, add the theme, platform, plugins and the time spent on workarounds. For a custom site, add design, development, hosting and maintenance. Use the same period and the same tasks. Also ask what you could take with you if you changed platform or supplier.",
                    },
                    {
                        type: "links",
                        label: "Related guide",
                        items: [
                            {
                                label: "Wix vs custom websites: which is better for your business?",
                                href: "/blog/wix-vs-custom-websites-which-is-better-for-your-business/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "7-signs-your-business-needs-a-website-redesign",
        title: "7 signs your business needs a website redesign",
        excerpt:
            "How to check each sign, and the first move before you rebuild.",
        listingExcerpt:
            "Seven signs worth checking, how to test each one and the first move to make before you decide on a full redesign.",
        seoDescription:
            "7 signs your business needs a website redesign, how to check each one, what to fix first and when a full redesign is worth scoping.",
        category: "web-design",
        publishedAt: "2026-05-19",
        updatedAt: "2026-12-07",
        readingMinutes: 5,
        cover: {
            tone: "ink",
            src: "/images/blog/website-redesign-seven-signs.webp",
            alt: "Illustration of a cracked old website being transformed into a new one, with a number seven badge",
            width: 1600,
            height: 800,
        },
        intro: "Your website doesn’t need replacing just because it looks old. A redesign is worth discussing when the same problem appears across several important pages and small fixes won’t solve it. Check the seven signs below before spending money.",
        takeaways: [
            "An old-looking website doesn’t necessarily need replacing.",
            "Check each sign and fix a single failing page or process first.",
            "Scope a redesign when several problems share one constraint, and plan redirects for replaced URLs.",
        ],
        sections: [
            {
                heading: "1. The seven signs at a glance",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Sign",
                            "How to check",
                            "First move",
                        ],
                        rows: [
                            [
                                "Buyers misunderstand what you offer",
                                "Ask someone new to describe the business after the first screen.",
                                "Rewrite the opening.",
                            ],
                            [
                                "Mobile visitors struggle to finish",
                                "Try the menu, form or basket on a real phone.",
                                "Fix the step that fails.",
                            ],
                            [
                                "Key pages feel slow",
                                "Test those addresses, not just the homepage.",
                                "Find the cause of the delay.",
                            ],
                            [
                                "Enquiries vanish or are poor quality",
                                "Send a test and compare submissions with analytics.",
                                "Fix delivery or clarify who the offer is for.",
                            ],
                            [
                                "Your offer has changed",
                                "Check that your main current service has a useful page.",
                                "Update structure and copy.",
                            ],
                            [
                                "Routine edits need a developer",
                                "Ask whoever runs the site to change a price.",
                                "Improve editing controls.",
                            ],
                            [
                                "Navigation no longer fits",
                                "Ask a buyer to find a product without hints.",
                                "Test a clearer menu.",
                            ],
                        ],
                    },
                ],
            },
            {
                heading: "2. Each sign in detail",
                blocks: [
                    {
                        type: "h3",
                        text: "Sign 1: Buyers misunderstand what you offer",
                    },
                    {
                        type: "p",
                        text: "If new visitors describe your business wrongly, or enquiries ask for things you don’t do, the opening is not doing its job. Name what you sell, who it is for and where you work. Test the new wording before changing the design around it.",
                    },
                    {
                        type: "h3",
                        text: "Sign 2: Mobile visitors struggle to finish",
                    },
                    {
                        type: "p",
                        text: "Small text, buttons that are hard to tap, content wider than the screen and forms that fight the keyboard are signs of a layout built for desktop first. Try the whole journey on your own phone, including payment or form confirmation. One broken step is a fix. Broken layouts throughout point to a redesign.",
                    },
                    {
                        type: "h3",
                        text: "Sign 3: Key pages feel slow",
                    },
                    {
                        type: "p",
                        text: "Large images, many third-party scripts and heavy plugins are common causes. Run PageSpeed Insights on your busiest product or service pages and see what appears late. Compressing images may be enough. If the delay comes from the platform or theme itself, include that in the redesign case.",
                    },
                    {
                        type: "h3",
                        text: "Sign 4: Enquiries vanish or are poor quality",
                    },
                    {
                        type: "p",
                        text: "First make sure messages arrive: send a test, check spam folders and check the confirmation. Then look at the page. Are price guidance, coverage and the next step clear? Few enquiries can also mean too little traffic or the wrong visitors, which a new design will not solve.",
                    },
                    {
                        type: "h3",
                        text: "Sign 5: Your offer has changed",
                    },
                    {
                        type: "p",
                        text: "You may have added services, dropped others or moved from households to trade customers. If the site still describes the old business, buyers will judge you on it. Sometimes new pages and updated copy are enough. If the whole structure was built around what you no longer sell, rethink the structure.",
                    },
                    {
                        type: "h3",
                        text: "Sign 6: Routine edits need a developer",
                    },
                    {
                        type: "p",
                        text: "Ask the person who runs the site to change a price, replace a banner and add a project. If simple tasks take hours or break the layout, better editing tools may solve it without a new front end.",
                    },
                    {
                        type: "h3",
                        text: "Sign 7: Navigation no longer fits",
                    },
                    {
                        type: "p",
                        text: "Sites often grow one menu item at a time. Watch someone look for a particular product or service. If they use the wrong sections or give up, test clearer labels, grouping and links between related pages.",
                    },
                ],
            },
            {
                heading: "3. Gather evidence in an afternoon",
                blocks: [
                    {
                        type: "p",
                        text: "You can learn a lot before talking to a supplier.",
                    },
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "Ask two people who don’t know the business to complete one task each on their phones, and watch without helping.",
                            "Send an enquiry through every form and time how long it takes to arrive.",
                            "Run PageSpeed Insights on your three most visited pages.",
                            "In Search Console, note which pages get clicks and which have indexing problems.",
                            "Ask whoever updates the site which jobs they avoid.",
                            "Collect the questions customers still ask that the site should answer.",
                        ],
                    },
                    {
                        type: "p",
                        text: "Put each finding next to the page where it happens. Patterns appear quickly: five complaints about one form are a repair, while the same problem on every product page is a template.",
                    },
                ],
            },
            {
                heading: "4. Appearance still counts",
                blocks: [
                    {
                        type: "p",
                        text: "An old design is not a problem by itself, but it can become one. Blurry photos, inconsistent branding and crowded pages may make an established business look less careful than it is. Ask whether customers can see the quality of your work. If not, start with better photography and clearer layouts, which often change the impression more than new effects.",
                    },
                ],
            },
            {
                heading: "5. What to include in a redesign brief",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "The problems you found and the evidence for each",
                            "What visitors should be able to do more easily",
                            "Content and features that must be kept",
                            "Who will edit the site and what they need to change",
                            "Pages and addresses that already bring business",
                            "Budget range and any fixed dates",
                        ],
                    },
                    {
                        type: "p",
                        text: "A supplier can then price solutions to named problems. It also gives you a fair way to judge the result: repeat the same tasks after launch and compare.",
                    },
                ],
            },
            {
                heading: "6. Redesign or redevelopment?",
                blocks: [
                    {
                        type: "p",
                        text: "A redesign changes layout, content and the way people move through the site. Redevelopment replaces the code or platform underneath. You may need one without the other. A good brand on a platform that blocks a new payment process needs development, while a sound platform with confusing pages needs design. Ask which one each quote is really offering.",
                    },
                ],
            },
            {
                heading: "7. Update or redesign?",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Situation",
                            "Sensible response",
                        ],
                        rows: [
                            [
                                "One page or process fails",
                                "Fix that page or process.",
                            ],
                            [
                                "Branding or copy is out of date",
                                "Refresh the content and visual details.",
                            ],
                            [
                                "Several problems share one layout",
                                "Redesign the affected templates.",
                            ],
                            [
                                "The platform blocks what you need",
                                "Plan a rebuild, and price it against workarounds.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Write down each problem, the evidence and what would show it is fixed. That list becomes your brief and stops the project turning into a change of colours.",
                    },
                ],
            },
            {
                heading: "8. Protect what already works",
                blocks: [
                    {
                        type: "p",
                        text: "A redesign can lose enquiries as well as gain them. Before work starts:",
                    },
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "List the pages that get clicks, links or enquiries.",
                            "Record current traffic, enquiries and sales so you can compare later.",
                            "Keep useful content and addresses where you can.",
                            "Plan a relevant redirect for each address you replace.",
                            "Test forms, analytics and indexing settings on launch day.",
                        ],
                    },
                    {
                        type: "p",
                        text: "Check that no setting hiding the test site from Google is carried over. Expect some movement in search after a significant change, and keep watching for a few weeks. A redesign alone does not guarantee better rankings.",
                    },
                    {
                        type: "links",
                        label: "Further reading",
                        items: [
                            {
                                label: "Google: moving a website with URL changes",
                                href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
                            },
                        ],
                    },
                    {
                        type: "links",
                        label: "Related guide",
                        items: [
                            {
                                label: "How much does a website cost in the UK in 2027?",
                                href: "/blog/how-much-does-a-website-cost-in-the-uk-in-2027/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "how-much-does-a-website-cost-in-the-uk-in-2027",
        title: "How much does a website cost in the UK in 2027?",
        excerpt:
            "Indicative planning ranges, what a quote should specify and first-year cost.",
        listingExcerpt:
            "Dashly’s indicative planning ranges, what each quote should specify and how to work out the first-year cost.",
        seoDescription:
            "How much does a website cost in the UK in 2027? Indicative planning ranges, what a quote should cover and how to compare first-year costs.",
        category: "tips-insights",
        publishedAt: "2026-05-05",
        updatedAt: "2026-12-07",
        readingMinutes: 7,
        cover: {
            tone: "accent",
            src: "/images/blog/website-cost-uk-pound-sign.webp",
            alt: "Illustration of a large pound sterling sign on an orange podium",
            width: 1600,
            height: 800,
        },
        intro: "A quote is only useful if you know what it covers. A six-page business site with final copy and no integrations can be simpler than a one-page site with online booking, payments and automated reminders. This guide gives planning ranges, explains what moves them and shows how to compare quotes fairly.",
        takeaways: [
            "Compare what quotes cover before comparing prices.",
            "The ranges here are indicative budgeting examples, not market averages or fixed quotes.",
            "Work out the first-year cost: build, 12 months of recurring costs and one-off extras.",
        ],
        sections: [
            {
                heading: "1. Planning ranges",
                blocks: [
                    {
                        type: "p",
                        text: "These are Dashly’s indicative budgeting examples, not verified UK market averages, 2027 forecasts or fixed quotes. Use them as a starting point, then ask for a scoped quote.",
                    },
                    {
                        type: "table",
                        head: [
                            "What you’re buying",
                            "Planning range",
                            "Ask the quote to specify",
                        ],
                        rows: [
                            [
                                "Landing page",
                                "£500–£1,500",
                                "One offer, who supplies the copy, form behaviour and tracking.",
                            ],
                            [
                                "Small business website",
                                "£1,000–£3,000",
                                "Which pages and layouts are included, who adds content and how your team edits it.",
                            ],
                            [
                                "Catalogue",
                                "Quote by scope",
                                "How products are imported, which filters buyers need and how enquiries identify an item.",
                            ],
                            [
                                "Online shop",
                                "£2,500–£10,000+",
                                "Products and variants, delivery rules, payment setup, test orders and handover.",
                            ],
                            [
                                "Complex custom website",
                                "£5,000–£20,000+",
                                "The workflow, exceptions, integrations and how you will decide it is ready.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "The ranges are wide because the label says little. Two “small business websites” can differ by weeks of work.",
                    },
                ],
            },
            {
                heading: "2. What moves the price",
                blocks: [
                    {
                        type: "h3",
                        text: "Layouts, not just page count",
                    },
                    {
                        type: "p",
                        text: "Twenty pages that share one layout can be less work than six that are each designed differently. Ask how many unique layouts the quote includes.",
                    },
                    {
                        type: "h3",
                        text: "Design",
                    },
                    {
                        type: "p",
                        text: "Adapting a template costs less than designing from your brand and content. A custom design earns its cost when your content or buying process does not fit ready-made layouts.",
                    },
                    {
                        type: "h3",
                        text: "Content",
                    },
                    {
                        type: "p",
                        text: "Writing, photography and product data often take longer than expected. Decide who provides them and in what format. A quote that assumes you will supply final copy is not comparable with one that includes writing it.",
                    },
                    {
                        type: "h3",
                        text: "Features and rules",
                    },
                    {
                        type: "p",
                        text: "A contact form is simple. A booking system with staff availability, deposits and cancellations is not. Every exception needs building and testing, so describe real cases: “A customer moves a group booking the day before” is more useful than “online booking”.",
                    },
                    {
                        type: "h3",
                        text: "Integrations",
                    },
                    {
                        type: "p",
                        text: "Connecting payments, accounting, stock or a CRM depends on what those systems allow. Name the exact tools. Ask what happens if the connection fails and who is told.",
                    },
                    {
                        type: "h3",
                        text: "Editing tools",
                    },
                    {
                        type: "p",
                        text: "Changing text and photos is one level. Managing products, orders, promotions and staff permissions is another. List what your team must do without a developer.",
                    },
                    {
                        type: "h3",
                        text: "SEO",
                    },
                    {
                        type: "p",
                        text: "Technical basics such as page titles, clear addresses, a sitemap, redirects and mobile layouts should be named in the build. Ongoing content and SEO work is usually a separate service, so check which one you are being offered.",
                    },
                ],
            },
            {
                heading: "3. Costs that continue after launch",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Ongoing cost",
                            "Indicative range",
                            "Check",
                        ],
                        rows: [
                            [
                                "Domain name",
                                "£10–£30 per year",
                                "The account should be in your name.",
                            ],
                            [
                                "Hosting",
                                "£10–£100+ per month",
                                "What is included, such as backups and monitoring.",
                            ],
                            [
                                "Maintenance and support",
                                "£30–£200+ per month",
                                "Response times, included hours and what is charged extra.",
                            ],
                            [
                                "Software and services",
                                "Depends on the tools",
                                "Which subscriptions are required and which are optional.",
                            ],
                            [
                                "Payment processing",
                                "Set by the provider",
                                "The fee per transaction at your typical order value.",
                            ],
                            [
                                "SEO and content",
                                "Depends on scope",
                                "What is delivered each month and how it is reported.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "These are indicative figures too. A small brochure site may sit at the low end, and some platforms bundle hosting into a subscription.",
                    },
                ],
            },
            {
                heading: "4. Work out the first-year cost",
                blocks: [
                    {
                        type: "p",
                        text: "Add the build price, 12 months of recurring costs and any one-off extras.",
                    },
                    {
                        type: "table",
                        head: [
                            "Worked example",
                            "Quote A",
                            "Quote B",
                        ],
                        rows: [
                            [
                                "Build",
                                "£1,500",
                                "£1,850",
                            ],
                            [
                                "Tools, per month",
                                "£40",
                                "£20",
                            ],
                            [
                                "Copywriting",
                                "£250 extra",
                                "Included",
                            ],
                            [
                                "First-year total",
                                "£2,230",
                                "£2,090",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Quote A looks cheaper and costs more in the first year. These numbers are an illustration, not averages or Dashly quotes. Check whether each figure includes VAT, and compare the same scope on both sides. Then look at years two and three, when only the recurring costs remain.",
                    },
                ],
            },
            {
                heading: "5. Template, website builder or custom?",
                blocks: [
                    {
                        type: "p",
                        text: "A website builder can be economical when your needs are standard and you are happy to work inside the platform. Custom development usually costs more at the start and gives more room for specialist features, integrations and editing screens.",
                    },
                    {
                        type: "p",
                        text: "Neither is cheaper by default. A builder with several paid add-ons and manual workarounds can cost more over time. A custom build can be wasted money if a standard tool already does the job. Price the tasks you need, then choose.",
                    },
                ],
            },
            {
                heading: "6. Three example scopes",
                blocks: [
                    {
                        type: "p",
                        text: "These show how the same budget words can describe different work. They are illustrations, not Dashly quotes.",
                    },
                    {
                        type: "h3",
                        text: "A tradesperson who needs enquiries",
                    },
                    {
                        type: "p",
                        text: "One service area, a handful of pages, photos of past jobs and a form that accepts pictures. The effort is mostly in clear copy and good examples. Online payment and customer accounts would add cost without helping the enquiry.",
                    },
                    {
                        type: "h3",
                        text: "A salon that takes bookings",
                    },
                    {
                        type: "p",
                        text: "Service pages, staff, prices and a connection to an established booking tool. The questions that change the quote are deposits, cancellations, which staff offer which treatments and whether appointments sync with existing calendars.",
                    },
                    {
                        type: "h3",
                        text: "A small shop",
                    },
                    {
                        type: "p",
                        text: "A modest range with variants, card payment, two delivery options and order emails. Cost rises with the number of product types, messy source data, promotion rules and anything that must stay in step with stock elsewhere.",
                    },
                    {
                        type: "p",
                        text: "In each case, writing down the awkward rules early does more for the accuracy of a quote than counting pages.",
                    },
                ],
            },
            {
                heading: "7. What happens during a build",
                blocks: [
                    {
                        type: "p",
                        text: "Knowing the stages helps you see what you are paying for.",
                    },
                    {
                        type: "table",
                        head: [
                            "Stage",
                            "You should receive",
                            "Your part",
                        ],
                        rows: [
                            [
                                "Scope",
                                "A written list of pages, features and exclusions",
                                "Describe real tasks and approve the list.",
                            ],
                            [
                                "Design",
                                "Layouts for the main page types",
                                "Give feedback using your actual content.",
                            ],
                            [
                                "Build",
                                "A private preview that you can try",
                                "Supply copy, photos, data and access.",
                            ],
                            [
                                "Testing",
                                "Checks on phones, forms, payments and emails",
                                "Try your own awkward cases.",
                            ],
                            [
                                "Launch",
                                "Live site, redirects and analytics",
                                "Confirm that enquiries and orders arrive.",
                            ],
                            [
                                "Handover",
                                "Accounts, editing guidance and support terms",
                                "Check you can sign in and make changes.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Timelines depend heavily on how quickly content and decisions arrive. Ask for the dates by which the supplier needs things from you.",
                    },
                ],
            },
            {
                heading: "8. Redesigning an existing site",
                blocks: [
                    {
                        type: "p",
                        text: "A redesign is not automatically cheaper than a new site. Existing content, addresses and integrations need checking and moving. Ask whether the quote includes an inventory of current pages, redirects, data transfer and a comparison of traffic after launch.",
                    },
                ],
            },
            {
                heading: "9. Questions about payment and change",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "How much is due at the start, and what triggers later payments?",
                            "How long is the quote valid?",
                            "What counts as a change, and how is it priced and approved?",
                            "What happens if content from your side is late?",
                            "How are faults found after launch handled, and for how long?",
                            "What do you receive if the project stops halfway?",
                        ],
                    },
                    {
                        type: "p",
                        text: "Clear answers protect both sides, whatever the price.",
                    },
                ],
            },
            {
                heading: "10. Is the price worth it?",
                blocks: [
                    {
                        type: "p",
                        text: "Compare the cost with what the website is meant to change. If it should bring enquiries, estimate what one good customer is worth and how many extra you would need to recover the cost. If it should save time, count the hours spent today on calls, quoting or re-entering orders.",
                    },
                    {
                        type: "p",
                        text: "Treat the answer as a test, not a forecast: a website cannot promise sales. But if you cannot name any result that would justify the price, reduce the scope until you can.",
                    },
                ],
            },
            {
                heading: "11. Where to save, and where not to",
                blocks: [
                    {
                        type: "p",
                        text: "Reasonable ways to reduce the price:",
                    },
                    {
                        type: "list",
                        items: [
                            "Launch with the pages that bring enquiries or sales, and add the rest later",
                            "Reuse one layout for similar pages",
                            "Use an established booking or payment tool instead of building one",
                            "Prepare copy, photos and product data yourself, if you will finish them on time",
                        ],
                    },
                    {
                        type: "p",
                        text: "Be careful about cutting testing, mobile layouts, redirects from old addresses or a proper handover. Problems there tend to cost more to repair than they saved.",
                    },
                ],
            },
            {
                heading: "12. How to get a quote you can compare",
                blocks: [
                    {
                        type: "p",
                        text: "Send every supplier the same information:",
                    },
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "The main thing visitors need to do.",
                            "The pages or products you expect at launch.",
                            "Two reference sites, with what you like about them.",
                            "The tools you already use.",
                            "Who supplies copy, photos and data.",
                            "Your budget range and any fixed date.",
                        ],
                    },
                    {
                        type: "p",
                        text: "Ask for an essentials price with optional features listed separately, plus recurring costs. Ask what is excluded, how changes are priced, how many rounds of feedback are included, when payments are due, and who owns the domain, content, code and accounts if you stop working together.",
                    },
                ],
            },
            {
                heading: "13. Warning signs in a quote",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "One total with no list of what is delivered",
                            "No mention of testing, handover or what happens after launch",
                            "Guaranteed Google rankings",
                            "Hosting or domain held in the supplier’s name with no explanation",
                            "A price that changes with no written process for agreeing it",
                        ],
                    },
                    {
                        type: "p",
                        text: "A vague quote is not automatically a bad one. Ask the questions and see whether the answers are specific.",
                    },
                    {
                        type: "links",
                        label: "Related guide",
                        items: [
                            {
                                label: "How much does a custom e-commerce website cost in the UK?",
                                href: "/blog/how-much-does-a-custom-e-commerce-website-cost-in-the-uk/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "template-or-custom-when-a-uk-wholesaler-outgrows-shopify-themes",
        title:
            "Template or custom: when a UK wholesaler outgrows Shopify themes",
        excerpt:
            "If staff re-enter wholesale orders, find out why before replacing the theme.",
        listingExcerpt:
            "If staff re-enter wholesale orders, the theme may not be the cause. Where to look for each problem and how to prove a fix works.",
        seoDescription:
            "Template or custom for UK wholesalers: trace trade pricing, pack size, order and search problems before pricing replacement software.",
        category: "ecommerce",
        publishedAt: "2026-04-09",
        updatedAt: "2026-12-07",
        readingMinutes: 3,
        cover: {
            tone: "accent",
            src: "/images/blog/wholesaler-online-order-card-laptop.webp",
            alt: "Hands holding a payment card while placing an order in an online shop on a laptop",
            width: 1600,
            height: 800,
        },
        intro: "If staff re-enter every wholesale order, find out why before replacing anything. The theme controls what buyers see. It may not be why their price is wrong or why the warehouse receives the order late. Ask staff to walk you through the last three trade orders, including one that needed a correction.",
        takeaways: [
            "The theme may not be why prices are wrong or orders arrive late.",
            "Trace each problem to its source and define what proves it is fixed.",
            "Record how often it happens and what it costs before pricing replacement software.",
        ],
        sections: [
            {
                heading: "1. Theme, platform, data or process?",
                blocks: [
                    {
                        type: "p",
                        text: "These get blamed on each other, and each has a different fix.",
                    },
                    {
                        type: "table",
                        head: [
                            "Layer",
                            "What it controls",
                            "Typical symptom",
                        ],
                        rows: [
                            [
                                "Theme",
                                "Layout, navigation and how information is shown",
                                "Buyers can’t see pack sizes or reorder easily.",
                            ],
                            [
                                "Platform and plan",
                                "Accounts, catalogues, pricing and checkout rules",
                                "A rule you need isn’t available.",
                            ],
                            [
                                "Product data",
                                "SKUs, units, attributes and stock",
                                "Search misses items or case sizes are wrong.",
                            ],
                            [
                                "Integrations and process",
                                "What happens after an order",
                                "Staff copy orders into another system.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "A new theme fixes only the first row.",
                    },
                ],
            },
            {
                heading: "2. Where to look for each problem",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Problem",
                            "First place to look",
                            "Proof that a fix works",
                        ],
                        rows: [
                            [
                                "Trade buyers see retail prices",
                                "Customer accounts, catalogue assignment and sign-in",
                                "Two test buyers see only their intended products and prices.",
                            ],
                            [
                                "Buyers order the wrong pack size",
                                "Product data, quantity increments and minimums",
                                "Valid case multiples work and invalid ones are explained.",
                            ],
                            [
                                "Staff copy orders elsewhere",
                                "The export or integration",
                                "An order reaches the right queue with SKU, units and customer details intact.",
                            ],
                            [
                                "Buyers can’t find a product",
                                "Attributes, search settings and navigation",
                                "A buyer finds it by SKU or specification without calling.",
                            ],
                            [
                                "Reorders arrive by email",
                                "Account history and reorder options",
                                "A returning buyer repeats an order and sees current price and stock.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Shopify documents B2B catalogues and quantity rules, but what is available depends on the plan and setup. Test the rules in a test environment before pricing replacement software.",
                    },
                ],
            },
            {
                heading: "3. Work out what the workaround costs",
                blocks: [
                    {
                        type: "p",
                        text: "Count what you can see and what you can’t:",
                    },
                    {
                        type: "list",
                        items: [
                            "App subscriptions used only to get round a limit",
                            "Time spent re-entering or correcting orders",
                            "Credits, returns and deliveries caused by errors",
                            "Delays in quoting or confirming stock",
                        ],
                    },
                    {
                        type: "p",
                        text: "If staff spend 15 minutes fixing each of 20 orders a week, that is five hours of work. Multiply by what those hours cost you. Record frequency too: a rare awkward case may be cheaper to handle by hand than to build.",
                    },
                ],
            },
            {
                heading: "4. Three ways forward",
                blocks: [
                    {
                        type: "h3",
                        text: "Tidy the current shop",
                    },
                    {
                        type: "p",
                        text: "Remove unused apps, clean product data, use the platform’s own trade features and adjust the theme. This is the cheapest test and may solve most of the problem.",
                    },
                    {
                        type: "h3",
                        text: "Keep checkout, rebuild the catalogue experience",
                    },
                    {
                        type: "p",
                        text: "If buyers struggle to browse, compare or reorder but orders process well, a custom storefront or custom trade pages can change what they see while keeping the order system. Check that accounts, prices and tracking still behave.",
                    },
                    {
                        type: "h3",
                        text: "Build custom",
                    },
                    {
                        type: "p",
                        text: "Consider this when pricing, approvals or ordering rules are central to how you win business and cannot be supported reliably. Include migration, integrations, security, support and the cost of future changes.",
                    },
                ],
            },
            {
                heading: "5. Test with real orders before deciding",
                blocks: [
                    {
                        type: "p",
                        text: "Choose three buyers with different needs: for example a new account, a regular with agreed prices and one who orders in mixed cases. For each, try signing in, finding products, ordering, changing the order and receiving an invoice. Include an item that is out of stock.",
                    },
                    {
                        type: "p",
                        text: "Run the same scripts against any proposed solution. Ask who maintains each rule: if only a developer can change a price list, you have moved the bottleneck rather than removed it.",
                    },
                ],
            },
            {
                heading: "6. Roll out in stages",
                blocks: [
                    {
                        type: "p",
                        text: "Start with the problem that costs most. Pilot it with a few willing trade customers, keep the old ordering route available and compare errors and staff time before and after. Widen it once the numbers and the people using it agree.",
                    },
                    {
                        type: "links",
                        label: "Further reading",
                        items: [
                            {
                                label: "Shopify: B2B features by plan",
                                href: "https://help.shopify.com/en/manual/b2b/getting-started/plan-features",
                            },
                            {
                                label: "Shopify: quantity rules and volume pricing",
                                href: "https://help.shopify.com/en/manual/b2b/catalogs/quantity-pricing",
                            },
                        ],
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
                    {
                        type: "links",
                        label: "Related guide",
                        items: [
                            {
                                label: "Behind the build: structuring a large product catalogue for search",
                                href: "/blog/behind-the-build-structuring-a-large-product-catalogue-for-search/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "how-much-does-a-custom-e-commerce-website-cost-in-the-uk",
        title: "How much does a custom e-commerce website cost in the UK?",
        excerpt:
            "Ask what orders the shop must handle, then compare quotes line by line.",
        listingExcerpt:
            "What drives the cost of an online shop, what to put in a request for a quote and how to compare two quotes fairly.",
        seoDescription:
            "How much does a custom e-commerce website cost in the UK? The main cost drivers, what to put in a quote request and how to compare quotes.",
        category: "ecommerce",
        publishedAt: "2026-02-26",
        updatedAt: "2026-12-07",
        readingMinutes: 3,
        cover: {
            tone: "paper",
            src: "/images/blog/custom-ecommerce-website-cost-uk.webp",
            alt: "Illustration of an online store window with a shopping cart and bag",
            width: 1600,
            height: 800,
        },
        intro: "Rather than asking what an online shop costs, ask what orders it must handle. A store with 60 simple products and one delivery rule is not the same project as one with custom bundles, stock in several places and trade customers on different prices. Both may look similar on the homepage.",
        takeaways: [
            "Ask what orders the shop must handle, not only what it should look like.",
            "If two quotes differ, check what is missing from the cheaper one.",
            "Separate launch essentials, optional features and recurring costs.",
        ],
        sections: [
            {
                heading: "1. A starting range",
                blocks: [
                    {
                        type: "p",
                        text: "Our wider guide uses £2,500–£10,000+ as an indicative planning range for online shops. It is not a market average or a fixed quote. Bespoke integrations, migration or a complex promotion engine can take a build well beyond it.",
                    },
                ],
            },
            {
                heading: "2. Where the work tends to sit",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Cost driver",
                            "What to put in the request for a quote",
                        ],
                        rows: [
                            [
                                "Product data",
                                "Number of products and variants, the most complex examples and whether data needs cleaning or importing",
                            ],
                            [
                                "Promotions and pricing",
                                "Two or three real rules: what combines, which products qualify, rounding and refunds",
                            ],
                            [
                                "Checkout and delivery",
                                "Payment methods, delivery zones, collection, tax and any extra information you collect",
                            ],
                            [
                                "Stock and fulfilment",
                                "Where stock is updated, how often it changes and what happens when it runs out",
                            ],
                            [
                                "Integrations",
                                "Names of accounting, courier, warehouse or CRM tools and what should pass between them",
                            ],
                            [
                                "Admin",
                                "Routine tasks, who does them and what each person may change",
                            ],
                            [
                                "Migration",
                                "Data and addresses to keep, a test import and who signs off",
                            ],
                            [
                                "After launch",
                                "Hosting, monitoring, support hours, maintenance and separate charges",
                            ],
                        ],
                    },
                ],
            },
            {
                heading: "3. Describe rules, not feature names",
                blocks: [
                    {
                        type: "p",
                        text: "“Discounts” could mean one code or a dozen rules that interact. Write them as cases:",
                    },
                    {
                        type: "list",
                        items: [
                            "A customer buys three, one is free, and then returns one",
                            "A voucher is used on an order that already has a bundle price",
                            "A trade customer orders below the minimum quantity",
                            "An item sells out while it is in someone’s basket",
                        ],
                    },
                    {
                        type: "p",
                        text: "A supplier can price a case. They can only guess at a heading. For SoWhite, for example, a product finder quiz and custom promotion rules were separate pieces of work from the catalogue and checkout.",
                    },
                ],
            },
            {
                heading: "4. Compare quotes line by line",
                blocks: [
                    {
                        type: "p",
                        text: "If two quotes differ by £1,200, find out what is missing before calling one cheaper. One may cover importing products but not mapping redirects or testing order emails.",
                    },
                    {
                        type: "table",
                        head: [
                            "Question",
                            "Why it matters",
                        ],
                        rows: [
                            [
                                "What is included and excluded?",
                                "Gaps become extra charges.",
                            ],
                            [
                                "How is testing done?",
                                "Payment and order errors cost money and trust.",
                            ],
                            [
                                "How are changes priced?",
                                "Scope usually changes once people see it working.",
                            ],
                            [
                                "Who owns code, accounts and data?",
                                "It affects whether you can change supplier.",
                            ],
                            [
                                "What happens after launch?",
                                "Faults need a named person and a response time.",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Ask each quote to separate essentials for launch, optional features and recurring costs.",
                    },
                ],
            },
            {
                heading: "5. Don’t forget running costs",
                blocks: [
                    {
                        type: "p",
                        text: "Budget for hosting, domain, payment fees, email and other services, security updates, support and improvements. Add the time your own team will spend on product data and orders. A lower build price with expensive monthly tools can cost more over three years.",
                    },
                ],
            },
            {
                heading: "6. Build in phases",
                blocks: [
                    {
                        type: "p",
                        text: "Launch what is needed to find a product, see the right price, pay and fulfil the order. Postpone features that do not affect those steps, such as a quiz or loyalty scheme, unless your launch depends on them.",
                    },
                    {
                        type: "p",
                        text: "Tell the developer what may come later, so the data does not have to be rebuilt to support it.",
                    },
                ],
            },
            {
                heading: "7. Before you sign off",
                blocks: [
                    {
                        type: "p",
                        text: "Ask for a demonstration of your trickiest order from product page to refund, including the emails and what staff see. Check it on a phone. Agree who is responsible if a payment succeeds but the order does not arrive.",
                    },
                    {
                        type: "links",
                        label: "Further reading",
                        items: [
                            {
                                label: "See the SoWhite shop",
                                href: "https://sowhite.com.ua/",
                            },
                        ],
                    },
                    {
                        type: "links",
                        label: "Related guide",
                        items: [
                            {
                                label: "Shopify vs custom e-commerce websites: which is right for your business?",
                                href: "/blog/shopify-vs-custom-e-commerce-websites-which-is-right-for-your-business/",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "why-site-speed-is-a-sales-feature-for-product-businesses",
        title: "Why site speed is a sales feature for product businesses",
        excerpt:
            "Test the page where buyers decide, not just the homepage.",
        listingExcerpt:
            "Start with the page where someone makes a purchase decision, reproduce the slow step on a phone and retest it properly.",
        seoDescription:
            "Why site speed matters for product businesses: what shoppers notice, where to look and how to retest the pages where buyers decide.",
        category: "web-development",
        publishedAt: "2026-02-04",
        updatedAt: "2026-12-07",
        readingMinutes: 2,
        cover: {
            tone: "accent",
            src: "/images/blog/site-speed-analytics-laptop.webp",
            alt: "Laptop screen showing a website analytics dashboard with live visitors and pageviews",
            width: 1600,
            height: 800,
        },
        intro: "A homepage speed score says little about what happens when a customer filters 300 products or adds a bundle to their basket. Buyers who already know what they want use those steps repeatedly. Start with the page where someone makes a purchase decision, then reproduce the slow step on a phone.",
        takeaways: [
            "Test the page where someone decides to buy, not just the homepage.",
            "Reproduce the slow step on a phone and change one thing at a time.",
            "A better speed score alone is not proof of more sales.",
        ],
        sections: [
            {
                heading: "1. What shoppers notice",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "What they notice",
                            "Where to look",
                            "A useful retest",
                        ],
                        rows: [
                            [
                                "The main image or heading appears late",
                                "Largest Contentful Paint (LCP) and the element the test identifies",
                                "Several comparable mobile tests of the same address",
                            ],
                            [
                                "A filter or basket button feels unresponsive",
                                "Interaction to Next Paint (INP) and a browser trace of the action",
                                "The same action with the same category or basket",
                            ],
                            [
                                "Buttons move while the page loads",
                                "Cumulative Layout Shift (CLS): images or banners without reserved space",
                                "Reload and watch whether the button stays put",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Google treats LCP of 2.5 seconds or less, INP of 200 milliseconds or less and CLS of 0.1 or less as good. These are targets for real visits, not a promise about sales.",
                    },
                ],
            },
            {
                heading: "2. Common causes",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "Product images far larger than they are shown",
                            "Apps and tracking scripts loading on every page",
                            "Filters that rebuild the whole catalogue after each click",
                            "Slow server responses for search or stock",
                        ],
                    },
                    {
                        type: "p",
                        text: "Remove or delay what a page does not need before considering a rebuild.",
                    },
                ],
            },
            {
                heading: "3. Read the test correctly",
                blocks: [
                    {
                        type: "p",
                        text: "PageSpeed Insights can show both a simulated test and data from real users. Use the simulated run to reproduce and diagnose a problem. Use real-user data, where available, to see how visitors experience the page over time. It reflects a rolling period, so a fix will not show at once. If there is no data for the page, don’t treat a single run as typical.",
                    },
                ],
            },
            {
                heading: "4. Fix, retest, record",
                blocks: [
                    {
                        type: "p",
                        text: "Change one thing at a time and note the date, page and result. For a shop with enough traffic, check whether more buyers complete the affected step afterwards. A better score alone is not proof of more sales.",
                    },
                    {
                        type: "links",
                        label: "Further reading",
                        items: [
                            {
                                label: "Google: how PageSpeed Insights works",
                                href: "https://developers.google.com/speed/docs/insights/v5/about",
                            },
                        ],
                    },
                ],
            },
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
        title:
            "Behind the build: structuring a large product catalogue for search",
        excerpt:
            "Which parts of a catalogue deserve their own page, and which should stay filters.",
        listingExcerpt:
            "Categories, product attributes, selected landing pages and temporary filters: which deserve a search page and how to plan one category.",
        seoDescription:
            "How to structure a large product catalogue for search: categories, attributes, selected landing pages and filters, planned one category at a time.",
        category: "seo",
        publishedAt: "2025-12-10",
        updatedAt: "2026-12-07",
        readingMinutes: 3,
        cover: {
            tone: "accent",
            src: "/images/blog/how-to-rank-higher-on-google-illustration.webp",
            alt: "Illustration of a magnifying glass revealing a growing chart",
            width: 1600,
            height: 800,
        },
        intro: "Imagine you sell hundreds of light fittings. “Wall lights” makes sense as a category. Finish, size and suitability for different environments work best as product fields unless there is a clear reason for a dedicated page. If every combination gets its own search page, you create more addresses without creating more useful answers.",
        takeaways: [
            "Keep details such as finish and size as product fields unless a dedicated page is justified.",
            "Not every filter combination should become a search landing page.",
            "Plan one category end to end, with standard fields, before expanding.",
        ],
        sections: [
            {
                heading: "1. Four layers of a catalogue",
                blocks: [
                    {
                        type: "table",
                        head: [
                            "Layer",
                            "Lighting example",
                            "What to do with it",
                        ],
                        rows: [
                            [
                                "Main category",
                                "Wall lights",
                                "Make it navigable, explain who it is for and link to its products.",
                            ],
                            [
                                "Product attribute",
                                "Finish, dimensions or SKU",
                                "Use one field and value format so search and filters stay reliable.",
                            ],
                            [
                                "Selected landing page",
                                "Brass wall lights",
                                "Create it only if the range and buyer intent justify it.",
                            ],
                            [
                                "Temporary filter",
                                "Brass + price range + sorting",
                                "Help the shopper, without treating it as a Google landing page.",
                            ],
                        ],
                    },
                ],
            },
            {
                heading: "2. Fix the data model first",
                blocks: [
                    {
                        type: "p",
                        text: "Decide which fields every product has and which belong to particular categories. For each, set the allowed values and units.",
                    },
                    {
                        type: "table",
                        head: [
                            "Field",
                            "Inconsistent",
                            "Consistent",
                        ],
                        rows: [
                            [
                                "Finish",
                                "Brass, brass effect, BRS",
                                "A fixed list that separates brass from brass effect",
                            ],
                            [
                                "Width",
                                "20cm, 200 mm, 0.2m",
                                "One unit, stored as a number",
                            ],
                            [
                                "Colour temperature",
                                "Warm, warm white, 3000K",
                                "A number in kelvin plus one display label",
                            ],
                            [
                                "Product code",
                                "Typed into the description",
                                "Its own searchable field",
                            ],
                        ],
                    },
                    {
                        type: "p",
                        text: "Free text feels quick when adding one product and breaks filters across hundreds. Name one place where each value is edited, so a correction reaches the listing, product page and downloads together.",
                    },
                ],
            },
            {
                heading: "3. Keep categories shallow and meaningful",
                blocks: [
                    {
                        type: "p",
                        text: "A category should match how buyers think about the range. If two branches differ only by colour or size, that difference is probably an attribute. Decide where a product lives when it could fit two categories, and give it one main address while listing it in both if useful.",
                    },
                ],
            },
            {
                heading: "4. Decide which filtered pages deserve to rank",
                blocks: [
                    {
                        type: "p",
                        text: "A dedicated page is worth considering when all of these are true:",
                    },
                    {
                        type: "list",
                        items: [
                            "People search for that combination",
                            "You stock enough relevant products",
                            "The page can say something useful about choosing within that range",
                            "It will still make sense in six months",
                        ],
                    },
                    {
                        type: "p",
                        text: "“Brass wall lights” may pass. “Brass wall lights under £40 sorted by newest” will not. Give selected pages readable, stable addresses, their own title and introduction and links from the parent category.",
                    },
                ],
            },
            {
                heading: "5. Control crawling and indexing",
                blocks: [
                    {
                        type: "p",
                        text: "Filters can produce an enormous number of addresses. Decide the rules before launch:",
                    },
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "Which addresses should be indexed.",
                            "Which filter addresses should not be crawled at all.",
                            "Which near-duplicates should point to a main version with a canonical tag.",
                            "What an empty filter result returns.",
                        ],
                    },
                    {
                        type: "p",
                        text: "These tools do different jobs. Robots.txt controls crawling, noindex keeps a crawled page out of results and a canonical tag is a hint about the preferred version. Customers can still use a filter whose result is not a search page.",
                    },
                ],
            },
            {
                heading: "6. Links, sitemap and discontinued products",
                blocks: [
                    {
                        type: "p",
                        text: "Important categories and products should be reachable through ordinary links, not only through the search box. List the pages you want indexed in the sitemap.",
                    },
                    {
                        type: "p",
                        text: "Plan what happens when products change. Keep a temporarily unavailable product online and say so. For a discontinued one, redirect to a close replacement if there is a real one. Otherwise let the page return “not found” rather than sending everyone to the homepage.",
                    },
                ],
            },
            {
                heading: "7. Plan one category end to end",
                blocks: [
                    {
                        type: "p",
                        text: "Take ten varied products and enter them in a sample spreadsheet with standard fields. Ask a colleague to add an eleventh without inventing a new spelling or value. Then check that search finds each one by code and name, that filters return the right items and that the addresses you intend to index are consistent.",
                    },
                    {
                        type: "p",
                        text: "Only then apply the structure to the rest. Afterwards, review failed searches and Search Console from time to time: they show which names buyers use and which pages are earning visits.",
                    },
                    {
                        type: "links",
                        label: "Further reading",
                        items: [
                            {
                                label: "Google: managing filter URLs",
                                href: "https://developers.google.com/crawling/docs/faceted-navigation",
                            },
                            {
                                label: "Google: crawlable internal links",
                                href: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
                            },
                        ],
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
