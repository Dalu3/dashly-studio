import { useState } from "react";
import commerceImage from "../../assets/services/e-commerce.webp";
import catalogueImage from "../../assets/services/catalogue-website.webp";
import websiteImage from "../../assets/services/multi-page-website.webp";
import applicationImage from "../../assets/services/web-application.webp";
import { useBreakpointUp } from "../../hooks/useMediaQuery";
import styles from "./Audience.module.css";

// Reuse the studio’s service illustrations across the business categories.
const AUDIENCE = [
    {
        title: "Retailers & manufacturers",
        text: "We build custom product catalogues, interactive product configurators, wholesale ordering portals and quotation tools to help businesses showcase their products, manage enquiries and simplify B2B sales.",
        image: catalogueImage,
    },
    {
        title: "Service-based businesses",
        text: "We develop websites with online booking systems, interactive price calculators, custom enquiry forms, customer portals and automated reminders to simplify daily operations and improve customer experience.",
        image: websiteImage,
    },
    {
        title: "E-commerce businesses",
        text: "We build custom online shops with product recommendation quizzes, personalised product bundles, advanced filtering, custom promotion systems, subscriptions and loyalty programmes to improve the shopping experience and support sales growth.",
        image: commerceImage,
    },
    {
        title: "Growing businesses",
        text: "We help businesses expand beyond their existing website capabilities with custom dashboards, CRM integrations, workflow automation, advanced analytics and digital tools built around their business processes.",
        image: applicationImage,
    },
];

const DEFAULT_INDEX = 2;

function Audience() {
    const accordion = useBreakpointUp("xl");
    const [hovered, setHovered] = useState(null);
    const [focused, setFocused] = useState(null);
    const activeIndex = hovered ?? focused ?? DEFAULT_INDEX;

    return (
        <section aria-labelledby="about-audience" className={styles.section}>
            <h2 className={styles.title} id="about-audience">Who we build for</h2>
            <ul
                className={styles.deck}
                onPointerLeave={(event) => {
                    // A lifted finger also "leaves"; a tapped card stays open.
                    if (event.pointerType !== "touch") setHovered(null);
                }}
            >
                {AUDIENCE.map(({ title, text, image }, index) => {
                    const active = activeIndex === index;
                    const panelId = `audience-panel-${index + 1}`;

                    return (
                        <li
                            key={title}
                            className={styles.card}
                            data-active={active}
                            onPointerEnter={() => setHovered(index)}
                        >
                            <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                            <div className={styles.visual}>
                                {/* A folded photo has no visible area, so lazy loading would wait for the hover. */}
                                <img src={image} alt="" loading={accordion ? "eager" : "lazy"} decoding="async" />
                            </div>
                            <span className={styles.gap} aria-hidden="true" />
                            <h3 className={styles.heading}>
                                {accordion ? (
                                    <button
                                        type="button"
                                        className={styles.toggle}
                                        aria-expanded={active}
                                        aria-controls={panelId}
                                        onClick={() => setHovered(index)}
                                        onFocus={(event) => {
                                            if (!event.currentTarget.matches(":focus-visible")) return;
                                            // The latest input wins over a resting cursor.
                                            setHovered(null);
                                            setFocused(index);
                                        }}
                                        onBlur={() => setFocused(null)}
                                    >
                                        {title}
                                    </button>
                                ) : title}
                            </h3>
                            <div className={styles.panel} id={panelId}>
                                <div className={styles.panelClip}>
                                    <p className={styles.text}>{text}</p>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

export default Audience;
