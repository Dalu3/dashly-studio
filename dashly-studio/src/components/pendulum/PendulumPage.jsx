// @refresh reset
// The pendulum owns inline transforms and its canvas. Remount on Fast Refresh
// so React cannot reuse an animated DOM node for a different decorative layer.
import { Fragment, useEffect, useRef } from "react";
import { createPendulum } from "./engine";
import { SERVICE_OFFERINGS } from "../../data/services";
import { SERVICE_DETAILS } from "../../data/serviceDetails";
import { PROJECTS } from "../selected-work/projects";
import { ServiceFinder } from "./ServiceFinder.jsx";
import { FallingChips } from "./FallingChips.jsx";
import ServicesContact from "../contact/ServicesContact";
import { ArrowControl } from "../ui/ArrowControl.jsx";
import { EstimatorHost } from "../estimator/EstimatorHost.jsx";
import { openEstimator } from "../estimator/estimatorEvents.js";
import { navigateToHash } from "../../utils/scrollToHash";
import { PROJECT_TYPE_SELECT_EVENT } from "../../constants/projectTypes";

// Which of our own projects illustrates each service. A service without one
// shows a simple drawing instead.
const SERVICE_PROJECTS = {
    landing: "digital-cv",
    "multi-page": "private-practice",
    ecommerce: "sowhite",
    "web-application": "for-people",
};

// Extras for websites that already exist. They have no page of their own.
const ADD_ONS = ["Chatbots", "Site Upgrades"];

// The form's "What do you need?" answer for each chip.
const PROJECT_TYPES = {
    landing: "Landing Page",
    "multi-page": "Multi-Page Web",
    catalogue: "Catalogue Web",
    ecommerce: "E-commerce",
    "web-application": "Web Application",
    Chatbots: "Chatbot",
    "Site Upgrades": "Site Upgrades",
};

/** Scrolls to the enquiry form with that answer already picked. */
function askAbout(event, projectType) {
    // A modified click keeps the link's own behaviour, e.g. open in a new tab.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    window.dispatchEvent(new CustomEvent(PROJECT_TYPE_SELECT_EVENT, { detail: { projectType } }));
    navigateToHash(event, "#contact", "/services");
}

const SHORT_LABELS = { "multi-page": "Multi-Page", catalogue: "Catalogue", "web-application": "Web App" };

function openChatbot() {
    const launcher = document.querySelector(".dsb-launcher");
    if (launcher instanceof HTMLButtonElement) {
        launcher.click();
        return;
    }

    window.location.assign("/#contact");
}

export default function PendulumPage() {
    const root = useRef(null);

    useEffect(() => {
        const styles = getComputedStyle(root.current);
        const color = (name) => styles.getPropertyValue(`--pendulum-${name}`).trim();
        const instance = createPendulum(root.current, {
            // They take turns, changing while hidden behind the cord.
            questions: [
                { text: "Need a website?", link: "/#contact" },
                { text: "Need more sales?", link: "/services/e-commerce/" },
                { text: "Need a web app?", link: "/services/web-application/" },
                { text: "Need a chatbot?", link: "/#contact" },
                { text: "Need a redesign?", link: "/#contact" },
            ],
            answer: "We got you.",
            answerLink: "/#contact",
            logo: `${import.meta.env.BASE_URL}images/dashly-pendulum-mark.svg`,
            colors: { bg: color("bg"), ink: color("ink"), paper: color("paper"), tile: color("tile"), bg2: color("bg2") },
            // Quicker on phones, where the swing is short.
            speed: window.matchMedia("(max-width: 47.999rem)").matches ? 1.9 : 1.3,
            wipe: true,
        });
        return () => { instance.destroy(); };
    }, []);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return undefined;

        const elements = document.querySelectorAll(".services-page [data-services-reveal]");
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.1 });

        elements.forEach((element) => {
            element.classList.add("is-pending");
            observer.observe(element);
        });
        return () => {
            observer.disconnect();
            elements.forEach((element) => element.classList.remove("is-pending"));
        };
    }, []);

    return (
        <main className="services-page" id="main-content" tabIndex={-1}>
          <section className="pendulum-page pd pd-upper" ref={root} aria-label="Website services animation">
            <div key="wipe" className="pd-wipe" aria-hidden="true" />
            <div key="glow" className="pd-glow" aria-hidden="true" />
            <div key="brand-orbit" className="pendulum-brand-orbit" aria-hidden="true" />
            <h1 key="accessible-title" className="pd-sr">Need a website? We got you.</h1>
            <div key="headlines" className="pd-lines" aria-hidden="true">
                <p className="pd-line pd-q"><span data-q>Need a website?</span></p>
                <p className="pd-line pd-a"><span data-a>We got <span className="pd-accent">you.</span></span></p>
            </div>
            <a key="headline-link" className="pd-hit" href="/#contact" aria-label="Let’s talk about your project" />
            <div key="tile-shadow" className="pd-shadow" aria-hidden="true" />
            <svg key="cord" className="pd-cord" aria-hidden="true">
              <line /><circle r="3.4" />
            </svg>
            <canvas key="tile-canvas" className="pd-gl" aria-hidden="true" />
            <button key="tile-control" className="pd-grab" aria-label="Drag and throw the tile, or swing it with the left and right arrow keys" />
            <div key="hero-actions" className="pendulum-hero-action">
              {/* Phones get a shorter line; CSS shows one version or the other. */}
              <p>
                <span className="pendulum-copy-wide">Custom websites built around your business,</span>{" "}
                <span className="pendulum-copy-wide">from a single page to a full online shop.</span>
                <span className="pendulum-copy-phone">Custom websites, from one page to a shop.</span>
              </p>
              <div className="pendulum-hero-end">
              <ul className="pendulum-chips" aria-label="Our services">
                {SERVICE_OFFERINGS.map((service, position) => (
                  <Fragment key={service.id}>
                    {/* Starts the second row, so the chips read 4 + 3 where they fit. */}
                    {position === 4 && <li className="pendulum-chips-break" aria-hidden="true" />}
                    <li><a href={`/services/${service.slug}/`} onClick={(event) => askAbout(event, PROJECT_TYPES[service.id])}>{SHORT_LABELS[service.id] ?? service.label}</a></li>
                  </Fragment>
                ))}
                {ADD_ONS.map((label) => (
                  <li key={label}><a href="#contact" onClick={(event) => askAbout(event, PROJECT_TYPES[label])}>{label}</a></li>
                ))}
              </ul>
              </div>
            </div>
          </section>
          <section className="services-directory" id="services-overview" aria-labelledby="services-heading">
            <div className="services-shell">
              <div className="services-directory-intro" data-services-reveal>
                <div>
                  <p className="services-directory-eyebrow">What we build</p>
                  <h2 id="services-heading">Pick your kind of website</h2>
                </div>
                <p className="services-directory-note">All custom-coded around your business. Open one to see the detail.</p>
              </div>
              <ol className="services-grid">
                {SERVICE_OFFERINGS.map((service) => {
                  const project = PROJECTS.find((item) => item.id === SERVICE_PROJECTS[service.id]);
                  return (
                    <li key={service.id} className={`services-card services-card--${service.id}`} data-services-reveal>
                      <a className="services-card-link" href={`/services/${service.slug}/`}>
                        <span className="services-card-top">
                          <span>{SERVICE_DETAILS[service.id].index}</span>
                          <ArrowControl className="services-card-arrow" />
                        </span>
                        <span className="services-card-visual">
                          {project ? (
                            <img src={project.image} alt={project.imageAlt} width={project.width} height={project.height} loading="lazy" decoding="async" />
                          ) : (
                            <span className="services-card-tiles" aria-hidden="true">
                              <i /><i /><i /><i /><i /><i />
                            </span>
                          )}
                        </span>
                        <span className="services-card-title">{service.label}</span>
                        <span className="services-card-teaser">{service.teaser}</span>
                        {project && (
                          <span className="services-card-project">Our project: {project.description}</span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ol>
              <ServiceFinder
                projects={Object.fromEntries(Object.entries(SERVICE_PROJECTS).map(([service, id]) => [service, PROJECTS.find((item) => item.id === id)]))}
                onQuiz={openEstimator}
                onChat={openChatbot}
              />
            </div>
          </section>
          <FallingChips />
          <ServicesContact />
          <EstimatorHost />
        </main>
    );
}
