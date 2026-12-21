import { useState } from "react";
import { ArrowControl } from "../ui/ArrowControl.jsx";
import styles from "./ServiceTabs.module.css";

const GROUPS = [
    {
        id: "websites",
        title: "Websites & E-commerce",
        keepTogether: "E-commerce",
        items: [
            "Custom business websites",
            "E-commerce websites",
            "Product catalogue websites",
            "Landing pages",
            "Website redesigns",
        ],
    },
    {
        id: "functionality",
        title: "Custom Functionality",
        items: [
            "Product configurators",
            "Product recommendation quizzes",
            "Advanced promotion systems",
            "Booking systems",
            "Interactive calculators",
            "AI-powered chatbots",
        ],
    },
    {
        id: "automation",
        title: "Business Automation",
        items: [
            "CRM & API integrations",
            "Custom dashboards",
            "Customer portals",
            "Workflow automation",
            "Automated notifications",
            "Order management systems",
        ],
    },
    {
        id: "support",
        title: "Optimisation & Support",
        items: [
            "Technical SEO",
            "Performance optimisation",
            "Analytics & tracking",
            "Website maintenance",
            "Bug fixes & improvements",
            "Ongoing development",
        ],
    },
];

const KEY_STEPS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/** Numbered service categories with the chosen category's list beside them. */
export default function ServiceTabs() {
    const [active, setActive] = useState(0);

    const onKeyDown = (event) => {
        const step = KEY_STEPS[event.key];
        if (!step) return;
        event.preventDefault();
        const next = (active + step + GROUPS.length) % GROUPS.length;
        setActive(next);
        document.getElementById(`service-tab-${GROUPS[next].id}`)?.focus();
    };

    return (
        <section className={styles.section} aria-labelledby="service-tabs-title">
            <h2 className={styles.heading} id="service-tabs-title">
                What we <span className={styles.accent}>work with</span>
            </h2>

            <a className={styles.action} href="/services/">
                Explore services
                <ArrowControl />
            </a>

            <div className={styles.tabs} role="tablist" aria-orientation="vertical" aria-labelledby="service-tabs-title">
                {GROUPS.map(({ id, title, keepTogether }, index) => (
                    <button
                        type="button"
                        role="tab"
                        className={styles.tab}
                        id={`service-tab-${id}`}
                        key={id}
                        aria-selected={index === active}
                        aria-controls={`service-panel-${id}`}
                        tabIndex={index === active ? 0 : -1}
                        onClick={() => setActive(index)}
                        onKeyDown={onKeyDown}
                    >
                        <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                        <span className={styles.title}>
                            {keepTogether ? <>{title.replace(keepTogether, "")}<span className={styles.keep}>{keepTogether}</span></> : title}
                        </span>
                    </button>
                ))}
            </div>

            <div className={styles.panels}>
                {GROUPS.map(({ id, items }, index) => (
                    <div
                        className={styles.panel}
                        role="tabpanel"
                        id={`service-panel-${id}`}
                        key={id}
                        aria-labelledby={`service-tab-${id}`}
                        hidden={index !== active}
                    >
                        {/* Placeholder until the final renders are supplied. */}
                        <div className={styles.visual} aria-hidden="true">3D website render</div>
                        <ul className={styles.list} role="list">
                            {items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
