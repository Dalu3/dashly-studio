import "./ServicesCompare.css";

const TEMPLATE_POINTS = [
    "The same layout as thousands of other sites",
    "Your products squeezed into someone else’s structure",
    "Plugins stacked on plugins, slowing every page",
    "Hard to change once your range grows",
    "Launch day, then you’re on your own",
];

const THUMB_DOWN = "M17 3v11M17 14h2.500a1.500 1.500 0 0 0 1.500-1.500v-8A1.500 1.500 0 0 0 19.500 3H7.700a2 2 0 0 0-2 1.700l-1.200 7A2 2 0 0 0 6.500 14H10l-.8 4a2 2 0 0 0 2 2.400c.6 0 1.100-.3 1.400-.9L17 14";

const STUDIO_POINTS = [
    "Designed around your products and how people buy",
    "Custom-coded, so pages stay fast",
    "Designed and built by the same studio",
    "Room to grow as your range and orders do",
    "Clear next steps after launch",
];

function Card({ variant, title, points, mark, icon }) {
    return (
        <div className={`services-compare-card services-compare-card--${variant}`} data-services-reveal>
            <span className="services-compare-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24">{icon}</svg>
            </span>
            <h3>{title}</h3>
            <ul>
                {points.map((point) => (
                    <li key={point}>
                        <svg className="services-compare-mark" viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="12" />
                            <path d={mark} />
                        </svg>
                        {point}
                    </li>
                ))}
            </ul>
        </div>
    );
}

/** A template site beside a custom build, point by point. */
export function ServicesCompare() {
    return (
        <section className="services-compare" aria-labelledby="services-compare-heading">
            <div className="services-shell">
                <div className="services-compare-intro" data-services-reveal>
                    <h2 id="services-compare-heading">Outgrown your <span>template?</span></h2>
                    <p>A template gets you online. A custom build is shaped by your products, your customers and where you want to grow, not the other way round.</p>
                </div>
                <div className="services-compare-cards">
                    <Card
                        variant="template"
                        title="A template or generic builder"
                        points={TEMPLATE_POINTS}
                        mark="M8 12h8"
                        icon={<path d={THUMB_DOWN} />}
                    />
                    <Card
                        variant="studio"
                        title="Dashly Studio"
                        points={STUDIO_POINTS}
                        mark="m7.500 12.500 3 3 6-6.500"
                        // Solid hand and cuff as two shapes, with a clean gap between them.
                        icon={<>
                            <path d="M13.600 11 10.600 4.600c-.4-.8-1.400-1.100-2.100-.6-.6.4-.8 1.100-.6 1.900l.8 3.600H5c-1.100 0-1.900 1-1.700 2.100l1.300 6.800c.2 1 1 1.600 2 1.600h7Z" />
                            <rect className="services-compare-cuff" x="17" y="11" width="3.500" height="9" rx="1" />
                        </>}
                    />
                </div>
            </div>
        </section>
    );
}
