import type { MouseEvent } from "react";

import { isPlainLeftClick, navigateToPath } from "@/utils/navigateToPath";

import styles from "./Breadcrumbs.module.css";

export interface BreadcrumbItem {
    label: string;
    /** Site-internal path. Omit for a non-link crumb. */
    href?: string;
}

interface BreadcrumbsProps {
    /** Trail from the home page to the current page (last item is current). */
    items: readonly BreadcrumbItem[];
}

/**
 * Breadcrumb trail for any page. It owns its own row: full site width, with
 * the same offset below the floating header as the Blog page's first row, so
 * the trail sits at one fixed spot on every page that uses it.
 */
export function Breadcrumbs({ items }: BreadcrumbsProps) {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
        if (!isPlainLeftClick(event)) return;
        event.preventDefault();
        navigateToPath(href);
    };

    return (
        <nav className={styles.root} aria-label="Breadcrumb">
            <ol className={styles.list}>
                {items.map((item, index) => {
                    const isCurrent = index === items.length - 1;

                    return (
                        <li
                            key={`${item.label}-${index}`}
                            className={isCurrent ? styles.current : undefined}
                            aria-current={isCurrent ? "page" : undefined}
                        >
                            {item.href && !isCurrent ? (
                                <a
                                    href={item.href}
                                    onClick={(event) =>
                                        handleClick(event, item.href as string)
                                    }
                                >
                                    {item.label}
                                </a>
                            ) : (
                                <span className={styles.text}>{item.label}</span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
