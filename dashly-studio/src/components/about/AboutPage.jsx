import styles from "./AboutPage.module.css";
import LightStreaks from "./LightStreaks.jsx";
import Story from "./Story.jsx";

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
                        <span className={styles.line}>The story behind</span>
                        <span className={styles.line}>Dashly Studio</span>
                    </h1>
                    <p className={`${styles.meta} ${styles.metaTail}`}>
                        Based in Aberdeen, Scotland
                    </p>
                </div>
            </section>

            <Story />
        </main>
    );
}

export default AboutPage;
