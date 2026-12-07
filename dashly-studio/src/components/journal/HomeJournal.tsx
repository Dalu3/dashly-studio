import { useEffect, useRef, useState } from "react";

import { JOURNAL_ARTICLES, JOURNAL_PATH } from "@/data/journal.js";
import { ArticleCard } from "./ArticleCard";
import { JournalLink } from "./JournalLink";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import styles from "./HomeJournal.module.css";
import sectionStyles from "../testimonials/Testimonials.module.css";
import journalStyles from "./JournalPage.module.css";
import arrowAsset from "@/assets/arrow.svg";

const articles = [...JOURNAL_ARTICLES]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 5);

export function HomeJournal() {
    const trackRef = useRef<HTMLUListElement>(null);
    const [navigation, setNavigation] = useState({ previous: false, next: false });

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const update = () => setNavigation({
            previous: track.scrollLeft > 1,
            next: track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
        });
        const observer = new ResizeObserver(update);
        observer.observe(track);
        track.addEventListener("scroll", update, { passive: true });
        update();
        return () => {
            observer.disconnect();
            track.removeEventListener("scroll", update);
        };
    }, []);

    const slide = (direction: number) => {
        const track = trackRef.current;
        const first = track?.firstElementChild as HTMLElement | null;
        if (!track || !first) return;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        track.scrollBy({
            left: direction * (first.offsetWidth + gap),
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
    };

    return (
        <section className={styles.root} aria-labelledby="home-journal-title">
            <div className={styles.container}>
                <header className={styles.header}>
                    <h2 id="home-journal-title" className={sectionStyles.title}>Blog &amp; insights</h2>
                    <div className={styles.intro}>
                        <p className={sectionStyles.intro}>Ideas and practical advice for a better business website.</p>
                        <TextArrowAction as={JournalLink} href={JOURNAL_PATH}>View all articles</TextArrowAction>
                    </div>
                </header>
                <ul ref={trackRef} className={styles.track} aria-label="Latest articles">
                    {articles.map((article) => (
                        <li key={article.slug} className={styles.slide}>
                            <ArticleCard article={article} headingLevel="h3" />
                        </li>
                    ))}
                </ul>
                <div className={styles.controls} aria-label="Article carousel controls">
                    <button type="button" className={journalStyles.arrow} aria-label="Previous articles" disabled={!navigation.previous} onClick={() => slide(-1)}>
                        <img className={`${journalStyles.arrowImage} ${journalStyles.arrowPrev}`} src={arrowAsset} alt="" width="1080" height="1350" aria-hidden="true" />
                    </button>
                    <button type="button" className={journalStyles.arrow} aria-label="Next articles" disabled={!navigation.next} onClick={() => slide(1)}>
                        <img className={`${journalStyles.arrowImage} ${journalStyles.arrowNext}`} src={arrowAsset} alt="" width="1080" height="1350" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </section>
    );
}
