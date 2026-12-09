import { cn } from "@/utils/cn";
import { getJournalImageSrcSet, JOURNAL_ARTICLE_IMAGE_SIZES, JOURNAL_CARD_IMAGE_SIZES } from "@/data/journalImages.js";

import styles from "./ArticleCover.module.css";
import type { ArticleCoverData, CoverTone } from "./types";

interface ArticleCoverProps {
    cover?: ArticleCoverData;
    /** Tone for a placeholder when there is no `cover` (in-article images). */
    tone?: CoverTone;
    /** Alt text for real artwork. Placeholders are decorative. */
    alt?: string;
    className?: string;
    priority?: boolean;
    sizes?: string;
}

/**
 * Article artwork. Until real images exist this renders a quiet token-driven
 * gradient; when `cover.src` is set it renders the image in the same frame, so
 * adding artwork later changes data, not layout.
 */
export function ArticleCover({
    cover,
    tone,
    alt = "",
    className,
    priority = false,
    sizes,
}: ArticleCoverProps) {
    const resolvedTone = cover?.tone ?? tone ?? "accent";
    const hasImage = Boolean(cover?.src);

    return (
        <div
            className={cn(styles.cover, className)}
            // A real image sits on a plain neutral surface while it loads; the
            // tinted gradient is only for covers that have no image yet.
            data-tone={hasImage ? undefined : resolvedTone}
            aria-hidden={hasImage ? undefined : true}
        >
            {cover?.src ? (
                <img
                    className={styles.image}
                    src={cover.src}
                    srcSet={getJournalImageSrcSet(cover)}
                    sizes={sizes ?? (priority ? JOURNAL_ARTICLE_IMAGE_SIZES : JOURNAL_CARD_IMAGE_SIZES)}
                    alt={cover.alt ?? alt}
                    width={cover.width}
                    height={cover.height}
                    loading={priority ? "eager" : "lazy"}
                    fetchPriority={priority ? "high" : "auto"}
                    decoding="async"
                />
            ) : null}
        </div>
    );
}
