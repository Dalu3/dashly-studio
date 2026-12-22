import styles from "./ClientLogos.module.css";
import { TestimonialLoop } from "../testimonials/TestimonialLoop.jsx";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { SOWHITE_HREF } from "../../data/projects.js";
import dariaLogo from "../../assets/clients/daria-lysunets-logo.webp";
import danicLogo from "../../assets/clients/danic-lighting-logo.svg";
import doctorLogo from "../../assets/clients/doctor-ponomarenko-logo.png";
import forPeopleLogo from "../../assets/clients/for-people-medical-centre-logo.webp";
import sowhiteLogo from "../../assets/clients/sowhite-logo.svg";

const CLIENTS = [
    // `width` (rem) evens out how large each mark looks, whatever its file.
    { name: "SoWhite", href: SOWHITE_HREF, logo: sowhiteLogo, width: 10.5 },
    { name: "For People medical centre", href: "https://forpeople.com.ua/", logo: forPeopleLogo, width: 11.5 },
    // Danic only publishes a white logo, so it is shown in ink on this background.
    { name: "Danic Lighting", href: "https://daniclighting.com/", logo: danicLogo, width: 8.5, ink: true },
    { name: "Doctor Ponomarenko", href: "https://anastasiiaponomarenko.com/en/", logo: doctorLogo, width: 11, ink: true },
    { name: "Daria Lysunets portfolio", href: "https://darialysunets.com/", logo: dariaLogo, width: 5 },
];

// Not draggable, so a mouse drag moves the row instead of lifting the image.
function LogoList({ className, tabIndex }) {
    return (
        <ul className={className}>
            {CLIENTS.map(({ name, href, logo, width, ink }) => (
                <li key={name}>
                    <a href={href} tabIndex={tabIndex} draggable="false">
                        <img
                            className={styles.logo}
                            data-ink={ink}
                            style={{ "--width": `${width}rem` }}
                            src={logo}
                            alt={name}
                            draggable="false"
                        />
                    </a>
                </li>
            ))}
        </ul>
    );
}

// Drifts and drags like the review cards. The moving copy is hidden from screen
// readers and the keyboard, which get the still list: it shows itself on focus.
function ClientLogos() {
    const prefersReducedMotion = usePrefersReducedMotion();

    if (prefersReducedMotion) return (
        <div className={styles.region}>
            <LogoList className={styles.still} />
        </div>
    );

    return (
        <div className={styles.region}>
            <TestimonialLoop className={styles.carousel} reverse>
                <LogoList className={styles.set} tabIndex={-1} />
            </TestimonialLoop>
            <LogoList className={`${styles.still} ${styles.quiet}`} />
        </div>
    );
}

export default ClientLogos;
