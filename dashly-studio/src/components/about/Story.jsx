import { useRef } from "react";

import { ProjectDiscoverCursor } from "../selected-work/ProjectDiscoverCursor";
import cursorStyles from "../selected-work/ProjectCard.module.css";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { cn } from "../../utils/cn";
import founderPhoto from "../../assets/founder/daria-lysunets-founder-portrait.webp";
import { ABOUT_STORY, FOUNDER } from "../../data/aboutPage.js";
import styles from "./Story.module.css";

const founderIdentity = (
    <>
        <strong>{FOUNDER.name}</strong>
        <span>{FOUNDER.role}</span>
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
                    The expertise behind{" "}
                    <span className={styles.headingAccent}>Dashly Studio.</span>
                </h2>
                <p className={styles.text}>{ABOUT_STORY}</p>
                <p className={cn(styles.name, styles.desktopName)}>{founderIdentity}</p>
            </div>

            <figure className={styles.profile}>
                <a
                    ref={linkRef}
                    className={cn(styles.portraitLink, isCursorEnabled && cursorStyles.cursorEnabled)}
                    href={FOUNDER.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${FOUNDER.name} on LinkedIn (opens in a new tab)`}
                >
                    <img
                        className={styles.portrait}
                        src={founderPhoto}
                        alt={FOUNDER.photoAlt}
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
