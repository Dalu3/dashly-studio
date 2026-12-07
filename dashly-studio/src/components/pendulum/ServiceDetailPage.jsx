import { SERVICE_OFFERINGS } from "../../data/services.js";
import { SERVICE_DETAILS } from "../../data/serviceDetails.js";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import { ArrowControl } from "../ui/ArrowControl.jsx";

export default function ServiceDetailPage({ serviceId }) {
    const serviceIndex = SERVICE_OFFERINGS.findIndex((item) => item.id === serviceId);
    const service = SERVICE_OFFERINGS[serviceIndex];
    const detail = SERVICE_DETAILS[serviceId];
    const next = SERVICE_OFFERINGS[(serviceIndex + 1) % SERVICE_OFFERINGS.length];

    return (
        <main className="service-detail-page" id="main-content" tabIndex={-1}>
            <section className="service-detail-hero" aria-labelledby="service-detail-heading">
                <div className="services-shell">
                    <a className="service-detail-back" href="/services/">All services</a>
                    <span className="service-detail-index">{detail.index} / 05</span>
                    <h1 id="service-detail-heading">{service.label}</h1>
                    <p className="service-detail-lead">{detail.heading}</p>
                    <p className="service-detail-description">{detail.detail}</p>
                    <TextArrowAction href="/#contact">Discuss your project</TextArrowAction>
                </div>
            </section>

            <section className="service-detail-includes" aria-labelledby="service-detail-includes-heading">
                <div className="services-shell">
                    <h2 id="service-detail-includes-heading">What’s included</h2>
                    <ul>{detail.includes.map((item) => <li key={item}>{item}</li>)}</ul>
                    <p className="service-detail-ideal">{detail.ideal}</p>
                </div>
            </section>

            <nav className="service-detail-next" aria-label="Explore another service">
                <div className="services-shell">
                    <a href={`/services/${next.slug}/`} aria-label={`View ${next.label} service`}>
                        <span className="service-detail-next-copy">
                            <span>Next service</span>
                            <strong>{next.label}</strong>
                        </span>
                        <ArrowControl variant="accent" />
                    </a>
                </div>
            </nav>
        </main>
    );
}
