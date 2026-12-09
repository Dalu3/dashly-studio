import { getArticlePath, getCategory } from "@/data/journal.js";
import { JOURNAL_CARD_IMAGE_SIZES } from "@/data/journalImages.js";
import { cn } from "@/utils/cn";

import styles from "./ArticleCard.module.css";
import { ArticleCover } from "./ArticleCover";
import { JournalLink } from "./JournalLink";
import type { JournalArticle } from "./types";

interface ArticleCardProps {
    article: JournalArticle;
    /** Heading level, so the card nests correctly under its section heading. */
    headingLevel?: "h2" | "h3";
    className?: string;
    priority?: boolean;
}

/**
 * One article teaser: the cover, then the topic and the title, nothing else.
 * The title link is stretched over the whole card, so the card is one big
 * target for pointers and touch but a single, clearly named link for keyboard
 * and screen-reader users.
 */
export function ArticleCard({
    article,
    headingLevel = "h2",
    className,
    priority = false,
}: ArticleCardProps) {
    const Heading = headingLevel;

    return (
        <article className={cn(styles.card, className)}>
            <ArticleCover
                className={styles.cover}
                cover={article.cover}
                alt={article.title}
                priority={priority}
                sizes={JOURNAL_CARD_IMAGE_SIZES}
            />
            <div className={styles.body}>
                <p className={styles.topic}>
                    {getCategory(article.category)?.label ?? article.category}
                </p>
                <Heading className={styles.title}>
                    <JournalLink
                        className={styles.link}
                        href={getArticlePath(article.slug)}
                    >
                        {article.title}
                    </JournalLink>
                </Heading>
            </div>
        </article>
    );
}
