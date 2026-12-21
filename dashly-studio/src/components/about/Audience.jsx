import { useCallback, useEffect, useRef, useState } from "react";
import commerceImage from "../../assets/services/e-commerce.webp";
import catalogueImage from "../../assets/services/catalogue-website.webp";
import websiteImage from "../../assets/services/multi-page-website.webp";
import applicationImage from "../../assets/services/web-application.webp";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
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
const HOVER_DELAY = 150;

function Audience() {
    const [activeIndex, setActiveIndex] = useState(DEFAULT_INDEX);
    const sideBySide = useBreakpointUp("lg");
    const openIndex = sideBySide && activeIndex === null ? DEFAULT_INDEX : activeIndex;
    const hover = useRef({ index: null, timeout: null });
    const deckRef = useRef(null);

    const cancelHover = useCallback(() => {
        window.clearTimeout(hover.current.timeout);
        hover.current = { index: null, timeout: null };
    }, []);

    useEffect(() => cancelHover, [cancelHover]);

    useEffect(() => {
        const deck = deckRef.current;
        if (!sideBySide || !deck) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting && !deck.querySelector("a:focus-visible")) {
                cancelHover();
                setActiveIndex(DEFAULT_INDEX);
            }
        });
        observer.observe(deck);
        return () => observer.disconnect();
    }, [cancelHover, sideBySide]);

    const selectOnHover = (event, index) => {
        // Ignore layout-driven pointer events and brief passes across cards.
        if (!sideBySide || event.pointerType !== "mouse" || !(event.movementX || event.movementY)) return;
        if (hover.current.index === index) return;

        cancelHover();
        if (index === openIndex) return;

        hover.current = {
            index,
            timeout: window.setTimeout(() => {
                hover.current = { index: null, timeout: null };
                setActiveIndex(index);
            }, HOVER_DELAY),
        };
    };

    return (
        <section aria-labelledby="about-audience" className={styles.section}>
            <h2 className={styles.title} id="about-audience">Who we work with</h2>
            <ul
                ref={deckRef}
                className={styles.deck}
                onPointerLeave={(event) => {
                    cancelHover();
                    if (sideBySide && event.pointerType === "mouse" && !event.currentTarget.querySelector(":focus-visible")) {
                        setActiveIndex(DEFAULT_INDEX);
                    }
                }}
            >
                {AUDIENCE.map(({ title, text, image }, index) => {
                    const open = openIndex === index;
                    const panelId = `audience-panel-${index + 1}`;

                    return (
                        <li
                            key={title}
                            className={styles.card}
                            data-open={open}
                            onPointerMove={(event) => selectOnHover(event, index)}
                            onPointerLeave={cancelHover}
                        >
                            <div className={styles.visual}>
                                <img src={image} alt="" loading="lazy" decoding="async" />
                            </div>
                            <h3>
                                <button
                                    type="button"
                                    className={styles.toggle}
                                    aria-label={title}
                                    aria-expanded={open}
                                    aria-controls={panelId}
                                    onClick={() => {
                                        cancelHover();
                                        setActiveIndex(!sideBySide && open ? null : index);
                                    }}
                                >
                                    <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                                    <span className={styles.cardTitle}>{title}</span>
                                    <span className={styles.closedTitle} aria-hidden="true">{title}</span>
                                </button>
                            </h3>
                            <div className={styles.panel} id={panelId}>
                                <div className={styles.panelClip}>
                                    <div className={styles.panelContent}>
                                        <p className={styles.text}>{text}</p>
                                        <div className={styles.foot}>
                                            <TextArrowAction href="/#contact" className={styles.talk}>
                                                Let’s talk
                                            </TextArrowAction>
                                        </div>
                                    </div>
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
