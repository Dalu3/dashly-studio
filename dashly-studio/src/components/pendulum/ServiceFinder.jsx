import { useRef, useState } from "react";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { getServiceHref, SERVICE_OFFERINGS } from "../../data/services";
import { ProjectDiscoverCursor } from "../selected-work/ProjectDiscoverCursor";
import projectCardStyles from "../selected-work/ProjectCard.module.css";
import { ArrowControl } from "../ui/ArrowControl.jsx";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";

const PROJECT_CAPTIONS = {
    sowhite: "SoWhite online store",
    "for-people": "For People healthcare platform",
    "private-practice": "Website for a private doctor",
    "digital-cv": "Interactive portfolio website",
};

// What the visitor is after, in their words, and the service that answers it.
const NEEDS = [
    { id: "landing", label: "I need more enquiries" },
    { id: "multi-page", label: "I need a proper company website" },
    { id: "catalogue", label: "I have a big range to show" },
    { id: "ecommerce", label: "I want to sell online" },
    { id: "web-application", label: "I need a custom tool" },
];

function ServiceProjectPreview({ project }) {
    const linkRef = useRef(null);
    const hasFineDesktopPointer = useMediaQuery("(min-width: 64rem) and (hover: hover) and (pointer: fine)");
    const prefersReducedMotion = usePrefersReducedMotion();
    const showDiscoverCursor = hasFineDesktopPointer && !prefersReducedMotion;

    return (
        <figure className="services-finder-picture">
            <a
                ref={linkRef}
                className={showDiscoverCursor ? projectCardStyles.cursorEnabled : undefined}
                href={project.url}
                target={project.url.startsWith("/") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={`Discover ${project.title}`}
            >
                <img src={project.image} alt={project.imageAlt} width={project.width} height={project.height} loading="lazy" decoding="async" />
            </a>
            <figcaption>
                {PROJECT_CAPTIONS[project.id] ?? `Our project: ${project.description}`}
            </figcaption>
            <ProjectDiscoverCursor targetRef={linkRef} enabled={showDiscoverCursor} />
        </figure>
    );
}

export function ServiceFinder({ projects, onQuiz, onChat, onExplore }) {
    const [selected, setSelected] = useState("ecommerce");
    const service = SERVICE_OFFERINGS.find((item) => item.id === selected);
    const project = projects[selected];
    return (
        <div className="services-finder" data-services-reveal>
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
                    <div className="services-finder-copy">
                        <h3>{service.label}</h3>
                        <p>{service.description}</p>
                        <TextArrowAction className="services-finder-pill" href={getServiceHref(service)} onClick={(event) => onExplore(event, service.id)}>
                            Get in touch
                        </TextArrowAction>
                    </div>
                    {project && <ServiceProjectPreview key={project.id} project={project} />}
                </div>
                <button type="button" className="services-finder-side services-finder-side--quiz" onClick={(event) => onQuiz(event.currentTarget)}>
                    <span className="services-finder-side-title">Take the quiz</span>
                    <span className="services-finder-side-text">The Price Estimator matches you to a service and a rough cost.</span>
                    <span className="services-finder-side-action">Price Estimator <ArrowControl /></span>
                </button>
                <button type="button" className="services-finder-side" onClick={onChat}>
                    <span className="services-finder-side-title">Ask the chatbot</span>
                    <span className="services-finder-side-text">Describe your project in your own words and get an answer straight away.</span>
                    <span className="services-finder-side-action">Open the chat <ArrowControl /></span>
                </button>
            </div>
        </div>
    );
}
