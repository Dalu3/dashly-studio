import styles from "./Values.module.css";
import { buildCoil } from "./coil.js";

const SQUIGGLE = buildCoil(2);

// Each card has a line icon (100 × 100) that draws itself on hover.
const VALUES = [
    {
        title: "Made for you",
        text: "Every website is built around how your business works, not squeezed into a template.",
        // A pencil and sparkle: an original design crafted for each business.
        drawing: [
            "M17 65L57 25Q65 17 73 25L77 29Q85 37 77 45L37 85L14 88Z",
            "M51 31L71 51M17 65L37 85",
            "M78 61Q80 73 92 75Q80 77 78 89Q76 77 64 75Q76 73 78 61Z",
            "M26 12Q27 20 35 21Q27 22 26 30Q25 22 17 21Q25 20 26 12Z",
        ],
    },
    {
        title: "Clear from the start",
        text: "You get a fixed quote before work begins, so the price only changes if the scope does.",
        // A signed-off quote: the price is agreed before work begins.
        drawing: [
            "M33 12H67Q80 12 80 25V75Q80 88 67 88H33Q20 88 20 75V25Q20 12 33 12Z",
            "M61 33C61 20 42 20 42 34V40C42 46 39 49 35 51H62M35 39H54",
            "M37 69L46 77L64 62",
        ],
    },
    {
        title: "Here after launch",
        text: "Two weeks of free fixes after launch, then an optional monthly care plan.",
        // A heart inside a conversation bubble: ongoing, personal care.
        drawing: [
            "M50 13C72 13 88 27 88 46S72 79 50 79C44 79 38 78 33 76L18 85Q14 87 16 82L20 66C15 60 12 53 12 46C12 27 28 13 50 13Z",
            "M50 62C43 57 31 49 31 40C31 29 44 27 50 37C56 27 69 29 69 40C69 49 57 57 50 62Z",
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
    return (
        <section className={styles.values} aria-labelledby="about-values">
            <h2 className={styles.srOnly} id="about-values">Our values</h2>
            <div className={styles.marquee} aria-hidden="true">
                <Row reverse />
                <Row />
            </div>
            <ul className={styles.cards}>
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
