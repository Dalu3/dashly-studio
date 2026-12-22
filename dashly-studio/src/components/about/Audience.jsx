import { useState } from "react";
import commerceImage from "../../assets/services/e-commerce.webp";
import catalogueImage from "../../assets/services/catalogue-website.webp";
import websiteImage from "../../assets/services/multi-page-website.webp";
import applicationImage from "../../assets/services/web-application.webp";
import { useBreakpointUp } from "../../hooks/useMediaQuery";
import { ABOUT_AUDIENCE } from "../../data/aboutPage.js";
import styles from "./Audience.module.css";

// Reuse the studio’s service illustrations across the business categories.
const IMAGES = {
    retail: catalogueImage,
    services: websiteImage,
    ecommerce: commerceImage,
    growing: applicationImage,
};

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
                {ABOUT_AUDIENCE.map(({ id, title, text, imageAlt }, index) => {
                    const active = activeIndex === index;
                    const panelId = `audience-panel-${index + 1}`;

                    return (
                        <li
                            key={id}
                            className={styles.card}
                            data-active={active}
                            onPointerEnter={() => setHovered(index)}
                        >
                            <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                            <div className={styles.visual}>
                                {/* A folded photo has no visible area, so lazy loading would wait for the hover. */}
                                <img src={IMAGES[id]} alt={imageAlt} loading={accordion ? "eager" : "lazy"} decoding="async" />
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
