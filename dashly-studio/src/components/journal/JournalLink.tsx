import type { AnchorHTMLAttributes, MouseEvent } from "react";

import { navigateToHash } from "@/utils/scrollToHash";
import { isPlainLeftClick, navigateToPath } from "@/utils/navigateToPath";

interface JournalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    /** A site-internal path, optionally with a hash (`/#contact`). */
    href: string;
}

/**
 * Internal link with a real `href` (so it works with no JS, in a new tab and
 * for crawlers) that navigates in-app on a plain click.
 */
export function JournalLink({ href, onClick, ...props }: JournalLinkProps) {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event);
        if (!isPlainLeftClick(event)) return;

        event.preventDefault();

        const hashIndex = href.indexOf("#");
        if (hashIndex === -1) {
            navigateToPath(href);
            return;
        }

        const path = href.slice(0, hashIndex) || "/";
        // Another page: start it at the top, so the scroll down to the section
        // is visible instead of landing from wherever this page was left.
        if (path !== window.location.pathname) {
            window.scrollTo({ top: 0, behavior: "instant" });
        }

        navigateToHash(null, href.slice(hashIndex), path);
    };

    return <a href={href} onClick={handleClick} {...props} />;
}
