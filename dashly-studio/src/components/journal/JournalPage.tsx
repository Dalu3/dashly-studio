import type { FormEvent } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
    JOURNAL_ARTICLES,
    JOURNAL_CATEGORIES,
    JOURNAL_CLOSING_CTA,
    JOURNAL_COPY,
    formatArticleDate,
    getArticlePath,
    getCategory,
} from "@/data/journal.js";
import arrowAsset from "@/assets/arrow.svg";
import searchAsset from "@/assets/search.svg";
import { cn } from "@/utils/cn";

import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import { ArticleCard } from "./ArticleCard";
import { ArticleCursor } from "./ArticleCursor";
import { ArticleCover } from "./ArticleCover";
import { JournalLink } from "./JournalLink";
import { JournalCta } from "./JournalCta";
import styles from "./JournalPage.module.css";
import type { JournalArticle, JournalCategory } from "./types";

const ALL = "all";

function getCategoryFromUrl() {
    const requested = new URLSearchParams(window.location.search).get("category");
    return JOURNAL_CATEGORIES.some((topic) => topic.id === requested) ? requested! : ALL;
}
/** Newest articles shown large under "Latest". */
const FEATURED_COUNT = 4;
/** The newest articles, shown under the "Latest" heading. */
const LATEST_COUNT = 3;
/** Articles previewed per topic before "View all". */
const PER_TOPIC = 3;
/** Newest articles offered when a search finds nothing. */
const SUGGESTED_COUNT = 3;

/**
 * The blog listing: topic filters, the intro, the two newest
 * articles under "Latest", then one section per topic and a closing call to
 * action. Filtering is client-side state over the shared article list; every
 * article still has its own real URL.
 */
export default function JournalPage() {
    const [category, setCategoryState] = useState(getCategoryFromUrl);
    const setCategory = (id: string) => {
        const url = new URL(window.location.href);
        if (id === ALL) url.searchParams.delete("category");
        else url.searchParams.set("category", id);
        window.history.replaceState(window.history.state, "", url);
        setCategoryState(id);
    };

    useEffect(() => {
        const syncCategory = () => setCategoryState(getCategoryFromUrl());
        window.addEventListener("popstate", syncCategory);
        return () => window.removeEventListener("popstate", syncCategory);
    }, []);
    const [searchOpen, setSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [draft, setDraft] = useState("");
    const [submitted, setSubmitted] = useState<string | null>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(false);
    const trackRef = useRef<HTMLUListElement>(null);
    // Always newest first by publish date (the data order breaks ties), so
    // "Latest" is the real latest even when articles are added out of order.
    const articles = useMemo(
        () =>
            [...(JOURNAL_ARTICLES as JournalArticle[])].sort((a, b) =>
                b.publishedAt.localeCompare(a.publishedAt),
            ),
        [],
    );

    // Only offer topics that have at least one article.
    const topics = useMemo(
        () =>
            (JOURNAL_CATEGORIES as JournalCategory[]).filter((topic) =>
                articles.some((article) => article.category === topic.id),
            ),
        [articles],
    );

    const matching = articles.filter(
        (article) => category === ALL || article.category === category,
    );

    const isAll = category === ALL;
    const featured = isAll ? matching.slice(0, FEATURED_COUNT) : [];
    const latest = isAll ? matching.slice(0, LATEST_COUNT) : [];
    const activeTopic = isAll
        ? undefined
        : topics.find((topic) => topic.id === category);
    const sections = (isAll ? topics : [])
        .map((topic) => ({
            ...topic,
            items: matching.filter((article) => article.category === topic.id),
        }))
        .filter((section) => section.items.length > 0);

    const showTopic = (id: string) => {
        setCategory(id);
        window.requestAnimationFrame(() => window.scrollTo(0, 0));
    };

    const openSearch = () => {
        setSearchOpen(true);
        window.requestAnimationFrame(() => searchRef.current?.focus());
    };

    // Closing the search brings the normal page back; submitting keeps the
    // search row exactly where it is and swaps only what is below it.
    const cancelSearch = () => {
        setSearchOpen(false);
        setDraft("");
        setSubmitted(null);
    };

    const submitSearch = (event: FormEvent) => {
        event.preventDefault();
        const text = draft.trim();
        if (!text) {
            setSubmitted(null);
            return;
        }
        setSubmitted(text);
    };

    const results = useMemo(() => {
        if (submitted === null) return [];
        const needle = submitted.toLowerCase();
        return articles.filter((article) =>
            `${article.title} ${article.excerpt} ${getCategory(article.category)?.label ?? ""}`
                .toLowerCase()
                .includes(needle),
        );
    }, [articles, submitted]);

    const updateArrows = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        setCanPrev(track.scrollLeft > 1);
        setCanNext(
            track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
        );
    }, []);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return undefined;

        track.scrollLeft = 0;
        updateArrows();
        track.addEventListener("scroll", updateArrows, { passive: true });
        const observer =
            typeof ResizeObserver === "undefined"
                ? null
                : new ResizeObserver(updateArrows);
        observer?.observe(track);

        // Mouse drag to scroll (touch already scrolls natively). Snapping is
        // paused while dragging, then the row settles on the nearest card.
        let startX = 0;
        let startScroll = 0;
        let pointerId: number | null = null;
        let moved = false;

        const stopClick = (event: Event) => {
            event.preventDefault();
            event.stopPropagation();
        };
        const onDown = (event: PointerEvent) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            pointerId = event.pointerId;
            startX = event.clientX;
            startScroll = track.scrollLeft;
            moved = false;
        };
        const onUp = (event: PointerEvent) => {
            if (pointerId !== event.pointerId) return;
            pointerId = null;
            if (!moved) return;
            delete track.dataset.dragging;
            // The click that ends a drag must not open the article under the cursor.
            track.addEventListener("click", stopClick, {
                capture: true,
                once: true,
            });
            window.setTimeout(
                () => track.removeEventListener("click", stopClick, true),
                0,
            );
            const gutter =
                Number.parseFloat(
                    window.getComputedStyle(track).scrollPaddingLeft,
                ) || 0;
            const edge = track.getBoundingClientRect().left + gutter;
            let shift = 0;
            let nearest = Number.POSITIVE_INFINITY;
            for (const item of Array.from(track.children)) {
                const distance = item.getBoundingClientRect().left - edge;
                if (Math.abs(distance) < nearest) {
                    nearest = Math.abs(distance);
                    shift = distance;
                }
            }
            const reduced = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;
            track.style.scrollSnapType = "";
            track.scrollTo({
                left: track.scrollLeft + shift,
                behavior: reduced ? "auto" : "smooth",
            });
        };
        const onMove = (event: PointerEvent) => {
            if (pointerId !== event.pointerId) return;
            // The button was let go somewhere we did not hear about: stop dragging.
            if (!(event.buttons & 1)) {
                onUp(event);
                return;
            }
            const delta = event.clientX - startX;
            // A small wobble while clicking must still count as a click.
            if (!moved && Math.abs(delta) < 10) return;
            if (!moved) {
                moved = true;
                track.setPointerCapture(pointerId);
                track.dataset.dragging = "true";
                track.style.scrollSnapType = "none";
            }
            track.scrollLeft = startScroll - delta;
        };
        const onDragStart = (event: Event) => event.preventDefault();

        track.addEventListener("pointerdown", onDown);
        track.addEventListener("pointermove", onMove);
        track.addEventListener("pointerup", onUp);
        track.addEventListener("pointercancel", onUp);
        // Letting go outside the row must end the drag too.
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
        track.addEventListener("dragstart", onDragStart);

        return () => {
            track.removeEventListener("scroll", updateArrows);
            track.removeEventListener("pointerdown", onDown);
            track.removeEventListener("pointermove", onMove);
            track.removeEventListener("pointerup", onUp);
            track.removeEventListener("pointercancel", onUp);
            window.removeEventListener("pointerup", onUp);
            window.removeEventListener("pointercancel", onUp);
            track.removeEventListener("dragstart", onDragStart);
            observer?.disconnect();
        };
    }, [updateArrows, category]);

    // The topic dropdown closes on Escape or a click anywhere outside it.
    useEffect(() => {
        if (!menuOpen) return undefined;
        const close = (event: Event) => {
            if (event instanceof KeyboardEvent) {
                if (event.key === "Escape") setMenuOpen(false);
                return;
            }
            const target = event.target as Element | null;
            if (
                !target?.closest(
                    "#journal-topic-menu, [aria-controls='journal-topic-menu']",
                )
            ) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("pointerdown", close);
        document.addEventListener("keydown", close);
        return () => {
            document.removeEventListener("pointerdown", close);
            document.removeEventListener("keydown", close);
        };
    }, [menuOpen]);

    const slide = (direction: 1 | -1) => {
        const track = trackRef.current;
        const first = track?.firstElementChild as HTMLElement | null;
        if (!track || !first) return;
        const gap =
            Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        track.scrollBy({
            left: direction * (first.offsetWidth + gap),
            behavior: reduced ? "auto" : "smooth",
        });
    };

    return (
        <main className={styles.root} id="main-content" tabIndex={-1}>
            <ArticleCursor />
            <div className={styles.hero}>
                <div
                    className={cn(
                        styles.toolbar,
                        searchOpen && styles.toolbarSearching,
                    )}
                >
                    <button
                        type="button"
                        className={styles.topicToggle}
                        aria-expanded={menuOpen}
                        aria-controls="journal-topic-menu"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {category === ALL
                            ? "All Posts"
                            : activeTopic?.label}
                        <svg
                            className={cn(
                                styles.topicChevron,
                                menuOpen && styles.topicChevronOpen,
                            )}
                            viewBox="0 0 24 24"
                            width="20"
                            height="20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M5 9l7 7 7-7" />
                        </svg>
                    </button>
                    <div
                        className={styles.filters}
                        role="group"
                        aria-label="Filter articles by topic"
                    >
                        {[
                            { id: ALL, label: "All Posts" },
                            ...topics,
                        ].map((topic) => (
                            <button
                                key={topic.id}
                                type="button"
                                className={styles.filter}
                                aria-pressed={category === topic.id}
                                onClick={() => {
                                        // Choosing a topic leaves the search.
                                        if (searchOpen) cancelSearch();
                                        setCategory(topic.id);
                                    }}
                            >
                                {topic.label}
                            </button>
                        ))}
                    </div>
                    <button
                        type="button"
                        className={styles.searchOpen}
                        aria-label="Search the blog"
                        onClick={openSearch}
                    >
                        <img
                            src={searchAsset}
                            alt=""
                            width="22"
                            height="22"
                            aria-hidden="true"
                        />
                    </button>
                    <ul
                            className={cn(styles.topicMenu, menuOpen && styles.topicMenuOpen)}
                            id="journal-topic-menu"
                            aria-hidden={!menuOpen}
                        >
                            {[
                                { id: ALL, label: "All Posts" },
                                ...topics,
                            ].map((topic) => (
                                <li key={topic.id}>
                                    <button
                                        type="button"
                                        className={styles.topicOption}
                                        tabIndex={menuOpen ? 0 : -1}
                                        aria-pressed={
                                            category === topic.id
                                        }
                                        onClick={() => {
                                            setCategory(topic.id);
                                            setMenuOpen(false);
                                        }}
                                    >
                                        {topic.label}
                                    </button>
                                </li>
                            ))}
                    </ul>
                    {searchOpen ? (
                        <form
                            className={styles.searchForm}
                            role="search"
                            onSubmit={submitSearch}
                        >
                            <img
                                className={styles.searchIcon}
                                src={searchAsset}
                                alt=""
                                width="22"
                                height="22"
                                aria-hidden="true"
                            />
                            <input
                                ref={searchRef}
                                className={styles.searchInput}
                                type="search"
                                value={draft}
                                placeholder="Search"
                                aria-label="Search the blog"
                                enterKeyHint="search"
                                onChange={(event) =>
                                    setDraft(event.target.value)
                                }
                                onKeyDown={(event) => {
                                    if (event.key === "Escape") cancelSearch();
                                }}
                            />
                            <button
                                type="button"
                                className={styles.searchCancel}
                                aria-label="Close search"
                                onClick={cancelSearch}
                            >
                                <svg
                                    viewBox="0 0 22 22"
                                    width="22"
                                    height="22"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.25"
                                    strokeLinecap="round"
                                    aria-hidden="true"
                                >
                                    <path d="M5 5l12 12M17 5L5 17" />
                                </svg>
                            </button>
                        </form>
                    ) : null}
                </div>

                {submitted !== null ? (
                    <section
                        className={styles.results}
                        aria-label="Search results"
                    >
                        <h1 className={styles.srOnly}>
                            Search results for “{submitted}”
                        </h1>
                        <p
                            // With no matches the empty state says it; the
                            // count stays for screen readers only.
                            className={
                                results.length > 0
                                    ? styles.resultsCount
                                    : styles.srOnly
                            }
                            role="status"
                            aria-live="polite"
                        >
                            Search results <span>{results.length}</span>
                        </p>
                        {results.length > 0 ? (
                            <ul className={styles.resultsList}>
                                {results.map((article) => (
                                    <li
                                        key={article.slug}
                                        className={styles.resultItem}
                                    >
                                        <JournalLink
                                            className={styles.resultLink}
                                            href={getArticlePath(article.slug)}
                                        >
                                            <ArticleCover
                                                className={styles.resultCover}
                                                cover={article.cover}
                                                alt=""
                                            />
                                            <span className={styles.resultText}>
                                                <span
                                                    className={
                                                        styles.resultCategory
                                                    }
                                                >
                                                    {
                                                        getCategory(
                                                            article.category,
                                                        )?.label
                                                    }
                                                </span>
                                                <span
                                                    className={
                                                        styles.resultTitle
                                                    }
                                                >
                                                    {article.title}
                                                </span>
                                                <span
                                                    className={
                                                        styles.resultMeta
                                                    }
                                                >
                                                    {formatArticleDate(
                                                        article.publishedAt,
                                                    )}{" "}
                                                    · {article.readingMinutes}{" "}
                                                    min read
                                                </span>
                                            </span>
                                        </JournalLink>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <>
                                <div className={styles.emptyState}>
                                    <span
                                        className={styles.emptyIcon}
                                        aria-hidden="true"
                                    >
                                        <img
                                            src={searchAsset}
                                            alt=""
                                            width="22"
                                            height="22"
                                        />
                                    </span>
                                    <h2 className={styles.emptyTitle}>
                                        No results for “{submitted}”
                                    </h2>
                                    <p className={styles.emptyText}>
                                        Try a different word, or have a look at
                                        our latest articles below.
                                    </p>
                                    <button
                                        type="button"
                                        className={styles.clearSearch}
                                        onClick={cancelSearch}
                                    >
                                        Clear search
                                    </button>
                                </div>
                                <div className={styles.suggested}>
                                    <h2 className={styles.blockTitle}>
                                        Suggested articles
                                    </h2>
                                    <ul className={styles.grid} data-cursor-area>
                                        {articles
                                            .slice(0, SUGGESTED_COUNT)
                                            .map((article) => (
                                                <li
                                                    key={article.slug}
                                                    className={styles.gridItem}
                                                >
                                                    <ArticleCard
                                                        article={article}
                                                        headingLevel="h3"
                                                    />
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                            </>
                        )}
                    </section>
                ) : null}

                {submitted === null ? (
                    <>
                        <header className={styles.intro}>
                            {activeTopic ? (
                                <h1 className={styles.title}>
                                    {activeTopic.heading}
                                </h1>
                            ) : (
                                <h1 className={styles.title}>
                                    {JOURNAL_COPY.titleLines.map((line) => (
                                        <span
                                            key={line}
                                            className={cn(
                                                styles.titleLine,
                                                line ===
                                                    JOURNAL_COPY.titleAccent &&
                                                    styles.titleAccent,
                                            )}
                                        >
                                            {line}{" "}
                                        </span>
                                    ))}
                                </h1>
                            )}
                            <p className={styles.lead}>
                                {activeTopic
                                    ? activeTopic.description
                                    : JOURNAL_COPY.intro}
                            </p>
                            {!activeTopic && featured.length > 2 ? (
                                <div className={styles.arrows}>
                                    <button
                                        type="button"
                                        className={styles.arrow}
                                        aria-label="Previous articles"
                                        disabled={!canPrev}
                                        onClick={() => slide(-1)}
                                    >
                                        <img
                                            className={cn(
                                                styles.arrowImage,
                                                styles.arrowPrev,
                                            )}
                                            src={arrowAsset}
                                            alt=""
                                            width="1080"
                                            height="1350"
                                            aria-hidden="true"
                                        />
                                    </button>
                                    <button
                                        type="button"
                                        className={styles.arrow}
                                        aria-label="Next articles"
                                        disabled={!canNext}
                                        onClick={() => slide(1)}
                                    >
                                        <img
                                            className={cn(
                                                styles.arrowImage,
                                                styles.arrowNext,
                                            )}
                                            src={arrowAsset}
                                            alt=""
                                            width="1080"
                                            height="1350"
                                            aria-hidden="true"
                                        />
                                    </button>
                                </div>
                            ) : null}
                        </header>

                        <p
                            className={styles.srOnly}
                            role="status"
                            aria-live="polite"
                        >
                            Showing {matching.length}{" "}
                            {matching.length === 1 ? "article" : "articles"}
                        </p>

                        {activeTopic && matching.length > 0 ? (
                            <section
                                className={styles.heroBlock}
                                aria-label={`${activeTopic.label} articles`}
                            >
                                <ul
                                    className={styles.grid}
                                    data-cursor-area
                                >
                                    {matching.map((article) => (
                                        <li
                                            key={article.slug}
                                            className={styles.gridItem}
                                        >
                                            <ArticleCard
                                                article={article}
                                                headingLevel="h2"
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ) : null}

                        {featured.length > 0 ? (
                            <section
                                className={styles.heroBlock}
                                aria-labelledby="journal-featured-title"
                            >
                                <h2
                                    id="journal-featured-title"
                                    className={styles.srOnly}
                                >
                                    Newest articles
                                </h2>
                                <ul
                                    className={styles.track}
                                    ref={trackRef}
                                    data-cursor-area
                                >
                                    {featured.map((article, index) => (
                                        <li
                                            key={article.slug}
                                            className={styles.slide}
                                        >
                                            <ArticleCard
                                                article={article}
                                                headingLevel="h3"
                                                priority={index === 0}
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ) : null}
                    </>
                ) : null}
            </div>

            {submitted === null &&
            (latest.length > 0 || sections.length > 0 || matching.length === 0) ? (
                <div className={styles.sections}>
                    {latest.length > 0 ? (
                        <section
                            className={styles.block}
                            aria-labelledby="journal-latest-title"
                        >
                            <div className={styles.blockHead}>
                                <h2
                                    id="journal-latest-title"
                                    className={styles.blockTitle}
                                >
                                    Latest
                                </h2>
                            </div>
                            <ul className={styles.grid} data-cursor-area>
                                {latest.map((article) => (
                                    <li
                                        key={article.slug}
                                        className={styles.gridItem}
                                    >
                                        <ArticleCard
                                            article={article}
                                            headingLevel="h3"
                                        />
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ) : null}

                    {sections.map((section) => {
                        const shown = section.items.slice(0, PER_TOPIC);

                        return (
                            <section
                                key={section.id}
                                className={styles.block}
                                aria-labelledby={`journal-topic-${section.id}`}
                            >
                                <div className={styles.blockHead}>
                                    <h2
                                        id={`journal-topic-${section.id}`}
                                        className={styles.blockTitle}
                                    >
                                        {section.label}
                                    </h2>
                                    <TextArrowAction
                                        as="button"
                                        type="button"
                                        className={styles.viewAllHead}
                                        onClick={() => showTopic(section.id)}
                                    >
                                        View all articles
                                    </TextArrowAction>
                                </div>
                                <ul className={styles.grid} data-cursor-area>
                                    {shown.map((article) => (
                                        <li
                                            key={article.slug}
                                            className={styles.gridItem}
                                        >
                                            <ArticleCard
                                                article={article}
                                                headingLevel="h3"
                                            />
                                        </li>
                                    ))}
                                </ul>
                                <TextArrowAction
                                    as="button"
                                    type="button"
                                    className={styles.viewAllArticles}
                                    onClick={() => showTopic(section.id)}
                                >
                                    View all articles
                                </TextArrowAction>
                            </section>
                        );
                    })}

                    {matching.length === 0 ? (
                        <p className={styles.empty}>
                            No articles in this topic yet.
                        </p>
                    ) : null}
                </div>
            ) : null}

            <JournalCta
                variant="band"
                tone="accent"
                id="journal-cta-title"
                {...JOURNAL_CLOSING_CTA}
            />
        </main>
    );
}
