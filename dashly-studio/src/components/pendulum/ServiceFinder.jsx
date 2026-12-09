import { useState } from "react";
import { SERVICE_OFFERINGS } from "../../data/services";
import { ArrowControl } from "../ui/ArrowControl.jsx";

// What the visitor is after, in their words, and the service that answers it.
const NEEDS = [
    { id: "landing", label: "I need more enquiries" },
    { id: "multi-page", label: "I need a proper company website" },
    { id: "catalogue", label: "I have a big range to show" },
    { id: "ecommerce", label: "I want to sell online" },
    { id: "web-application", label: "I need a custom tool" },
];

export function ServiceFinder({ projects, onQuiz, onChat }) {
    const [selected, setSelected] = useState("ecommerce");
    const service = SERVICE_OFFERINGS.find((item) => item.id === selected);
    const project = projects[selected];

    return (
        <div className="services-finder" data-services-reveal>
            <p className="services-directory-eyebrow">Not sure yet?</p>
            <h2 id="finder-heading" className="services-finder-heading">What are you after?</h2>
            <div className="services-finder-needs" role="group" aria-labelledby="finder-heading">
                {NEEDS.map((need) => (
                    <button key={need.id} type="button" aria-pressed={need.id === selected} onClick={() => setSelected(need.id)}>
                        {need.label}
                    </button>
                ))}
            </div>
            <div className="services-finder-cards">
                <div className="services-finder-main" aria-live="polite">
                    <div className="services-finder-title">
                        <p className="services-finder-label">We’d suggest</p>
                        <h3>{service.label}</h3>
                    </div>
                    <div className="services-finder-copy">
                        <p>{service.description}</p>
                        <a className="services-finder-pill" href={`/services/${service.slug}/`}>
                            See the details <ArrowControl className="services-finder-pill-arrow" />
                        </a>
                    </div>
                    {project ? (
                        <figure className="services-finder-picture">
                            <img src={project.image} alt={project.imageAlt} width={project.width} height={project.height} loading="lazy" decoding="async" />
                            <figcaption>Our project: {project.description}</figcaption>
                        </figure>
                    ) : (
                        <span className="services-card-tiles" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
                    )}
                </div>
                <button type="button" className="services-finder-side services-finder-side--quiz" onClick={(event) => onQuiz(event.currentTarget)}>
                    <span className="services-finder-art services-finder-art--quiz" aria-hidden="true"><i /><i /><i /></span>
                    <span className="services-finder-side-title">Take the quiz</span>
                    <span className="services-finder-side-text">The Price Estimator matches you to a service and a rough cost.</span>
                    <span className="services-finder-side-action">Price Estimator <ArrowControl /></span>
                </button>
                <button type="button" className="services-finder-side services-finder-side--chat" onClick={onChat}>
                    <span className="services-finder-art services-finder-art--chat" aria-hidden="true"><i /><i /></span>
                    <span className="services-finder-side-title">Ask the chatbot</span>
                    <span className="services-finder-side-text">Describe your project in your own words and get an answer straight away.</span>
                    <span className="services-finder-side-action">Open the chat <ArrowControl /></span>
                </button>
            </div>
        </div>
    );
}
