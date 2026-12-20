import websitesImage from "../../assets/services/multi-page-website.webp";
import designImage from "../../assets/work/sowhite-store-collage-en.webp";
import { screenUrl } from "../sowhite/screenUrl.js";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import styles from "./Capabilities.module.css";

const LAUNCH_ICONS = {
    "Domain & hosting connection": "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c-2.4 2.5-3.6 5.5-3.6 9s1.2 6.5 3.6 9c2.4-2.5 3.6-5.5 3.6-9S14.4 5.5 12 3Z",
    "Basic SEO setup": "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.2 15.2 20 20M8 10.5h5M10.5 8v5",
    "SEO & analytics setup": "M4 4v16h16M8 16v-3m4 3v-6m4 6V7M8 8l4-3 4 1 4-3",
    "Monthly care plan": "M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6l8-3ZM8.5 12l2.5 2.5 4.5-5",
};

// Names follow the services and price estimator options offered on the site.
const GROUPS = [
    {
        title: "Websites",
        variant: "websites",
        image: websitesImage,
        items: [
            "Business website",
            "Landing pages",
            "Catalogue websites",
            "Online shops",
            "Web applications",
        ],
    },
    {
        title: "Design",
        variant: "design",
        image: designImage,
        imageAlt: "SoWhite e-commerce website across desktop and mobile screens",
        items: ["Strategy & planning", "Wireframes", "UI/UX design", "Responsive layouts"],
    },
    {
        title: "Development",
        variant: "development",
        image: screenUrl("editor"),
        imageAlt: "SoWhite product editor with category, visibility and discount controls",
        secondaryImage: screenUrl("checkout"),
        secondaryImageAlt: "SoWhite checkout with delivery, payment and order summary",
        items: [
            "Content management",
            "Payment integration",
            "API integrations",
            "Booking integration",
            "Testing",
        ],
    },
    {
        title: "Launch & growth",
        variant: "launch",
        items: [
            "Domain & hosting connection",
            "Basic SEO setup",
            "SEO & analytics setup",
            "Monthly care plan",
        ],
    },
];

/** The work we take on, grouped by discipline. */
export default function Capabilities() {
    return (
        <section className={styles.section} aria-labelledby="about-capabilities">
            <h2 className={styles.heading} id="about-capabilities">
                What we work with
            </h2>

            <div className={styles.grid}>
                {GROUPS.map(({ title, variant, image, imageAlt = "", secondaryImage, secondaryImageAlt, items }) => (
                    <div className={styles.group} data-variant={variant} key={title}>
                        <div className={styles.content}>
                            <h3 className={styles.title}>{title}</h3>
                            <ul className={styles.list} role="list">
                                {items.map((item) => (
                                    <li key={item}>
                                        {variant === "launch" ? (
                                            <>
                                                <span className={styles.launchIcon} aria-hidden="true">
                                                    <svg viewBox="0 0 24 24" focusable="false">
                                                        <path d={LAUNCH_ICONS[item]} />
                                                    </svg>
                                                </span>
                                                <span>{item}</span>
                                            </>
                                        ) : item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {image && (
                            <div className={styles.visual}>
                                <img className={styles.preview} src={image} alt={imageAlt} loading="lazy" decoding="async" />
                                {secondaryImage && (
                                    <img
                                        className={styles.secondaryPreview}
                                        src={secondaryImage}
                                        alt={secondaryImageAlt}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <TextArrowAction href="/services/" className={styles.action}>
                Explore Services
            </TextArrowAction>
        </section>
    );
}
