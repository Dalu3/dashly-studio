import { STUDIO_POINTS, TEMPLATE_POINTS } from "../../data/servicesPage.js";
import { ComparisonCard } from "../ui/ComparisonCard.jsx";
import "./ServicesCompare.css";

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
                    <ComparisonCard variant="template" title="A template or generic builder" points={TEMPLATE_POINTS} reveal />
                    <ComparisonCard variant="studio" title="Dashly Studio" points={STUDIO_POINTS} reveal />
                </div>
            </div>
        </section>
    );
}
