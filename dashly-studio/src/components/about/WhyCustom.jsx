import { ServicesCompare } from "../pendulum/ServicesCompare.jsx";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import styles from "./WhyCustom.module.css";

const FRICTION_POINTS = [
    "Restricted design flexibility",
    "Limited website functionality",
    "Time-consuming manual processes",
    "Difficulty integrating business tools",
    "Technical limitations as your business grows",
];

const STUDIO_POINTS = [
    "Unique design and development from scratch",
    "Advanced features tailored to your needs",
    "Custom business automation",
    "Seamless third-party integrations",
    "Scalable and flexible digital solutions",
];

export default function WhyCustom() {
    return (
        <ServicesCompare
            headingId="about-why-custom"
            heading={<>Why choose <span>custom development?</span></>}
            description="We combine creative design, custom development and advanced technology to create digital solutions that support your business goals."
            templateTitle="Common challenges"
            templatePoints={FRICTION_POINTS}
            studioTitle="Working with Dashly"
            studioPoints={STUDIO_POINTS}
            className={styles.section}
            headingClassName={styles.heading}
            descriptionClassName={styles.lead}
            reveal={false}
        >
            <div className={styles.footer}>
                <p>
                    <span className={styles.sentence}>Tell us what you have in mind.</span>{" "}
                    <span className={styles.sentence}>We’ll work out the next step together.</span>
                </p>
                <TextArrowAction href="/#contact">
                    Let’s talk about your website
                </TextArrowAction>
            </div>
        </ServicesCompare>
    );
}
