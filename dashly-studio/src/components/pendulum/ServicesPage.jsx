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
import { ServicesCompare } from "./ServicesCompare.jsx";
import { ServicesBudget } from "./ServicesBudget.jsx";
import ServicesContact from "../contact/ServicesContact";
import { EstimatorHost } from "../estimator/EstimatorHost.jsx";
import { openEstimator } from "../estimator/estimatorEvents.js";
import { getServicePriceLabel } from "../estimator/pricingConfig.js";
import { navigateToHash, scrollToHash } from "../../utils/scrollToHash";
import { PROJECT_TYPE_SELECT_EVENT } from "../../constants/projectTypes";
import arrowIcon from "../../assets/arrow.svg";
import landingVisual from "../../assets/services/landing-page.webp";
import multiPageVisual from "../../assets/services/multi-page-website.webp";
import catalogueVisual from "../../assets/services/catalogue-website.webp";
import ecommerceVisual from "../../assets/services/e-commerce.webp";
import webApplicationVisual from "../../assets/services/web-application.webp";

const SERVICE_VISUALS = {
    landing: { image: landingVisual, alt: "A focused single-page website represented by one luminous interface" },
    "multi-page": { image: multiPageVisual, alt: "Several connected website pages arranged in layers" },
    catalogue: { image: catalogueVisual, alt: "A curated collection of products displayed in an ordered grid" },
    ecommerce: { image: ecommerceVisual, alt: "An online shop with product displays and a clear path to purchase" },
    "web-application": { image: webApplicationVisual, alt: "Connected interface modules forming a custom web application" },
};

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

/** Glides to a service card from the side menu instead of jumping to it. */
function scrollToService(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const hash = event.currentTarget.getAttribute("href");
    window.history.pushState({}, "", hash);
    scrollToHash(hash);
}

const SHORT_LABELS = {"multi-page": "Multi-Page", catalogue: "Catalogue", "web-application": "Web App" };

const SERVICE_JOURNEY = [
    { title: "Share your idea", description: "Tell us your goals and the website you have in mind. We’ll talk through what matters most." },
    { title: "Shape the plan", description: "We map the pages, features and scope, then give you a clear proposal before work begins." },
    { title: "Design and build", description: "We turn the plan into a custom website, sharing progress and refining the details with you." },
    { title: "Launch and grow", description: "After testing and your approval, we launch your site and help you with what comes next." },
];

function openChatbot() {
    const launcher = document.querySelector(".dsb-launcher");
    if (launcher instanceof HTMLButtonElement) {
        launcher.click();
        return;
    }

    window.location.assign("/#contact");
}

export default function ServicesPage() {
    const root = useRef(null);
    const journey = useRef(null);

    useEffect(() => {
        const element = journey.current;
        if (!element) return undefined;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const wide = window.matchMedia("(min-width: 64rem)");
        const steps = [...element.querySelectorAll(".services-journey-step")];
        const drop = element.querySelector(".services-journey-drop path");
        let frame = 0;

        // Below the desktop layout the steps stack, so the same bouncing line runs downwards.
        // Its height follows the text, so it is drawn from where the numbers actually sit.
        const updateDown = (bounds) => {
            const radius = steps[0].querySelector(".services-journey-number").offsetWidth / 2;
            const bulge = radius * 1.5;
            const centres = steps.map((step) => step.offsetTop + radius);
            drop.setAttribute("d", centres.slice(1).reduce(
                (path, y, index) => `${path} Q ${radius + bulge * 2} ${(centres[index] + y) / 2} ${radius} ${y}`,
                `M ${radius} ${centres[0]}`,
            ));
            if (still) return;
            const y = Math.max(centres[0], Math.min(centres[centres.length - 1], window.innerHeight * 0.6 - bounds.top));
            const next = Math.max(1, centres.findIndex((centre) => centre >= y));
            const along = (y - centres[next - 1]) / (centres[next] - centres[next - 1]);
            element.style.setProperty("--journey-drop-x", `${radius + bulge * 2 * 2 * along * (1 - along)}px`);
            element.style.setProperty("--journey-drop-y", `${y}px`);
            steps.forEach((step, index) => step.classList.toggle("is-reached", y >= centres[index]));
        };

        const update = () => {
            frame = 0;
            const bounds = element.getBoundingClientRect();
            const start = window.innerHeight * 0.78;
            const progress = Math.max(0, Math.min(1, (start - bounds.top) / (window.innerHeight * 0.5)));
            if (!still) element.closest(".services-journey").style.setProperty("--journey-underline", String(Math.min(1, progress * 3)));
            if (!wide.matches) {
                updateDown(bounds);
                return;
            }
            if (still) return;
            const route = element.querySelector(".services-journey-route-progress");
            if (route) {
                const point = route.getPointAtLength(route.getTotalLength() * progress);
                element.style.setProperty("--journey-marker-x", `${point.x / 10}%`);
                element.style.setProperty("--journey-marker-y", String(point.y));
            }
            steps.forEach((step, index) => step.classList.toggle("is-reached", progress >= index / 3));
        };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
        update();
        const observer = new ResizeObserver(schedule);
        observer.observe(element);
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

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
            // Slower on phones, so the longer swing stays readable.
            speed: window.matchMedia("(max-width: 47.999rem)").matches ? 1.15 : 1.3,
            wipe: true,
            uppercase: true,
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

    // Marks the side menu item whose card is currently in view.
    useEffect(() => {
        const links = [...document.querySelectorAll(".services-directory-nav a")];
        const cards = [...document.querySelectorAll(".services-card")];
        if (!links.length || !cards.length) return undefined;

        let frame = 0;
        // The current card is the last one whose top has passed a line a little
        // above the middle of the screen. Above the list, that is the first one.
        const update = () => {
            frame = 0;
            const line = window.innerHeight * 0.4;
            const current = cards.findLast((card) => card.getBoundingClientRect().top <= line) ?? cards[0];
            links.forEach((link) => {
                if (link.getAttribute("href") === `#${current.id}`) link.setAttribute("aria-current", "true");
                else link.removeAttribute("aria-current");
            });
        };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <main className="services-page" id="main-content" tabIndex={-1}>
          <section className="pendulum-page pd" ref={root} aria-label="Website services animation">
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
                <span className="pendulum-copy-phone">Custom digital solutions built around your business.</span>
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
              <div className="services-showcase">
              <div className="services-directory-intro" data-services-reveal>
                <div>
                  <h2 id="services-heading">Pick your kind of website</h2>
                </div>
                <p className="services-directory-note">All custom-coded around your business. Choose a service to explore the detail.</p>
              </div>
              <div className="services-directory-layout">
              <nav className="services-directory-nav" aria-label="Website types">
                <ol>
                  {SERVICE_OFFERINGS.map((service) => (
                    <li key={service.id}>
                      <a href={`#service-${service.id}`} onClick={scrollToService}>
                        <span className="services-nav-index">{SERVICE_DETAILS[service.id].index}</span>
                        <span>{service.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <ol className="services-grid">
                {SERVICE_OFFERINGS.map((service) => (
                    <li key={service.id} id={`service-${service.id}`} className={`services-card services-card--${service.id}`} data-services-reveal>
                      {/* For now a click goes to the enquiry form; the href stays for search engines and new tabs. */}
                      <a className="services-card-link" href={`/services/${service.slug}/`} onClick={(event) => askAbout(event, PROJECT_TYPES[service.id])}>
                        <span className="services-card-visual">
                          <img src={SERVICE_VISUALS[service.id].image} alt={SERVICE_VISUALS[service.id].alt} width="1586" height="992" loading="lazy" decoding="async" />
                        </span>
                        <span className="services-card-content">
                          <span className="services-card-top">
                            <span>{SERVICE_DETAILS[service.id].badge}</span>
                          </span>
                          <span className="services-card-main">
                            <span className="services-card-title">{service.label}</span>
                            <span className="services-card-teaser">{SERVICE_DETAILS[service.id].detail}</span>
                          </span>
                          <span className="services-card-footer">
                            <span className="services-card-price">{getServicePriceLabel(service)}</span>
                            <span className="services-card-action">Explore service <img className="services-card-arrow" src={arrowIcon} alt="" width="1080" height="1350" /></span>
                          </span>
                        </span>
                      </a>
                    </li>
                ))}
              </ol>
              </div>
              </div>
            </div>
          </section>
          <section className="services-journey" id="how-we-work" aria-labelledby="services-journey-heading">
            <div className="services-shell">
              <div className="services-journey-intro">
                <h2 id="services-journey-heading">From first idea to <span className="services-journey-highlight">live website.<svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path d="M 3 12 Q 150 1 297 10" /></svg></span></h2>
                <p>Four clear steps, with you involved at every stage.</p>
              </div>
              <div className="services-journey-timeline" ref={journey}>
                <svg className="services-journey-route" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
                  <path className="services-journey-route-progress" d="M 0 100 Q 125 -100 250 100 Q 375 -100 500 100 Q 625 -100 750 100" />
                </svg>
                <svg className="services-journey-drop" aria-hidden="true"><path /></svg>
                <span className="services-journey-marker" aria-hidden="true" />
                <ol className="services-journey-steps">
                  {SERVICE_JOURNEY.map((step, index) => (
                    <li key={step.title} className="services-journey-step">
                      <span className="services-journey-number">{String(index + 1).padStart(2, "0")}</span>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
          <section className="services-finder-section" aria-labelledby="finder-heading">
            <div className="services-shell">
              <ServiceFinder
                projects={Object.fromEntries(Object.entries(SERVICE_PROJECTS).map(([service, id]) => [service, PROJECTS.find((item) => item.id === id)]))}
                onQuiz={openEstimator}
                onChat={openChatbot}
                onExplore={(event, id) => askAbout(event, PROJECT_TYPES[id])}
              />
            </div>
          </section>
          <ServicesCompare />
          <ServicesBudget />
          <FallingChips />
          <ServicesContact />
          <EstimatorHost />
        </main>
    );
}
