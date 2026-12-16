import { Fragment, useLayoutEffect, useRef } from "react";

import { getSectionId } from "@/data/journal.js";
import { parseInlineLinks } from "@/data/inlineLinks.js";

import { ArticleCover } from "./ArticleCover";
import { JournalLink } from "./JournalLink";
import styles from "./ArticleBody.module.css";
import type { ArticleBlock, ArticleSection } from "./types";

/** A paragraph's text, with any `[words](/path/)` turned into internal links. */
function InlineText({ text }: { text: string }) {
    return (
        <>
            {parseInlineLinks(text).map((segment: { text: string; href?: string }, index: number) =>
                segment.href ? (
                    <JournalLink key={index} href={segment.href} className={styles.inlineLink}>
                        {segment.text}
                    </JournalLink>
                ) : (
                    <Fragment key={index}>{segment.text}</Fragment>
                ),
            )}
        </>
    );
}

function Block({ block }: { block: ArticleBlock }) {
    switch (block.type) {
        case "p":
            return (
                <p>
                    <InlineText text={block.text} />
                </p>
            );
        case "h3":
            return <h3>{block.text}</h3>;
        case "list": {
            const List = block.ordered ? "ol" : "ul";
            return (
                <List>
                    {block.items.map((item, index) => (
                        <li key={item}>
                            {item}
                            {block.children?.[index] && (
                                <ul>{block.children[index].map((child) => <li key={child}>{child}</li>)}</ul>
                            )}
                        </li>
                    ))}
                </List>
            );
        }
        case "quote":
            return (
                <blockquote>
                    <p>{block.text}</p>
                </blockquote>
            );
        case "image":
            return (
                <figure className={styles.figure}>
                    <ArticleCover className={styles.image} tone={block.tone} />
                    <figcaption>{block.caption}</figcaption>
                </figure>
            );
        case "code":
            return (
                // Focusable so keyboard users can scroll a long line.
                <pre className={styles.code} tabIndex={0}>
                    <code data-language={block.language}>{block.code}</code>
                </pre>
            );
        case "note":
            return <p className={styles.note}>{block.text}</p>;
        case "links":
            return (
                <p className={styles.links}>
                    {block.label}:{" "}
                    {block.items.map((item, itemIndex) => (
                        <Fragment key={item.href}>
                            {itemIndex > 0 ? "; " : null}
                            {item.href.startsWith("/") ? (
                                <JournalLink href={item.href}>{item.label}</JournalLink>
                            ) : (
                                <a href={item.href} target="_blank" rel="noopener noreferrer">
                                    {item.label}
                                </a>
                            )}
                        </Fragment>
                    ))}
                </p>
            );
        case "table":
            return <ArticleTable block={block} />;
    }
}

function ArticleTable({ block }: { block: Extract<ArticleBlock, { type: "table" }> }) {
    const wrapRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const wrap = wrapRef.current;
        const table = wrap?.querySelector("table");
        const frame = table?.parentElement;
        if (!wrap || !table || !frame) return;

        let active = true;
        const measure = () => {
            if (!active) return;
            // Measure the normal table before deciding whether rows need stacking.
            // Both changes happen before paint, including when the viewport grows.
            table.removeAttribute("data-overflow");
            const cellOverflows = Array.from(table.querySelectorAll("th, td"))
                .some((cell) => cell.scrollWidth > cell.clientWidth + 1);
            if (cellOverflows || table.getBoundingClientRect().width > frame.clientWidth + 1 || table.scrollWidth > frame.clientWidth + 1) {
                table.setAttribute("data-overflow", "true");
            }
        };
        const observer = new ResizeObserver(measure);
        observer.observe(wrap);
        document.fonts.addEventListener("loadingdone", measure);
        void document.fonts.ready.then(measure);
        measure();
        return () => {
            active = false;
            observer.disconnect();
            document.fonts.removeEventListener("loadingdone", measure);
        };
    }, [block]);

    return (
        <div ref={wrapRef} className={styles.tableWrap}>
            <div className={styles.tableFrame}>
            <table className={styles.table} role="table" data-columns={block.head.length} data-column-layout={block.columnLayout}>
                <thead role="rowgroup">
                    <tr role="row">
                        {block.head.map((cell) => (
                            <th key={cell} scope="col" role="columnheader">
                                {cell}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody role="rowgroup">
                    {block.rows.map((row, rowIndex) => (
                        <tr key={`${rowIndex}-${row[0]}`} role="row">
                            {row.map((cell, cellIndex) =>
                                cellIndex === 0 ? (
                                    <th key={cellIndex} scope="row" role="rowheader">
                                        {cell}
                                    </th>
                                ) : (
                                    <td key={cellIndex} role="cell">
                                        <span className={styles.cellLabel} aria-hidden="true">
                                            {block.head[cellIndex]}
                                        </span>
                                        {cell}
                                    </td>
                                ),
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
        </div>
    );
}

interface ArticleBodyProps {
    intro: string;
    lead?: ArticleBlock[];
    sections: ArticleSection[];
}

/**
 * Renders an article's intro and sections; the CTA belongs after the article.
 */
export function ArticleBody({ intro, lead = [], sections }: ArticleBodyProps) {
    return (
        <div className={styles.body}>
            <p className={styles.intro}>{intro}</p>
            {lead.length > 0 ? (
                <div className={styles.lead}>
                    {lead.map((block, blockIndex) => (
                        <Block key={blockIndex} block={block} />
                    ))}
                </div>
            ) : null}
            {sections.map((section) => {
                const id = getSectionId(section.heading);

                return (
                        <section key={id} id={id} aria-labelledby={`${id}-title`}>
                            <h2 id={`${id}-title`}>{section.heading}</h2>
                            {section.blocks.map((block, blockIndex) => (
                                <Block key={blockIndex} block={block} />
                            ))}
                        </section>
                );
            })}
        </div>
    );
}
