import { formatArticleDate, getCategory } from "@/data/journal.js";
import { cn } from "@/utils/cn";

import styles from "./ArticleMeta.module.css";

interface ArticleMetaProps {
    category: string;
    publishedAt: string;
    readingMinutes: number;
    className?: string;
}

/** Category chip, publish date and reading time: one row, same everywhere. */
export function ArticleMeta({
    category,
    publishedAt,
    readingMinutes,
    className,
}: ArticleMetaProps) {
    return (
        <p className={cn(styles.meta, className)}>
            <span className={styles.chip}>
                {getCategory(category)?.label ?? category}
            </span>
            <span className={styles.details}>
                <time dateTime={publishedAt}>{formatArticleDate(publishedAt)}</time>
                <span className={styles.dot} aria-hidden="true" />
                <span>{readingMinutes} min read</span>
            </span>
        </p>
    );
}
