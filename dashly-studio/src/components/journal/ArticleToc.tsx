import { useEffect, useId, useRef, useState, type MouseEvent } from "react";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { getSectionContentScrollTop, scrollToElement } from "@/utils/scrollToHash";

import styles from "./ArticleToc.module.css";

export interface TocItem {
    id: string;
    label: string;
}

/**
 * "On this page". A collapsible block on phones and tablets, an always-open
 * sticky rail on laptop. The current section is tracked while scrolling.
 */
export function ArticleToc({ items, inline = false }: { items: TocItem[]; inline?: boolean }) {
    const tocRef = useRef<HTMLElement>(null);
    const laptopViewport = useMediaQuery("(min-width: 64rem)");
    const isLaptop = laptopViewport && !inline;
    const [expanded, setExpanded] = useState(false);
    const listId = useId();
    const isOpen = isLaptop || expanded;
    const [activeId, setActiveId] = useState(items[0]?.id ?? "");

    // Keep the sticky offset tied to the actual list height, including wraps.
    useEffect(() => {
        const nav = tocRef.current;
        const rail = nav?.parentElement;
        if (!isLaptop || !nav || !rail) return;
        const measure = () => {
            rail.style.setProperty("--article-toc-height", `${nav.getBoundingClientRect().height}px`);
        };
        const observer = new ResizeObserver(measure);
        observer.observe(nav);
        measure();
        return () => {
            observer.disconnect();
            rail.style.removeProperty("--article-toc-height");
        };
    }, [isLaptop]);

    useEffect(() => {
        if (!isLaptop) return;
        const nav = tocRef.current;
        const rail = nav?.parentElement;
        const active = nav?.querySelector<HTMLElement>('[aria-current="location"]');
        if (!rail || !active) return;
        const bounds = rail.getBoundingClientRect();
        const item = active.getBoundingClientRect();
        // Only recenter when the section changes; manual rail scrolling stays free.
        const start = rail.scrollTop;
        const target = Math.max(0, Math.min(
            rail.scrollHeight - rail.clientHeight,
            start + item.top - bounds.top - (rail.clientHeight - item.height) / 2,
        ));
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            rail.scrollTop = target;
            return;
        }
        const duration = parseFloat(getComputedStyle(rail).getPropertyValue("--duration-slower"));
        const started = performance.now();
        let frame = 0;
        const animate = (now: number) => {
            const progress = Math.min(1, (now - started) / duration);
            // Smooth acceleration and deceleration, with no abrupt final snap.
            const eased = progress * progress * (3 - 2 * progress);
            rail.scrollTop = start + (target - start) * eased;
            if (progress < 1) frame = requestAnimationFrame(animate);
        };
        const interrupt = () => cancelAnimationFrame(frame);
        rail.addEventListener("wheel", interrupt, { passive: true });
        rail.addEventListener("pointerdown", interrupt, { passive: true });
        rail.addEventListener("touchstart", interrupt, { passive: true });
        frame = requestAnimationFrame(animate);
        return () => {
            interrupt();
            rail.removeEventListener("wheel", interrupt);
            rail.removeEventListener("pointerdown", interrupt);
            rail.removeEventListener("touchstart", interrupt);
        };
    }, [activeId, isLaptop]);

    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            // Use the same landing position as anchor navigation, so short
            // sections do not activate the following item after a click.
            const position = window.scrollY + 1;
            let current = items[0]?.id ?? "";

            for (const item of items) {
                const element = document.getElementById(item.id);
                if (element && getSectionContentScrollTop(element) <= position) {
                    current = item.id;
                }
            }

            setActiveId(current);
        };

        const schedule = () => {
            if (!frame) frame = window.requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);

        return () => {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, [items]);

    const handleClick = (id: string) => (event: MouseEvent) => {
        const target = document.getElementById(id);
        if (!target) return;

        event.preventDefault();
        scrollToElement(target);
        // Keep the section linkable without triggering a second, native jump.
        window.history.replaceState(null, "", `#${id}`);
    };

    return (
        <nav ref={tocRef} className={styles.toc} aria-label="On this page">
            <div className={styles.details} data-open={isOpen}>
                <button
                    type="button"
                    className={styles.summary}
                    tabIndex={isLaptop ? -1 : 0}
                    aria-expanded={isOpen}
                    aria-controls={listId}
                    onClick={() => { if (!isLaptop) setExpanded((value) => !value); }}
                >
                    On this page
                    <svg className={styles.chevron} viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="m3 5.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                </button>
                <div id={listId} className={styles.reveal} ref={(node) => { if (node) node.inert = !isOpen; }}>
                <div className={styles.revealInner}>
                <ol className={styles.list}>
                    {items.map((item) => (
                        <li key={item.id}>
                            <a
                                className={styles.link}
                                href={`#${item.id}`}
                                aria-current={item.id === activeId ? "location" : undefined}
                                onClick={handleClick(item.id)}
                            >
                                <span>{inline ? item.label.replace(/^\d+[.)]\s*/, "") : item.label}</span>
                            </a>
                        </li>
                    ))}
                </ol>
                </div>
                </div>
            </div>
        </nav>
    );
}
