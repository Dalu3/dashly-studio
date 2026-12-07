import { useEffect, useRef } from "react";
import { createPendulum } from "./engine";
import { SERVICE_OFFERINGS } from "../../data/services";
import { SERVICE_DETAILS } from "../../data/serviceDetails";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import { ArrowControl } from "../ui/ArrowControl.jsx";
import { EstimatorHost } from "../estimator/EstimatorHost.jsx";
import { openEstimator } from "../estimator/estimatorEvents.js";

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
            questions: [{ text: "Need a website?", link: "/#contact" }],
            answer: "We got you.",
            answerLink: "/#contact",
            colors: { bg: color("bg"), ink: color("ink"), paper: color("paper"), tile: color("tile"), bg2: color("bg2") },
            logo: "/images/dashly-pendulum-mark.svg",
            speed: 1.8,
            wipe: false,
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
            <div className="pd-wipe" aria-hidden="true" />
            <div className="pd-glow" aria-hidden="true" />
            <h1 className="pd-sr" data-sr>Need a website? We got you.</h1>
            <div className="pd-lines" aria-hidden="true">
                <p className="pd-line pd-q"><span data-q>Need a website?</span></p>
                <p className="pd-line pd-a"><span data-a>We got you.</span></p>
            </div>
            <a className="pd-hit" href="/#contact" aria-label="Let’s talk about your project" />
            <div className="pd-shadow" aria-hidden="true" />
            <svg className="pd-cord" aria-hidden="true">
              <line /><circle r="3.4" />
            </svg>
            <canvas className="pd-gl" aria-hidden="true" />
            <button className="pd-grab" aria-label="Drag and throw the tile, or swing it with the left and right arrow keys" />
            <div className="pendulum-hero-action">
              <p>Distinctive websites, designed and built around your business.</p>
              <TextArrowAction href="/#contact">Let’s make yours</TextArrowAction>
            </div>
          </section>
          <section className="services-directory" id="services-overview" aria-labelledby="services-heading">
            <div className="services-shell">
              <div className="services-directory-intro" data-services-reveal>
                <h2 id="services-heading">Websites we build</h2>
                <p>Choose a service to see more.</p>
              </div>
              <ol className="services-directory-list">
                {SERVICE_OFFERINGS.map((service) => {
                  const detail = SERVICE_DETAILS[service.id];
                  return (
                    <li key={service.id} data-services-reveal>
                      <a className="services-directory-link" href={`/services/${service.slug}/`} aria-label={`View ${service.label} service`}>
                        <span className="services-directory-number">{detail.index}</span>
                        <span className="services-directory-copy">
                          <span className="services-directory-title">{service.label}</span>
                          <span className="services-directory-teaser">{service.teaser}</span>
                        </span>
                        <span className="services-directory-action" aria-hidden="true">
                          <span>View service</span>
                          <ArrowControl className="services-directory-arrow" variant="accent" />
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
              <div className="services-assist" data-services-reveal>
                <p>Not sure which one fits?</p>
                <div className="services-assist-actions">
                  <button type="button" onClick={(event) => openEstimator(event.currentTarget)}>
                    Take the price quiz <ArrowControl className="services-assist-arrow" variant="accent" />
                  </button>
                  <button type="button" onClick={openChatbot}>
                    Ask our chatbot <ArrowControl className="services-assist-arrow" variant="accent" />
                  </button>
                </div>
              </div>
            </div>
          </section>
          <EstimatorHost />
        </main>
    );
}
