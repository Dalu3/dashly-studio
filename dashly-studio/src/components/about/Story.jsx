import { useRef } from "react";

import { ProjectDiscoverCursor } from "../selected-work/ProjectDiscoverCursor";
import cursorStyles from "../selected-work/ProjectCard.module.css";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { cn } from "../../utils/cn";
import founderPhoto from "../../assets/founder/daria-lysunets-founder-portrait.webp";
import styles from "./Story.module.css";

const LINKEDIN_URL = "https://www.linkedin.com/in/daria-lysunets/";

const founderIdentity = (
    <>
        <strong>Daria Lysunets</strong>
        <span>Founder &amp; Web Developer</span>
    </>
);

/** Who founded the studio, beside their portrait. */
export default function Story() {
    const linkRef = useRef(null);
    const hasFineDesktopPointer = useMediaQuery(
        "(min-width: 64rem) and (hover: hover) and (pointer: fine)",
    );
    const prefersReducedMotion = usePrefersReducedMotion();
    const isCursorEnabled = hasFineDesktopPointer && !prefersReducedMotion;

    return (
        <section className={styles.story} aria-labelledby="about-story">
            <div className={styles.copy}>
                <h2 className={styles.heading} id="about-story">
                    From a hobby to{" "}
                    <span className={styles.headingAccent}>Dashly Studio.</span>
                </h2>
                <p className={styles.text}>
                    Daria turned her hobby into a business after realising how
                    much web design and development could help others.
                    Today, Dashly Studio creates custom digital solutions that
                    help businesses attract customers, increase sales and simplify
                    their daily operations.
                </p>
                <p className={cn(styles.name, styles.desktopName)}>{founderIdentity}</p>
            </div>

            <figure className={styles.profile}>
                <a
                    ref={linkRef}
                    className={cn(styles.portraitLink, isCursorEnabled && cursorStyles.cursorEnabled)}
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Daria Lysunets on LinkedIn (opens in a new tab)"
                >
                    <img
                        className={styles.portrait}
                        src={founderPhoto}
                        alt="Daria Lysunets, founder of Dashly Studio, working on a laptop"
                        width="1200"
                        height="1200"
                        loading="lazy"
                    />
                </a>
                <figcaption className={styles.name}>{founderIdentity}</figcaption>
            </figure>
            <ProjectDiscoverCursor
                targetRef={linkRef}
                enabled={isCursorEnabled}
                label="OPEN LINKEDIN"
                repeats={2}
                className={styles.linkedinCursor}
            />
        </section>
    );
}
