import { useEffect, useRef } from "react";
import { createChipsPhysics } from "./chipsPhysics";
import { navigateToHash } from "../../utils/scrollToHash";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import "./FallingChips.css";

const MARK = `${import.meta.env.BASE_URL}images/dashly-pendulum-mark.svg`;

// Listed in drop order: the first ones land at the bottom of the pile.
// Phones have room for fewer, so the ones marked `extra` are hidden there.
const CHIPS = [
    { label: "Discovery call", tone: "light", extra: true },
    { label: "Domain & hosting", tone: "dark", extra: true },
    { label: "Strategy & planning", tone: "dark" },
    { label: "Wireframes", tone: "pale", extra: true },
    { label: "UI/UX design", tone: "light" },
    { mark: true, tone: "dark" },
    { label: "Custom code", tone: "dark" },
    { label: "Speed optimisation", tone: "light", extra: true },
    { label: "Responsive design", tone: "pale" },
    { label: "Site structure", tone: "light", extra: true },
    { label: "Enquiry forms", tone: "dark", extra: true },
    { label: "Analytics", tone: "light", extra: true },
    { label: "Landing pages", tone: "pale", extra: true },
    { mark: true, tone: "light", extra: true },
    { label: "E-commerce", tone: "light" },
    { label: "Online payments", tone: "pale", extra: true },
    { label: "Web apps", tone: "dark" },
    { label: "Testing before launch", tone: "pale", extra: true },
    { label: "CMS you can update", tone: "dark", extra: true },
    { label: "Launch & support", tone: "light" },
    { label: "SEO setup", tone: "pale" },
    { label: "Chatbots", tone: "dark" },
    { label: "Feature upgrades", tone: "pale" },
];

// The drop plays once per page load: coming back to the page from elsewhere on
// the site finds the pile where it was left.
let savedPile = null;

export function FallingChips() {
    const section = useRef(null);
    const stage = useRef(null);

    useEffect(() => {
        // With reduced motion the chips stay as a plain wrapped list.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
        if (!("IntersectionObserver" in window) || !("ResizeObserver" in window)) return undefined;

        const block = section.current;
        const list = stage.current;
        let physics = null;
        let cancelled = false;

        block.classList.add("is-live");
        // Chip sizes depend on the web font, so measure once it has loaded.
        document.fonts.ready.then(() => {
            if (!cancelled) physics = createChipsPhysics(list, Array.from(list.children), savedPile);
        });

        return () => {
            cancelled = true;
            savedPile = physics?.snapshot() ?? savedPile;
            physics?.destroy();
            block.classList.remove("is-live");
        };
    }, []);

    return (
        <section className="services-chips" ref={section} aria-labelledby="services-chips-heading">
            <div className="services-chips-copy">
                <h2 id="services-chips-heading">Everything your website needs.</h2>
                <p>We plan, design and build your website, then keep supporting it after launch.</p>
                <TextArrowAction className="services-chips-cta" href="#contact" onClick={(event) => navigateToHash(event, "#contact", "/services")}>
                    Get in touch
                </TextArrowAction>
            </div>
            <ul className="services-chips-stage" ref={stage}>
                {CHIPS.map((chip, index) => (
                    <li
                        key={chip.label ?? index}
                        className={`services-chip services-chip--${chip.tone}${chip.mark ? " services-chip--mark" : ""}${chip.extra ? " services-chip--extra" : ""}`}
                        aria-hidden={chip.mark || undefined}
                    >
                        {chip.mark ? <img src={MARK} alt="" draggable="false" /> : chip.label}
                    </li>
                ))}
            </ul>
        </section>
    );
}
