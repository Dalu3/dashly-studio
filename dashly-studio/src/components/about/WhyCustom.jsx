import { ServicesCompare } from "../pendulum/ServicesCompare.jsx";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import { navigateToHash } from "../../utils/scrollToHash";
import { ABOUT_FRICTION_POINTS, ABOUT_STUDIO_POINTS, ABOUT_WHY_CUSTOM } from "../../data/aboutPage.js";
import styles from "./WhyCustom.module.css";

export default function WhyCustom() {
    return (
        <ServicesCompare
            headingId="about-why-custom"
            heading={<>Why choose <span>custom development?</span></>}
            description={ABOUT_WHY_CUSTOM}
            templateTitle="Common challenges"
            templatePoints={ABOUT_FRICTION_POINTS}
            studioTitle="Working with Dashly"
            studioPoints={ABOUT_STUDIO_POINTS}
            className={styles.section}
            headingClassName={styles.heading}
            descriptionClassName={styles.lead}
            reveal={false}
        >
            <div className={styles.footer}>
                <TextArrowAction
                    href="#contact"
                    onClick={(event) => navigateToHash(event, "#contact", "/about", { glide: true })}
                >
                    Let’s talk about your website
                </TextArrowAction>
            </div>
        </ServicesCompare>
    );
}
