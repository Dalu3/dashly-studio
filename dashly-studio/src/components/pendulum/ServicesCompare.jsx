import { STUDIO_POINTS, TEMPLATE_POINTS } from "../../data/servicesPage.js";
import { ComparisonCard } from "../ui/ComparisonCard.jsx";
import "./ServicesCompare.css";

/** A template site beside a custom build, point by point. */
export function ServicesCompare({
    headingId = "services-compare-heading",
    heading = <>Outgrown your <span>template?</span></>,
    description = "A template gets you online. A custom build is shaped by your products, your customers and where you want to grow, not the other way round.",
    templateTitle = "A template or generic builder",
    templatePoints = TEMPLATE_POINTS,
    studioTitle = "Dashly Studio",
    studioPoints = STUDIO_POINTS,
    className = "",
    headingClassName = "services-compare-heading",
    descriptionClassName,
    reveal = true,
    children,
} = {}) {
    return (
        <section className={`services-compare ${className}`.trim()} aria-labelledby={headingId}>
            <div className="services-shell">
                <div className="services-compare-intro" data-services-reveal={reveal ? "" : undefined}>
                    <h2 id={headingId} className={headingClassName}>{heading}</h2>
                    <p className={descriptionClassName}>{description}</p>
                </div>
                <div className="services-compare-cards">
                    <ComparisonCard variant="template" title={templateTitle} points={templatePoints} reveal={reveal} />
                    <ComparisonCard variant="studio" title={studioTitle} points={studioPoints} reveal={reveal} />
                </div>
                {children}
            </div>
        </section>
    );
}
