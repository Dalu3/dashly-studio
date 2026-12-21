import { useEffect, useRef } from "react";

import { navigateToHash } from "../../utils/scrollToHash";
import { openEstimator } from "../estimator/estimatorEvents.js";
import { pricingConfig } from "../estimator/pricingConfig.js";
import { ArrowControl } from "../ui/ArrowControl.jsx";
import "./ServicesBudget.css";

const landingPrice = pricingConfig.websiteTypes.find(({ id }) => id === "landing").basePrice;

const CARDS = [
    {
        label: "Step one",
        title: "Share your budget",
        text: "Tell us what you want your website to do.",
        details: ["A rough budget is fine", "Unsure? Try the price estimator"],
    },
    {
        label: "Step two",
        title: "Agree what’s included",
        text: "We’ll propose a website that fits your budget.",
        details: ["Essential pages and features first", "Room for additions later"],
        showProcessLink: true,
    },
    {
        label: "Step three",
        title: "Get a fixed quote",
        text: "We’ll confirm the price before work begins.",
        details: ["Price fixed for the agreed scope", "50% to start, 50% at launch"],
    },
];

function Card({ label, title, text, details, showProcessLink }) {
    return (
        <li className={showProcessLink ? "services-budget-card services-budget-card--scope" : "services-budget-card"} data-services-reveal>
            <div className="services-budget-card-header">
                <p className="services-budget-label">{label}</p>
                {showProcessLink && (
                    <a className="services-budget-process-link" href="#how-we-work" onClick={(event) => navigateToHash(event, "#how-we-work", "/services")}>
                        See how we work
                    </a>
                )}
            </div>
            <h3>{title}</h3>
            <p className="services-budget-text">{text}</p>
            <ul className="services-budget-details" role="list">
                {details.map((detail) => (
                    <li key={detail}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="12" />
                            <path d="m7 12.5 3.2 3.2L17 9" />
                        </svg>
                        <span>{detail}</span>
                    </li>
                ))}
            </ul>
        </li>
    );
}

/** How a budget becomes a fixed price, in three cards. */
export function ServicesBudget() {
    const highlight = useRef(null);

    // The underline is drawn once the words scroll into view.
    useEffect(() => {
        const element = highlight.current;
        if (!element || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
        element.dataset.draw = "waiting";
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            element.dataset.draw = "drawing";
            observer.disconnect();
        }, { threshold: 1, rootMargin: "0px 0px -15% 0px" });
        observer.observe(element);
        return () => { observer.disconnect(); delete element.dataset.draw; };
    }, []);

    return (
        <section className="services-budget" aria-labelledby="services-budget-heading">
            <div className="services-shell">
                <div className="services-budget-intro" data-services-reveal>
                    <h2 id="services-budget-heading">
                        We work with{" "}
                        <span className="services-budget-highlight" ref={highlight}>
                            your budget.
                            <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
                                <path pathLength="1" d="M 3 12 Q 150 1 297 10" />
                            </svg>
                        </span>
                    </h2>
                    <p>A custom one-page website starts at £{landingPrice.toLocaleString("en-GB")}.</p>
                </div>

                <ol className="services-budget-cards">
                    {CARDS.map((card) => <Card key={card.label} {...card} />)}
                </ol>

                <div className="services-budget-action" data-services-reveal>
                    <p>Get an initial estimate in a few quick steps.</p>
                    <button type="button" className="services-budget-cta" onClick={() => openEstimator()}>
                        Open the price estimator
                        <ArrowControl className="services-budget-cta-arrow" />
                    </button>
                </div>
            </div>
        </section>
    );
}
