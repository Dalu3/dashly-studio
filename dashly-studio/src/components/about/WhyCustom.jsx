import { ComparisonCard } from "../ui/ComparisonCard.jsx";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import styles from "./WhyCustom.module.css";

const FRICTION_POINTS = [
    "Explaining your idea again at every handover",
    "Feedback passed between different people",
    "Unclear scope and surprise extras",
    "Technical decisions you’re left to figure out",
    "A finished website with no plan for what’s next",
];

const STUDIO_POINTS = [
    "One person who knows your business and your website",
    "Direct access to the person designing and coding",
    "A clear scope, with changes agreed together",
    "Practical advice explained in plain English",
    "A familiar developer to return to as you grow",
];

export default function WhyCustom() {
    return (
        <section className={styles.section} aria-labelledby="about-why-custom">
            <div className={styles.intro}>
                <h2 className={styles.heading} id="about-why-custom">
                    Your website. <span>A shared commitment.</span>
                </h2>
                <p className={styles.lead}>
                    We work closely with you to design, build and grow a website
                    that supports your business goals.
                </p>
            </div>

            <div className={styles.cards}>
                <ComparisonCard variant="template" title="What can get in the way" points={FRICTION_POINTS} />
                <ComparisonCard variant="studio" title="Working with Dashly" points={STUDIO_POINTS} />
            </div>

            <div className={styles.footer}>
                <p>Tell me what you have in mind. We’ll work out the next step together.</p>
                <TextArrowAction href="/#contact">
                    Let’s talk about your website
                </TextArrowAction>
            </div>
        </section>
    );
}
