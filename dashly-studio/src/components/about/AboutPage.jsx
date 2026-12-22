import styles from "./AboutPage.module.css";
import { GOOGLE_REVIEWS_URL } from "../../data/testimonials.js";
import Audience from "./Audience.jsx";
import Capabilities from "./Capabilities.jsx";
import ClientLogos from "./ClientLogos.jsx";
import Contact from "../contact/Contact";
import { HomeJournal } from "../journal/HomeJournal";
import LightStreaks from "./LightStreaks.jsx";
import Reviews from "./Reviews.jsx";
import Story from "./Story.jsx";
import Values from "./Values.jsx";
import WhyCustom from "./WhyCustom.jsx";
import { buildCoil } from "./coil.js";

const COIL = buildCoil(3);
// The Google rating badge is hidden for now; set to true to bring it back.
const SHOW_RATING_BADGE = false;

// The scalloped edge of the rating badge: eight round petals.
const PETALS = Array.from({ length: 8 }, (_, index) => {
    const angle = (index / 8) * Math.PI * 2;
    return { cx: 100 + Math.cos(angle) * 68, cy: 100 + Math.sin(angle) * 68 };
});

function AboutPage() {
    return (
        <main className={styles.page} id="main-content" tabIndex={-1}>
            <section className={styles.hero} aria-labelledby="about-title">
                <LightStreaks className={styles.backdrop} />
                <div className={styles.heroLockup}>
                    <p className={`${styles.meta} ${styles.metaLead}`}>
                        Web design studio
                    </p>
                    <h1 className={styles.title} id="about-title">
                        <span className={styles.line}>The story behind</span>{" "}
                        <span className={styles.line}>Dashly Studio</span>
                    </h1>
                    <p className={`${styles.meta} ${styles.metaTail}`}>
                        Based in Aberdeen, Scotland
                    </p>
                </div>
            </section>

            <Story />

            <Values />

            <WhyCustom />

            <section className={styles.statement} aria-labelledby="about-statement">
                <div className={styles.lockup}>
                    <h2 className={styles.headline} id="about-statement">
                        <span className={`${styles.line} ${SHOW_RATING_BADGE ? styles.withBadge : ""}`.trim()}>Trusted by</span>{" "}
                        <span className={styles.line}>
                            businesses like{" "}
                            <span className={styles.coilWord}>
                                y<span className={styles.srOnly}>o</span>
                                <svg
                                    className={styles.coil}
                                    viewBox={COIL.viewBox}
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                    focusable="false"
                                >
                                    <path d={COIL.path} />
                                </svg>
                                urs
                            </span>
                        </span>
                    </h2>

                    {SHOW_RATING_BADGE && (
                    <a
                        className={styles.badge}
                        href={GOOGLE_REVIEWS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Rated 5.0 in Google reviews"
                    >
                        <svg viewBox="0 0 200 200" aria-hidden="true">
                            <g className={styles.petals}>
                                <circle cx="100" cy="100" r="76" />
                                {PETALS.map(({ cx, cy }) => (
                                    <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="30" />
                                ))}
                            </g>
                            <defs>
                                <path id="about-badge-ring" d="M100 44a56 56 0 1 1-.1 0" />
                            </defs>
                            <g className={styles.ring}>
                                <text>
                                    <textPath href="#about-badge-ring" textLength="348">
                                        Google reviews · Google reviews ·
                                    </textPath>
                                </text>
                            </g>
                        </svg>
                        <span className={styles.score}>5.0</span>
                    </a>
                    )}
                </div>

                <Reviews />

                <div className={styles.clientLogos}>
                    <ClientLogos />
                </div>
            </section>

            <Capabilities />
            <Audience />
            <div className={styles.closing}>
                <HomeJournal blendTop />
                <Contact />
            </div>
        </main>
    );
}

export default AboutPage;
