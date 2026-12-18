// @refresh reset
// The pendulum owns inline transforms and its canvas. Remount on Fast Refresh
// so React cannot reuse an animated DOM node for a different decorative layer.
import { Fragment, useEffect, useRef, useState } from "react";
import { createPendulum } from "./engine";
import { getServiceHref, SERVICE_OFFERINGS } from "../../data/services";
import { SERVICE_DETAILS } from "../../data/serviceDetails";
import { SERVICE_JOURNEY } from "../../data/servicesPage.js";
import { PROJECTS } from "../selected-work/projects";
import { ServiceFinder } from "./ServiceFinder.jsx";
import { FallingChips } from "./FallingChips.jsx";
import { ServicesCompare } from "./ServicesCompare.jsx";
// Hidden for now: "We work with your budget" block. Restore the import and the element below to bring it back.
// import { ServicesBudget } from "./ServicesBudget.jsx";
import ServicesContact from "../contact/ServicesContact";
import { EstimatorHost } from "../estimator/EstimatorHost.jsx";
import { openEstimator } from "../estimator/estimatorEvents.js";
import { getServicePriceLabel } from "../estimator/pricingConfig.js";
import { navigateToHash, scrollToHash } from "../../utils/scrollToHash";
import { PROJECT_TYPE_SELECT_EVENT } from "../../constants/projectTypes";
import arrowIcon from "../../assets/arrow.svg";
import catalogueProjectImage from "../../assets/services/sowhite-catalogue-en.webp";


// The real project shown for each service, on its card and in the finder.
const SERVICE_PROJECT_IDS = {
    landing: "digital-cv",
    "multi-page": "private-practice",
    catalogue: "sowhite",
    ecommerce: "sowhite",
    "web-application": "for-people",
};

const SERVICE_PROJECTS = Object.fromEntries(
    Object.entries(SERVICE_PROJECT_IDS).map(([service, id]) => {
        const project = PROJECTS.find((item) => item.id === id);

        if (service === "catalogue" && project) {
            return [service, {
                ...project,
                image: catalogueProjectImage,
                imageAlt: "The English SoWhite homepage displayed on a tablet",
                width: 1642,
                height: 958,
            }];
        }

        return [service, project];
    }),
);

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
    // The form is many screens below, where native smooth scrolling rushes.
    navigateToHash(event, "#contact", "/services", { glide: true });
}

/** Eases a row sideways over ~0.7s (native smooth scroll is short and stops dead).
 *  A touch or sideways wheel on the row cancels it, so the user always wins.
 *  A vertical wheel over the row is only scrolling the page. */
const rowGlides = new WeakMap();
function glideRow(row, target) {
    rowGlides.get(row)?.();
    const from = row.scrollLeft;
    const to = Math.max(0, Math.min(target, row.scrollWidth - row.clientWidth));
    if (Math.abs(to - from) < 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { row.scrollLeft = to; return; }
    const duration = 700;
    const start = performance.now();
    let frame = 0;
    const stop = () => { cancelAnimationFrame(frame); row.removeEventListener("touchstart", stop); row.removeEventListener("wheel", onWheel); rowGlides.delete(row); };
    const onWheel = (event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) stop(); };
    const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // easeInOutCubic
        row.scrollLeft = from + (to - from) * eased;
        if (t < 1) frame = requestAnimationFrame(step); else stop();
    };
    row.addEventListener("touchstart", stop, { passive: true });
    row.addEventListener("wheel", onWheel, { passive: true });
    rowGlides.set(row, stop);
    frame = requestAnimationFrame(step);
}

/** Scrolls until a stacked card sits in its stuck place. A stacked card reports
 *  the place it is stuck at, not where it belongs in the list, so measuring it
 *  makes the page barely move. Work out its natural place from the list instead. */
function scrollToStackedCard(card) {
    const grid = card.parentElement;
    const cards = [...grid.children];
    const style = getComputedStyle(grid);
    const gap = Number.parseFloat(style.rowGap) || 0;
    const before = cards.slice(0, cards.indexOf(card)).reduce((sum, item) => sum + item.getBoundingClientRect().height + gap, 0);
    const stuckAt = Number.parseFloat(getComputedStyle(card).top) || 0;
    const top = window.scrollY + grid.getBoundingClientRect().top + before - stuckAt;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

/** Glides to a service card from the side menu instead of jumping to it. */
function scrollToService(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const hash = event.currentTarget.getAttribute("href");
    window.history.pushState({}, "", hash);
    const card = document.getElementById(hash.slice(1));
    if (card && getComputedStyle(card).position === "sticky") {
        scrollToStackedCard(card);
        return;
    }
    scrollToHash(hash);
}

/** Phones: a stacked card that is not fully open (not in its stuck place, or
 *  covered by the next card) opens on the first tap. A card taller than a short
 *  screen still counts as open, as scrolling cannot show more of it. */
function isCardFullyOpen(card) {
    const rect = card.getBoundingClientRect();
    const stuckAt = Number.parseFloat(getComputedStyle(card).top) || 0;
    const next = card.nextElementSibling;
    const covered = next && next.getBoundingClientRect().top < rect.bottom - 2;
    return Math.abs(rect.top - stuckAt) <= 4 && !covered;
}

/** A tap on "Get in touch" goes to the form. A tap elsewhere on a card first
 *  opens it fully if it is not. */
function onServiceCardClick(event, projectType) {
    const card = event.currentTarget.closest(".services-card");
    const onAction = event.target.closest(".services-card-action");
    if (!onAction && card && getComputedStyle(card).position === "sticky" && !isCardFullyOpen(card)) {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        scrollToStackedCard(card);
        return;
    }
    askAbout(event, projectType);
}

const SHORT_LABELS = {"multi-page": "Multi-Page", catalogue: "Catalogue", "web-application": "Web App" };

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
    const directory = useRef(null);
    const nav = useRef(null);
    const [activeServiceId, setActiveServiceId] = useState(SERVICE_OFFERINGS[0].id);
    // A tapped pill lights up at once and keeps the highlight while the page glides
    // to its card, so the pills in between do not flash on the way.
    const pinned = useRef(null);

    // In-app browsers such as Telegram resize the page itself as their bars hide
    // and show, which moves even svh sizes. On touch screens the hero and the
    // card stack keep the first measurement until the width changes (rotation).
    // Declared before the pendulum starts, so it measures the held size.
    useEffect(() => {
        const hero = root.current;
        const page = hero.closest(".services-page");
        if (!page || !window.matchMedia("(pointer: coarse)").matches) return undefined;

        let width = 0;
        const release = () => {
            hero.style.removeProperty("height");
            hero.style.removeProperty("--pendulum-text-lift");
            page.style.removeProperty("--services-screen");
        };
        const hold = () => {
            if (window.innerWidth === width) return;
            width = window.innerWidth;
            release();

            const probe = document.createElement("div");
            probe.style.cssText = "position:absolute;visibility:hidden;height:100svh";
            page.append(probe);
            const screen = probe.offsetHeight;
            probe.remove();

            // The lift also changes at height breakpoints, so it is held too.
            const lift = getComputedStyle(hero).getPropertyValue("--pendulum-text-lift").trim();
            if (lift.endsWith("svh")) hero.style.setProperty("--pendulum-text-lift", `${(screen * Number.parseFloat(lift)) / 100}px`);
            hero.style.height = `${screen}px`;
            page.style.setProperty("--services-screen", `${screen}px`);
        };

        hold();
        window.addEventListener("resize", hold);
        return () => {
            window.removeEventListener("resize", hold);
            release();
        };
    }, []);

    // Phone browsers show the page's own background behind their see-through
    // bars and in areas not painted yet. It is light, so over the dark cards
    // block it flickered white. Match it while that block fills the screen.
    useEffect(() => {
        const section = directory.current.closest(".services-directory");
        if (!("IntersectionObserver" in window)) return undefined;

        const html = document.documentElement;
        const theme = document.querySelector('meta[name="theme-color"]');
        const lightTheme = theme?.content;
        const paint = (dark) => {
            html.classList.toggle("is-over-dark", dark);
            if (theme) theme.content = dark ? getComputedStyle(section).backgroundColor : lightTheme;
        };
        // Only the middle of the screen counts, so it flips as the block's edge passes it.
        const observer = new IntersectionObserver(([entry]) => paint(entry.isIntersecting), { rootMargin: "-45% 0px" });
        observer.observe(section);
        return () => {
            observer.disconnect();
            paint(false);
        };
    }, []);

    useEffect(() => {
        const element = journey.current;
        if (!element) return undefined;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const wide = window.matchMedia("(min-width: 64rem)");
        const steps = [...element.querySelectorAll(".services-journey-step")];
        const drop = element.querySelector(".services-journey-drop path");
        const dropLine = element.querySelector(".services-journey-drop");
        const marker = element.querySelector(".services-journey-marker");
        const section = element.closest(".services-journey");
        const route = element.querySelector(".services-journey-route-progress");
        let frame = 0;
        // Measured only when the layout changes, not on every scroll frame.
        let centres = [], radius = 0, routeLength = 0;
        // What is drawn glides towards where the scroll says it should be, so a
        // mouse wheel step does not make the dot jump.
        let shown = null, previous = 0, underlined = "";

        // Below the desktop layout the steps stack, so the same bouncing line runs downwards.
        // Its height follows the text, so it is drawn from where the numbers actually sit.
        const measure = () => {
            if (wide.matches) {
                routeLength = route.getTotalLength();
                return;
            }
            radius = steps[0].querySelector(".services-journey-number").offsetWidth / 2;
            centres = steps.map((step) => step.offsetTop + radius);
            drop.setAttribute("d", centres.slice(1).reduce(
                (path, y, index) => `${path} Q ${radius * 4} ${(centres[index] + y) / 2} ${radius} ${y}`,
                `M ${radius} ${centres[0]}`,
            ));
        };

        /** 0..1 along the line on desktop; the dot's height in px when the steps stack. */
        const target = (bounds) => {
            if (!wide.matches) return Math.max(centres[0], Math.min(centres[centres.length - 1], window.innerHeight * 0.6 - bounds.top));
            return Math.max(0, Math.min(1, (window.innerHeight * 0.78 - bounds.top) / (window.innerHeight * 0.5)));
        };

        const draw = (value) => {
            if (!wide.matches) {
                const next = Math.max(1, centres.findIndex((centre) => centre >= value));
                const along = (value - centres[next - 1]) / (centres[next] - centres[next - 1]);
                // Set on the two moving parts only, so Safari does not restyle the text too.
                marker.style.setProperty("--journey-drop-x", `${radius + radius * 6 * along * (1 - along)}px`);
                marker.style.setProperty("--journey-drop-y", `${value}px`);
                dropLine.style.setProperty("--journey-drop-y", `${value}px`);
                steps.forEach((step, index) => step.classList.toggle("is-reached", value >= centres[index]));
                return;
            }
            const point = route.getPointAtLength(routeLength * value);
            element.style.setProperty("--journey-marker-x", `${point.x / 10}%`);
            element.style.setProperty("--journey-marker-y", String(point.y));
            steps.forEach((step, index) => step.classList.toggle("is-reached", value >= index / 3));
        };

        const update = (now) => {
            frame = 0;
            const bounds = element.getBoundingClientRect();
            if (still) return;
            const underline = Math.max(0, Math.min(1, (window.innerHeight * 0.78 - bounds.top) / (window.innerHeight * 0.5)));
            const drawn = String(Math.min(1, underline * 3));
            if (drawn !== underlined) { section.style.setProperty("--journey-underline", drawn); underlined = drawn; }
            const goal = target(bounds);
            // Off screen there is nothing to glide, so go straight to the end state.
            const onScreen = bounds.bottom > 0 && bounds.top < window.innerHeight;
            const elapsed = previous ? Math.min(64, now - previous) : 16;
            if (!onScreen && shown === goal) return;
            shown = shown === null || !onScreen ? goal : shown + (goal - shown) * (1 - Math.exp(-elapsed / 90));
            const settled = Math.abs(goal - shown) < (wide.matches ? 0.002 : 0.5);
            if (settled) shown = goal;
            draw(shown);
            previous = settled ? 0 : now;
            if (!settled) schedule();
        };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
        const relayout = () => { measure(); shown = null; schedule(); };
        measure();
        update(performance.now());
        const observer = new ResizeObserver(relayout);
        observer.observe(element);
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", relayout);
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", relayout);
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
                { text: "Need more sales?", link: "/#contact" },
                { text: "Need a web app?", link: "/#contact" },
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

    useEffect(() => {
        const grid = directory.current;
        const cards = [...grid.children];
        const compact = window.matchMedia("(max-width: 63.999rem)");
        let frame = 0;
        const update = () => {
            frame = 0;
            const style = getComputedStyle(cards[0]);
            // On narrow screens, track the card covering the centre of the reading area
            // while it slides over the previous card.
            const navigationBottom = nav.current.parentElement.getBoundingClientRect().bottom;
            const line = compact.matches
                ? (navigationBottom + window.innerHeight) / 2
                : Number.parseFloat(style.top) + 1;
            const bounds = grid.getBoundingClientRect();
            if (bounds.top > line || bounds.bottom <= line) return;

            const current = cards.findLast((card) => card.getBoundingClientRect().top <= line);
            if (!current) return;
            const id = current.id.slice("service-".length);
            const pin = pinned.current;
            if (pin) {
                if (id === pin.id || performance.now() > pin.until) pinned.current = null;
                else return;
            }
            setActiveServiceId(id);
        };
        const release = () => { pinned.current = null; };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        // The user taking over the scroll ends the pin.
        window.addEventListener("touchstart", release, { passive: true });
        window.addEventListener("wheel", release, { passive: true });
        return () => {
            window.removeEventListener("touchstart", release);
            window.removeEventListener("wheel", release);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    useEffect(() => {
        const row = nav.current;
        const link = row.querySelector('[aria-current="true"]');
        if (link && row.scrollWidth > row.clientWidth) {
            const rowBounds = row.getBoundingClientRect();
            const itemBounds = link.parentElement.getBoundingClientRect();
            const target = row.scrollLeft + itemBounds.left - rowBounds.left
                - (row.clientWidth - itemBounds.width) / 2;
            glideRow(row, target);
        }
        return () => rowGlides.get(row)?.();
    }, [activeServiceId]);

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
            {/* Not a link: clicking the headline must not jump to the form.
                Only the chips and the finder actions lead there. The engine
                still writes href / aria-label here, which do nothing on a div. */}
            <div key="headline-link" className="pd-hit" aria-hidden="true" />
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
                    <li><a href={getServiceHref(service)} onClick={(event) => askAbout(event, PROJECT_TYPES[service.id])}>{SHORT_LABELS[service.id] ?? service.label}</a></li>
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
                <ol ref={nav}>
                  {SERVICE_OFFERINGS.map((service) => (
                    <li key={service.id}>
                      <a href={`#service-${service.id}`} onClick={(event) => {
                        scrollToService(event);
                        if (event.defaultPrevented) {
                          pinned.current = { id: service.id, until: performance.now() + 1800 };
                          setActiveServiceId(service.id);
                        }
                      }} aria-current={activeServiceId === service.id ? "true" : undefined}>
                        <span className="services-nav-index">{SERVICE_DETAILS[service.id].index}</span>
                        <span>{service.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <ol className="services-grid" ref={directory}>
                {SERVICE_OFFERINGS.map((service) => (
                    <li key={service.id} id={`service-${service.id}`} className={`services-card services-card--${service.id}`}>
                      {/* For now a click goes to the enquiry form; the href covers new tabs. */}
                      <a className="services-card-link" href={getServiceHref(service)} onClick={(event) => onServiceCardClick(event, PROJECT_TYPES[service.id])}>
                        <span className="services-card-visual">
                          <img
                            src={SERVICE_PROJECTS[service.id].image}
                            alt={SERVICE_PROJECTS[service.id].imageAlt}
                            width={SERVICE_PROJECTS[service.id].width}
                            height={SERVICE_PROJECTS[service.id].height}
                            loading="lazy"
                            decoding="async"
                          />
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
                            <span className="services-card-action">Get in touch <img className="services-card-arrow" src={arrowIcon} alt="" width="1080" height="1350" /></span>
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
                projects={SERVICE_PROJECTS}
                onQuiz={openEstimator}
                onChat={openChatbot}
                onExplore={(event, id) => askAbout(event, PROJECT_TYPES[id])}
              />
            </div>
          </section>
          <ServicesCompare />
          {/* <ServicesBudget /> */}
          <FallingChips />
          <ServicesContact />
          <EstimatorHost />
        </main>
    );
}
