import { useCallback, useState } from "react";
import commerceImage from "../../assets/services/e-commerce.webp";
import catalogueImage from "../../assets/services/catalogue-website.webp";
import websiteImage from "../../assets/services/multi-page-website.webp";
import applicationImage from "../../assets/services/web-application.webp";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useScrollTrack } from "./useScrollTrack";
import styles from "./Audience.module.css";

// Reuse the studio’s service illustrations across the business categories.
const AUDIENCE = [
    {
        title: "Online shops",
        label: "Online shops",
        text: "You sell products and a template is holding you back: special offers, configurable kits or a checkout that works your way.",
        tags: ["E-commerce", "Payments"],
        image: commerceImage,
    },
    {
        title: "Product businesses with large ranges",
        label: "Product catalogues",
        text: "Your catalogue is big, or you have trade prices. Customers need to find the right product quickly and ask for it easily.",
        tags: ["Catalogue", "Enquiries"],
        image: catalogueImage,
    },
    {
        title: "Practices and service providers",
        label: "Service providers",
        text: "People check you out online before they get in touch. You need a site that explains what you do and earns their trust.",
        tags: ["Business website", "Booking"],
        image: websiteImage,
    },
    {
        title: "Founders with a web product",
        label: "Web product founders",
        text: "You have an idea or a young product and need a fast, clear website or web app that can grow with it.",
        tags: ["Web app", "Landing page"],
        image: applicationImage,
    },
];

function Audience() {
    const stacked = useMediaQuery("(min-width: 64rem) and (min-height: 44rem) and (prefers-reduced-motion: no-preference)");
    const [activeIndex, setActiveIndex] = useState(0);
    const updateActiveIndex = useCallback((progress) => {
        setActiveIndex(Math.round(progress * (AUDIENCE.length - 1)));
    }, []);
    const trackRef = useScrollTrack("--cards", stacked, updateActiveIndex);

    const selectCard = (index) => {
        const track = trackRef.current;
        const { top, height } = track.getBoundingClientRect();
        const distance = height - track.firstElementChild.offsetHeight;
        window.scrollTo({
            top: window.scrollY + top + distance * index / (AUDIENCE.length - 1),
            behavior: "smooth",
        });
    };

    return (
        <section aria-labelledby="about-audience">
            <div className={styles.track} ref={trackRef} style={{ "--count": AUDIENCE.length }}>
                <div className={styles.stage}>
                    <div className={styles.intro}>
                        <h2 className={styles.title} id="about-audience">We build for:</h2>
                        {stacked && (
                            <nav aria-label="Business types" className={styles.navigation}>
                                <ol className={styles.options}>
                                    {AUDIENCE.map(({ label }, index) => (
                                        <li key={label}>
                                            <button
                                                type="button"
                                                className={styles.option}
                                                aria-current={activeIndex === index ? "true" : undefined}
                                                aria-controls={`audience-card-${index + 1}`}
                                                onClick={() => selectCard(index)}
                                            >
                                                <span className={styles.optionNumber} aria-hidden="true">0{index + 1}</span>
                                                <span>{label}</span>
                                            </button>
                                        </li>
                                    ))}
                                </ol>
                            </nav>
                        )}
                    </div>
                    <ul className={styles.deck}>
                        {AUDIENCE.map(({ title, text, tags, image }, index) => (
                            <li id={`audience-card-${index + 1}`} key={title} style={{ "--index": index }}>
                                <div className={styles.card}>
                                    <div className={styles.body}>
                                        <h3>{title}</h3>
                                        <div className={styles.visual}>
                                            <img src={image} alt="" loading="lazy" decoding="async" />
                                        </div>
                                        <p className={styles.text}>{text}</p>
                                    </div>
                                    <div className={styles.foot}>
                                        <ul className={styles.tags}>
                                            {tags.map((tag) => (
                                                <li key={tag}>{tag}</li>
                                            ))}
                                        </ul>
                                        <TextArrowAction href="/#contact" className={styles.talk}>
                                            Let’s talk
                                        </TextArrowAction>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default Audience;
