import { useLayoutEffect, useRef } from "react";
import styles from "./Values.module.css";
import { buildCoil } from "./coil.js";

const SQUIGGLE = buildCoil(2);

// Each card has a line icon (100 × 100) that draws itself on hover.
const VALUES = [
    {
        title: "Quality first",
        text: "We care about every detail, from creative design to functionality and performance.",
        // A quality seal with a check mark.
        drawing: [
            "M50 11L59 18L70 17L74 27L84 32L82 43L89 50L82 59L84 69L74 73L70 83L59 82L50 89L41 82L30 83L26 73L16 69L18 59L11 50L18 43L16 32L26 27L30 17L41 18Z",
            "M33 50L45 62L68 38",
        ],
    },
    {
        title: "Transparency & trust",
        text: "We believe in honest communication and clear pricing at every stage.",
        // Overlapping speech bubbles: transparent, two-way communication.
        drawing: [
            "M73 34H79Q89 34 89 44V67Q89 77 79 77H72V88L56 77H49Q39 77 39 67V60",
            "M22 14H61Q73 14 73 26V48Q73 60 61 60H39L20 73V60Q10 59 10 48V26Q10 14 22 14Z",
            "M25 31H58M25 44H47",
        ],
    },
    {
        title: "Long-term thinking",
        text: "We build flexible digital solutions that support your business and its long-term growth.",
        // A growing seedling: building for the future.
        drawing: [
            "M50 85V49",
            "M50 60C28 60 14 47 14 23C37 23 50 36 50 60Z",
            "M50 49C50 25 65 12 86 12C86 35 73 49 50 49Z",
            "M22 88Q50 78 78 88",
        ],
    },
];

// Two identical halves, so the loop restarts without a visible seam.
function Row({ reverse }) {
    return (
        <div className={styles.row} data-reverse={reverse}>
            {[0, 1].map((half) => (
                <div className={styles.half} key={half}>
                    {[0, 1].map((pair) => (
                        <div className={styles.pair} key={pair}>
                            <span className={styles.outline}>Our values</span>
                            <span className={styles.dot} />
                            <span>Our values</span>
                            <svg className={styles.squiggle} viewBox={SQUIGGLE.viewBox}>
                                <path d={SQUIGGLE.path} />
                            </svg>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

function Values() {
    const cardsRef = useRef(null);

    useLayoutEffect(() => {
        const cards = cardsRef.current;
        const section = cards.parentElement;
        const measure = () => {
            const scale = Number(getComputedStyle(cards).getPropertyValue("--about-values-card-scale"));
            const bottom = Math.max(...Array.from(cards.children, (card) => {
                const bounds = card.getBoundingClientRect();
                // The resting card is scaled around the centre of its rotated list item.
                return bounds.bottom - bounds.height * (1 - scale) / 2;
            }));
            const overhang = bottom - cards.getBoundingClientRect().bottom;
            section.style.setProperty("--values-card-overhang", `${overhang}px`);
        };
        const observer = new ResizeObserver(measure);
        observer.observe(cards);
        for (const card of cards.children) observer.observe(card);
        measure();
        return () => observer.disconnect();
    }, []);

    return (
        <section className={styles.values} aria-labelledby="about-values">
            <h2 className={styles.srOnly} id="about-values">Our values</h2>
            <div className={styles.marquee} aria-hidden="true">
                <Row reverse />
                <Row />
            </div>
            <ul className={styles.cards} ref={cardsRef}>
                {VALUES.map(({ title, text, drawing }) => (
                    <li key={title}>
                        <div className={styles.card}>
                            <span className={styles.icon}>
                                <svg className={styles.drawing} viewBox="0 0 100 100" aria-hidden="true">
                                    {drawing.map((path) => (
                                        <path key={path} d={path} pathLength="1" />
                                    ))}
                                </svg>
                            </span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Values;
