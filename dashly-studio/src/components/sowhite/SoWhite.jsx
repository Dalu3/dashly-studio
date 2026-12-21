import Device from "./Device";
import { screenUrl } from "./screenUrl";
import { useRef, useState } from "react";
import { TextArrowAction } from "../ui/TextArrowAction";
import "../../styles/tokens/sowhite.css";
import s from "./SoWhite.module.css";

const screens = {
    mobileShop: ["Electric toothbrush catalogue with mobile sorting and filter controls", 390, 844],
    detail: ["Deep S30 with the flosser kit selected on mobile", 390, 844],
    mobileCheckout: ["Guest checkout with a collapsible order summary and carrier selection", 390, 844],
    product: ["Deep S30 gallery, kit options, prices and instalment choices"],
    resultMore: [
        "A recommended whitening product with a reason for its inclusion and an editable selection",
        390,
        844,
    ],
    result: ["SoWhite’s suggested routine after completing the quiz", 390, 844],
    offer: ["Three brushes in the basket with the third for one hryvnia and free delivery", 540, 900],
    pending: ["Test order awaiting payment with an option to try again", 1440, 1000],
    paid: ["Confirmed test order with instructions and delivery stages", 1440, 1000],
    reviews: ["Review moderation queue filtered to entries awaiting approval", 1440, 650],
    hero: ["The SoWhite homepage with its care finder and product range", 1440, 800],
    phone: ["Mobile homepage with a direct route into the quiz", 390, 780],
    brand: ["Brand introduction and whitening range"],
    trade: ["Partnership page for dentists and retailers"],
    journal: ["SoWhite journal with a link to the featured product"],
    shop: ["Electric toothbrush category with filters and product photography"],
    sort: ["Catalogue menu showing both price sort orders"],
    sets: ["Care kits with promotional badges"],
    cards: ["Brushes and replacement heads with ratings, kit options and prices"],
    saved: ["The filled mint heart marks the Deep S30 as a favourite"],
    brush: ["Deep S30 kit selector with price and add to basket button", 650, 540],
    search: ["Search suggestions for Deep including brushes and compatible heads", 770, 490],
    compare: ["SoWhite’s editorial comparison of the Deep S30 with other electric brushes", 1220, 730],
    basket: ["Basket drawer with quantity, savings and checkout controls", 540, 900],
    checkout: ["Guest checkout with contact, delivery, payment and order summary", 1440, 1000],
    menu: ["Expanded mobile navigation and quiz shortcut", 390, 844],
    routine: ["First quiz step asking about care goals", 390, 844],
    quiz2: ["Follow-up question about sensitivity", 390, 844],
    options: ["Mobile kit selection and instalment options", 390, 844],
    filters: ["Mobile filter drawer with purpose, stock and price controls", 390, 844],
    dashboard: ["Strapi dashboard with recently edited and published categories", 1440, 510],
    editor: ["Product editor with category, visibility and discount controls", 1110, 685],
    sale: ["Campaign editor with dates, countdown and badge controls", 1110, 610],
    article: ["Article editor with title, publishing date and reading time", 1440, 680],
};

const discovery = [
    [
        "Browse",
        "shop",
        "One product can sit in several categories. A replacement head can appear alongside the brush it fits and in accessories, while the team maintains a single product record.",
    ],
    [
        "Favourites",
        "saved",
        "A tap on the heart saves the item in this browser. Customers can return to a shortlist without creating an account.",
    ],
    [
        "Sort",
        "sort",
        "The team sets the default order to bring selected products forward. Shoppers can switch to price order and share a filtered selection through its URL.",
    ],
    [
        "Offers",
        "sets",
        "Discounted sets have a dedicated route within the catalogue. A campaign can link straight to eligible kits without creating a second list of products to maintain.",
    ],
];

const operations = [
    [
        "Products",
        "editor",
        "Editors set prices, add-ons, categories, search terms and visibility. Option combinations can carry their own imagery and stock code. Validation flags incomplete combinations before they reach shoppers.",
    ],
    [
        "Campaigns",
        "sale",
        "Merchandisers schedule sale prices and choose whether to show a badge or countdown. The system records the previous values so regular pricing can return when the campaign ends. Separate rules govern gifts, coupons and basket suggestions.",
    ],
    [
        "Reviews",
        "reviews",
        "Moderators can approve a review, reject it with a reason or reopen a decision. The history stays with the review.",
    ],
    [
        "Publishing",
        "article",
        "Editors assemble articles from text, images, tables and related products. They can update delivery guidance, FAQs and policy documents in the same workspace.",
    ],
];

function Screen({ name, eager = false, device }) {
    const dialog = useRef(null);
    const [alt, width = 1440, height = 900] = screens[name];
    const src = screenUrl(name);
    const [opened, setOpened] = useState(false);
    const [zoom, setZoom] = useState(false);
    return (
        <div className={device ? s.screen + " " + s.deviceScreen : s.screen}>
            <button
                type="button"
                aria-label={`Enlarge: ${alt}`}
                onClick={() => {
                    setOpened(true);
                    setZoom(false);
                    dialog.current.showModal();
                }}
            >
                <img {...{ src, alt, width, height }} loading={eager ? "eager" : "lazy"} decoding="async" />
            </button>
            {device && <Device name={name} device={device} />}
            <dialog
                ref={dialog}
                aria-label={alt}
                onClick={(event) => {
                    if (event.target === dialog.current) dialog.current.close();
                }}
            >
                <form method="dialog">
                    <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
                        {zoom ? "Fit to screen" : "Actual size"}
                    </button>
                    <button>Close</button>
                </form>
                {opened && <img className={zoom ? s.zoom : undefined} {...{ src, alt, width, height }} />}
            </dialog>
        </div>
    );
}

function Explorer({ items, label }) {
    const [index, setIndex] = useState(0);
    const [, name] = items[index];
    return (
        <div className={s.explorer}>
            <div>
                <div className={s.controls} role="group" aria-label={label}>
                    {items.map(([title], i) => (
                        <button
                            key={title}
                            type="button"
                            aria-pressed={i === index}
                            onClick={() => setIndex(i)}
                        >
                            {title}
                        </button>
                    ))}
                </div>
                <div className={s.descriptions} aria-live="polite">
                    {items.map(([title, , copy], i) => (
                        <p key={title} aria-hidden={i !== index}>
                            {copy}
                        </p>
                    ))}
                </div>
            </div>
            <div className={s.stage}>
                <Screen key={name} name={name} />
            </div>
        </div>
    );
}

const gallery = [
    ["brand", "Introducing the brand"],
    ["sets", "Exploring care kits"],
    ["trade", "Partnerships with dentists and retailers"],
];

function ProjectGallery() {
    const [index, setIndex] = useState(0);
    const [name, caption] = gallery[index];
    return (
        <figure className={s.gallery}>
            <Screen name={name} />
            <figcaption>
                <span aria-live="polite">{index + 1} / {gallery.length} · {caption}</span>
                <div className={s.controls}>
                    <button type="button" onClick={() => setIndex((index + gallery.length - 1) % gallery.length)}>Previous</button>
                    <button type="button" onClick={() => setIndex((index + 1) % gallery.length)}>Next</button>
                </div>
            </figcaption>
        </figure>
    );
}

function Showcase({ desktop, mobile, eager }) {
    const [animate, setAnimate] = useState(false);
    return (
        <>
            <div className={s.showcase}>
                <div className={s.browser}>
                    <Screen device={animate && "laptop"} name={desktop} eager={eager} />
                </div>
                <div className={s.device}>
                    <Screen device={animate && "phone"} name={mobile} eager={eager} />
                </div>
            </div>
            <div className={s.play}>
                <TextArrowAction
                    as="button"
                    type="button"
                    aria-pressed={animate}
                    onClick={() => setAnimate(!animate)}
                >
                    {animate ? "Show still images" : "Play device preview"}
                </TextArrowAction>
            </div>
        </>
    );
}

const purchase = [
    [
        "Checkout",
        "checkout",
        "Customers can check out as guests. Contact details, delivery, promo codes and payment choices sit alongside the order summary. The server checks availability, prices and offers again before accepting the order.",
    ],
    [
        "Payment",
        "pending",
        "Eligible orders can use WayForPay’s hosted card payment or instalments. If payment is interrupted, the customer can return to the same order and try again. Repeat submissions carry the same reference to guard against duplicate orders.",
    ],
    [
        "Confirmation",
        "paid",
        "The branded receipt shows the current payment status and what happens next. Eligible orders link to care instructions and can be reordered without finding every product again.",
    ],
];

const facts = [
    ["Client", "SoWhite"],
    ["Industry", "Health, beauty & personal care"],
    ["Market", "Ukraine"],
    ["Project type", "Custom e-commerce"],
    ["Services", "Web design, development, CMS & integrations"],
    ["Platform", "Custom-built"],
];
const integrations = [
    [
        "Commerce",
        "SalesDrive",
        "Exchanges order details, payment status and stock data through the commerce service.",
    ],
    ["Payments", "WayForPay", "Hosts online payment and returns the customer to their order."],
    ["Support", "Telegram", "Connects shoppers to support and product guidance."],
    ["Email", "Resend", "Handles configured enquiries and verification codes for private offers."],
    ["Media", "Bunny CDN & Stream", "Delivers images and streams video for product pages and reviews."],
    ["Measurement", "Google Tag Manager", "Passes shopping events to configured analytics tags."],
    [
        "Product listings",
        "Google Merchant",
        "Receives a product feed with pricing and availability when connected.",
    ],
    [
        "Marketing",
        "Meta Pixel",
        "Sends browser events for product views, checkout and purchases when enabled.",
    ],
];

function Facts({ rows }) {
    return (
        <dl className={s.facts}>
            {rows.map(([label, value]) => (
                <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                </div>
            ))}
        </dl>
    );
}

function Strip({ items, label }) {
    return (
        <div className={s.strip} role="region" aria-label={label} tabIndex={0}>
            {items.map(([name, title]) => (
                <figure key={name}>
                    <Screen name={name} />
                    <figcaption>{title}</figcaption>
                </figure>
            ))}
        </div>
    );
}

function Section({ children, tone = s.light }) {
    return (
        <section className={tone}>
            <div className={s.wrap}>{children}</div>
        </section>
    );
}

export default function SoWhite() {
    return (
        <main id="main-content" tabIndex={-1} lang="en-GB" data-case="sowhite" className={s.page}>
            <Section tone={s.hero}>
                <nav className={s.projectNav} aria-label="Project links">
                    <a href="/#work">Back to work</a>
                    <TextArrowAction href="https://sowhite.com.ua/">Visit live website</TextArrowAction>
                </nav>
                <div className={s.intro}>
                    <div className={`hero-copy__message ${s.heroMessage}`}>
                        <h1>SoWhite</h1>
                        <p>A bespoke e-commerce platform that helps people build a personal oral care routine.</p>
                    </div>
                    <ul className={s.services} aria-label="Project services">
                        {["UX & UI design", "E-commerce", "Frontend", "Backend", "CMS", "Integrations"].map(service => (
                            <li key={service}>{service}</li>
                        ))}
                    </ul>
                </div>
                <Showcase desktop="hero" mobile="phone" eager />
            </Section>

            <Section tone={s.about}>
                <h2>About the project</h2>
                <p>
                    SoWhite is a Ukrainian oral care brand. Its customers might need a replacement brush
                    head, a whitening kit or advice on where to start. We built a shop that helps them
                    make that choice and gives the team one place to manage products, offers and guides.
                </p>
                <Facts rows={facts} />
            </Section>

            <Section tone={s.story}>
                <div className={s.chapter}>
                    <h2>Starting point</h2>
                    <div>
                        <p>
                            Two people searching for the same sonic toothbrush can have different questions.
                            One wants to know which model suits sensitive teeth. The other needs to know
                            whether a replacement head will fit the brush they already own.
                        </p>
                        <ul>
                            <li>Make compatibility clear before a customer adds anything to the basket.</li>
                            <li>Guide shoppers from a care goal to a suitable combination of products.</li>
                            <li>Keep prices and offers accurate when the contents of a kit change.</li>
                        </ul>
                    </div>
                </div>
                <div className={s.chapter}>
                    <h2>Execution</h2>
                    <p>
                        We connected the catalogue and care quiz to the same product records. A stock code
                        follows each selection through to checkout. When the team changes a price or
                        schedules a bundle, shoppers see the same offer wherever they start.
                    </p>
                </div>
                <ProjectGallery />
            </Section>

            <Section>
                <h2>The visual identity</h2>
                <div className={s.feature}>
                    <Screen name="cards" />
                    <div>
                        <h3>Fixel Text & Caveat</h3>
                        <p>
                            Fixel Text keeps prices and options easy to scan. Handwritten Caveat adds a
                            personal touch to the quiz. Mint highlights the next action, while neutral
                            backgrounds give product photography room.
                        </p>
                        <ul className={s.swatches} aria-label="SoWhite brand colours">
                            {["#63CC96", "#458F69", "#E5F7ED", "#212721", "#FFFFFF", "#F3F5F5"].map((hex) => (
                                <li key={hex}>
                                    <span style={{ backgroundColor: hex }} />
                                    {hex}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Section>

            <Section tone={s.dark}>
                <div className={s.split}>
                    <h2>Finding a product</h2>
                    <p>
                        Shoppers can start with a model name or a care goal. Editors choose the categories and
                        filters for each range. The shop checks availability against the stock code for each
                        product or variant.
                    </p>
                </div>
                <div className={s.catalogue}>
                    <Screen name="filters" />
                    <div>
                        <Screen name="search" />
                        <h3>From a search term to a shortlist</h3>
                        <p>
                            Typing “Deep” brings up the brush, compatible heads and flossers. Shoppers can
                            narrow the range by price, discounts or stock, then use criteria such as bristle
                            firmness for brushes or reservoir capacity for water flossers.
                        </p>
                    </div>
                </div>
                <Explorer label="Catalogue views" items={discovery} />
            </Section>

            <Section>
                <div className={s.split}>
                    <h2>Choosing a kit</h2>
                    <p>
                        The Deep S30 page brings photos, video, specifications, box contents and FAQs
                        together. Ratings and moderated reviews sit alongside the purchasing decision, with
                        related products for the next step.
                    </p>
                </div>
                <Screen name="product" />
                <div className={s.pair}>
                    <figure>
                        <Screen name="brush" />
                        <figcaption>
                            Choosing a kit can change the price, image and stock code. Compatible add-ons stay
                            attached to the selected item.
                        </figcaption>
                    </figure>
                    <figure>
                        <Screen name="compare" />
                        <figcaption>
                            SoWhite’s editors compare battery life, cleaning modes and included heads in a
                            table customers can read at a glance.
                        </figcaption>
                    </figure>
                </div>
            </Section>

            <Section tone={s.mint}>
                <h2>Finding the right routine</h2>
                <p>
                    Choose whitening and the quiz asks about sensitivity. Answers shape the next question,
                    with a progress bar showing how far there is to go. The final routine links to individual
                    products and lets shoppers adjust their selection and see the total change.
                </p>
                <Strip
                    label="Follow the care quiz"
                    items={[
                        ["routine", "Choose a care goal"],
                        ["quiz2", "Answer a follow-up question"],
                        ["result", "Compare recommended routines"],
                    ]}
                />
            </Section>

            <Section>
                <h2>Offers in the basket</h2>
                <div className={s.split}>
                    <div>
                        <p>
                            In this campaign, a single Deep S30 costs UAH 1,475. Add three qualifying brushes
                            and the third costs UAH 1. The basket updates the total to UAH 2,951 and confirms
                            free delivery.
                        </p>
                        <Facts
                            rows={[
                                [
                                    "Product bundles",
                                    "Pair a product with a compatible extra at a special price.",
                                ],
                                [
                                    "Multi-buy offers",
                                    "Set qualifying quantities and which item receives the discount.",
                                ],
                                ["Gifts with purchase", "Unlock selected gifts at a set order value."],
                                ["Free delivery", "Show how much more the customer needs to spend."],
                                ["Promo codes", "Set public offers or verify access to private discounts."],
                                [
                                    "Seasonal sales",
                                    "Schedule prices and restore the previous values when the sale ends.",
                                ],
                            ]}
                        />
                    </div>
                    <div className={s.baskets}>
                        <figure>
                            <Screen name="basket" />
                            <figcaption>One brush</figcaption>
                        </figure>
                        <figure>
                            <Screen name="offer" />
                            <figcaption>Three qualifying brushes</figcaption>
                        </figure>
                    </div>
                </div>
            </Section>

            <Section tone={s.light}>
                <h2>Checkout and delivery</h2>
                <p>
                    The basket remembers kit choices between visits. Customers can review savings and
                    suggested extras before choosing delivery and payment.
                </p>
                <Explorer items={purchase} label="Checkout and order status" />
                <p className={s.note}>
                    Payment and confirmation screens show a test order in SoWhite’s own receipt interface.
                </p>
            </Section>

            <Section tone={s.dark}>
                <div className={s.split}>
                    <h2>Running the shop</h2>
                    <p>
                        We customised Strapi 5 around the tasks SoWhite’s team handles every day. Editors can
                        launch a campaign, publish an article or change a product without waiting for a
                        developer.
                    </p>
                </div>
                <Screen name="dashboard" />
                <Explorer items={operations} label="Explore the administration tools" />
                <Facts
                    rows={[
                        [
                            "Media and content",
                            "Arrange image and video galleries, feature homepage products and update FAQs and delivery information.",
                        ],
                        [
                            "Aftercare",
                            "Link instructions to specific kits, organise steps by day and flag incompatible products.",
                        ],
                        [
                            "Staff permissions",
                            "Give each team member access to the areas they manage. Orders and stock reservations stay with the separate Shop API.",
                        ],
                    ]}
                />
                <p className={s.note}>
                    Captured in an isolated copy of the administration workspace using sample data.
                </p>
            </Section>

            <Section>
                <h2>Connected services</h2>
                <p>
                    SoWhite uses a shared stock code to connect what editors publish with what customers can
                    order. The following connections are supported in code. Live provider accounts, delivery
                    and settlement have not been independently verified.
                </p>
                <dl className={s.network}>
                    {integrations.map(([role, name, copy]) => (
                        <div key={name}>
                            <dt>
                                <span>{role}</span>
                                {name}
                            </dt>
                            <dd>{copy}</dd>
                        </div>
                    ))}
                </dl>
            </Section>

            <Section tone={s.mint}>
                <h2>Shopping on mobile</h2>
                <p>
                    Compact filters, swipeable galleries and a collapsible order summary keep the next
                    decision within reach on a phone.
                </p>
                <Strip
                    label="Mobile shopping screens"
                    items={[
                        ["phone", "Homepage"],
                        ["mobileShop", "Catalogue"],
                        ["detail", "Product options"],
                        ["resultMore", "Personalised choices"],
                        ["mobileCheckout", "Checkout"],
                    ]}
                />
            </Section>

            <Section>
                <div className={s.split}>
                    <div>
                        <h2>Behind the platform</h2>
                        <p>
                            The shop, editorial workspace and commerce service have separate responsibilities.
                            A new range can have its own selection tools without changing how the business
                            takes payments.
                        </p>
                        <TextArrowAction href="/services/e-commerce/">E-commerce development</TextArrowAction>
                    </div>
                    <Facts
                        rows={[
                            [
                                "Storefront",
                                "Next.js renders pages on the server. React, TypeScript and CSS Modules support reusable components. Zustand keeps the basket between visits.",
                            ],
                            [
                                "Content and commerce",
                                "Strapi 5 runs on Node.js with a PostgreSQL configuration. REST APIs connect structured content and the Shop API. Access controls, spam checks and server-side validation protect sensitive actions.",
                            ],
                            [
                                "Delivery and testing",
                                "Publishing refreshes cached content. Bunny CDN delivers optimised media, with heavier assets loaded later. Docker, GitHub Actions, Playwright and Vitest support repeatable builds and testing.",
                            ],
                        ]}
                    />
                </div>
                <div className={s.split}>
                    <Screen name="journal" />
                    <div>
                        <h2>From article to product</h2>
                        <p>
                            Dynamic metadata, canonical URLs, XML sitemaps and structured product data help
                            search engines understand the catalogue. A Merchant feed shares product details.
                            Shopping events, campaign attribution and Web Vitals hooks give the team a basis
                            for measuring the journey.
                        </p>
                    </div>
                </div>
            </Section>

            <Section tone={s.numbers}>
                <h2>The project in numbers</h2>
                <dl className={s.stats}>
                    {[
                        ["8", "Product categories"],
                        ["38", "CMS content types"],
                        ["181", "Frontend component files"],
                        ["353", "Automated test files"],
                    ].map(([number, label]) => (
                        <div key={label}>
                            <dt>{label}</dt>
                            <dd>{number}</dd>
                        </div>
                    ))}
                </dl>
                <p className={s.note}>
                    December 2026 project audit. The test file count covers frontend, backend and browser
                    tests, irrespective of their results.
                </p>
            </Section>

            <Section tone={s.outcome}>
                <div className={s.chapter}>
                    <h2>The outcome</h2>
                    <p>
                        A shopper can start with a question about sensitivity, compare suggested routines
                        and adjust a kit before paying. The SoWhite team can feature that kit in a guide,
                        schedule an offer and update the aftercare instructions without asking a developer
                        to rebuild the page.
                    </p>
                </div>
                <Showcase desktop="sets" mobile="phone" />
            </Section>
            <Section tone={s.mint}>
                <h2>What would you like to build?</h2>
                <p className={s.lead}>
                    From custom online stores to advanced business tools, we build digital platforms around
                    the way your business works.
                </p>
                <div className={s.links}>
                    <TextArrowAction href="/#contact">Start your project</TextArrowAction>
                    <TextArrowAction href="/#work">Explore more work</TextArrowAction>
                </div>
            </Section>
        </main>
    );
}
