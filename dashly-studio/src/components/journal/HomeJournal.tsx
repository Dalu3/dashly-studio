import { JOURNAL_PATH, getLatestArticles } from "@/data/journal.js";
import { ArticleCard } from "./ArticleCard";
import { JournalLink } from "./JournalLink";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import styles from "./HomeJournal.module.css";
import sectionStyles from "../testimonials/Testimonials.module.css";

const articles = getLatestArticles();

export function HomeJournal({ blendTop = false }: { blendTop?: boolean }) {
    return (
        <section className={blendTop ? `${styles.root} ${styles.blendTop}` : styles.root} aria-labelledby="home-journal-title">
            <div className={styles.container}>
                <header className={styles.header}>
                    <h2 id="home-journal-title" className={sectionStyles.title}>Blog &amp; insights</h2>
                    <div className={styles.intro}>
                        <p className={sectionStyles.intro}>Ideas and practical advice for a better business website.</p>
                        <TextArrowAction as={JournalLink} href={JOURNAL_PATH}>View all articles</TextArrowAction>
                    </div>
                </header>
                <ul className={styles.track} aria-label="Latest articles">
                    {articles.map((article) => (
                        <li key={article.slug} className={styles.slide}>
                            <ArticleCard article={article} headingLevel="h3" />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
