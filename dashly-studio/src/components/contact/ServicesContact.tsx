import { useEffect, useRef } from "react";

import { ContactForm } from "./ContactForm";
import styles from "./ServicesContact.module.css";

const PROMISES = [
    "We reply within one business day",
    "A free consultation about your idea",
    "A fixed quote before work begins",
];

/**
 * The services page version of the contact section: an accent band with the
 * pitch beside the same lead form the home page uses.
 */
export default function ServicesContact() {
    const loopRef = useRef<SVGSVGElement>(null);

    // The loop is drawn by hand when it scrolls into view. It stays fully
    // drawn without script or when the visitor asks for reduced motion.
    useEffect(() => {
        const loop = loopRef.current;
        if (
            !loop ||
            !("IntersectionObserver" in window) ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        loop.dataset.draw = "waiting";
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return;
                loop.dataset.draw = "drawing";
                observer.disconnect();
            },
            // Starts once the word is clear of the bottom edge of the screen.
            { threshold: 1, rootMargin: "0px 0px -15% 0px" },
        );
        observer.observe(loop);

        return () => {
            observer.disconnect();
            delete loop.dataset.draw;
        };
    }, []);

    return (
        <section
            id="contact"
            className={styles.root}
            aria-labelledby="contact-heading"
        >
            <div className={styles.container}>
                <div className={styles.intro}>
                    <h2 id="contact-heading" className={styles.heading}>
                        Let&rsquo;s talk about{" "}
                        <span className={styles.closing}>
                            your{" "}
                            <span className={styles.circled}>
                                website.
                                <svg
                                    ref={loopRef}
                                    viewBox="0 0 300 100"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                >
                                    <path pathLength="1" d="M128 9C214 2 293 17 295 49c2 31-64 45-146 45S6 80 5 53C4 25 72 8 176 8" />
                                </svg>
                            </span>
                        </span>
                    </h2>
                    <p className={styles.lead}>
                        Tell us where you are now and where you want your business to be.
                    </p>
                    <ul className={styles.promises}>
                        {PROMISES.map((promise) => (
                            <li key={promise}>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <circle cx="12" cy="12" r="12" />
                                    <path d="m7 12.5 3.2 3.2L17 9" />
                                </svg>
                                {promise}
                            </li>
                        ))}
                    </ul>
                </div>

                <ContactForm />
            </div>
        </section>
    );
}
