import { useEffect, useMemo } from "react";

import {
    JOURNAL_AUTHOR,
    JOURNAL_CLOSING_CTA,
    JOURNAL_PATH,
    formatArticleDate,
    getArticleBySlug,
    getArticlePath,
    getCategory,
    getRelatedArticles,
    getSectionId,
} from "@/data/journal.js";
import { SITE_URL } from "@/seo/siteMetadata.js";
import { trackBlogCtaClick } from "@/utils/consentScripts";

import { Breadcrumbs } from "../ui/Breadcrumbs";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import { ArticleAside } from "./ArticleAside";
import { ArticleBody } from "./ArticleBody";
import { ArticleCard } from "./ArticleCard";
import { ArticleCursor } from "./ArticleCursor";
import styles from "./ArticlePage.module.css";
import { ArticleCover } from "./ArticleCover";
import { ArticleToc } from "./ArticleToc";
import { JournalCta } from "./JournalCta";
import { JournalLink } from "./JournalLink";
import journalStyles from "./JournalPage.module.css";
import type { JournalArticle } from "./types";

const ICON = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
};

const CalendarIcon = () => (
    <svg {...ICON}>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
);

const ClockIcon = () => (
    <svg {...ICON}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
    </svg>
);

/**
 * The single template every journal article renders through. Content comes
 * from `src/data/journal.js`; layout, order and styling never vary per article.
 */
export default function ArticlePage({ slug }: { slug: string }) {
    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            const element = event.target instanceof Element ? event.target.closest("a, button") : null;
            if (!element || (event.button !== 0)) return;
            const href = element.getAttribute("href") ?? "";
            const label = element.textContent ?? "";
            if (/^(\/)?#estimator$/.test(href) || /price estimator/i.test(label)) trackBlogCtaClick("price_estimator");
            else if (/^(\/)?#contact$/.test(href) && /review/i.test(label)) trackBlogCtaClick("website_review");
            else if (/^\/services(?:\/|$)/.test(href) || /^(\/)?#services$/.test(href)) trackBlogCtaClick("services");
            else if (/^(\/)?#work$/.test(href)) trackBlogCtaClick("portfolio");
        };
        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, []);
    const article = getArticleBySlug(slug) as JournalArticle | null;


    const tocItems = useMemo(
        () =>
            (article?.sections ?? []).map((section) => ({
                id: getSectionId(section.heading),
                label: section.heading,
            })),
        [article],
    );

    // index.css makes <body> a scroll container (overflow-x hidden + y auto),
    // which stops `position: sticky` from ever sticking to the viewport. While
    // an article is open, let <html> alone handle overflow so the rail sticks.
    useEffect(() => {
        const { body } = document;
        const previous = { x: body.style.overflowX, y: body.style.overflowY };
        body.style.overflowX = "visible";
        body.style.overflowY = "visible";
        return () => {
            body.style.overflowX = previous.x;
            body.style.overflowY = previous.y;
        };
    }, []);

    if (!article) return null;

    const category = getCategory(article.category);
    const related = getRelatedArticles(article) as JournalArticle[];
    const url = `${SITE_URL}${getArticlePath(article.slug)}`;

    return (
        <main className={styles.root} id="main-content" tabIndex={-1}>
            <ArticleCursor />
            <div className={styles.hero}>
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Blog", href: JOURNAL_PATH },
                        {
                            label: category?.label ?? "",
                            href: category ? `/blog/?category=${encodeURIComponent(category.id)}` : undefined,
                        },
                        { label: article.title },
                    ]}
                />
                <header className={styles.header}>

                    <h1 className={styles.title}>{article.title}</h1>

                    <p className={styles.meta}>
                        <span className={styles.metaItem}>By {JOURNAL_AUTHOR.name}</span>
                        <span className={styles.metaItem}>
                            <CalendarIcon />
                            <time dateTime={article.publishedAt}>
                                {formatArticleDate(article.publishedAt)}
                            </time>
                        </span>
                        <span className={styles.metaItem}>
                            <ClockIcon />
                            <span>{article.readingMinutes} min read</span>
                        </span>
                    </p>
                </header>
            </div>

            <article className={styles.article}>
                <div className={styles.layout}>
                    <aside className={styles.rail}>
                        {tocItems.length > 0 ? <ArticleToc items={tocItems} /> : null}
                    </aside>

                    <div className={styles.content}>
                        <ArticleCover
                            className={styles.cover}
                            cover={article.cover}
                            alt={article.title}
                            priority
                        />

                        {article.takeaways.length > 0 ? (
                            <aside className={styles.takeaways} aria-label="Key takeaways">
                                <p className={styles.takeawaysLabel}>Key takeaways</p>
                                <ul role="list">
                                    {article.takeaways.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </aside>
                        ) : null}

                        {tocItems.length > 0 ? (
                            <div className={styles.mobileToc}>
                                <ArticleToc items={tocItems} inline />
                            </div>
                        ) : null}

                        <ArticleBody
                            intro={article.intro}
                            lead={article.lead}
                            sections={article.sections}
                        />

                    </div>

                    <ArticleAside
                        className={styles.aside}
                        title={article.title}
                        url={url}
                    />
                </div>
            </article>

            <JournalCta
                variant="band"
                tone="ink"
                id="article-cta-title"
                {...JOURNAL_CLOSING_CTA}
            />

            <section className={`${styles.related} ${journalStyles.sections}`} aria-labelledby="related-title">
                <div className={journalStyles.block}>
                <div className={journalStyles.blockHead}>
                    <h2 id="related-title" className={journalStyles.blockTitle}>
                        Related articles
                    </h2>
                    <TextArrowAction as={JournalLink} href={JOURNAL_PATH} className={journalStyles.viewAllHead}>
                        View all articles
                    </TextArrowAction>
                </div>
                <ul className={`${journalStyles.grid} ${styles.relatedCarousel}`} data-cursor-area>
                    {related.map((item) => (
                        <li key={item.slug} className={journalStyles.gridItem}>
                            <ArticleCard article={item} headingLevel="h3" />
                        </li>
                    ))}
                </ul>
                <TextArrowAction as={JournalLink} href={JOURNAL_PATH} className={journalStyles.viewAllArticles}>
                    View all articles
                </TextArrowAction>
                </div>
            </section>
        </main>
    );
}
