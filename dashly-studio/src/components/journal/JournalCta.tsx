import { cn } from "@/utils/cn";
import { queueReviewRequest } from "@/constants/reviewRequest";
import { isPlainLeftClick } from "@/utils/navigateToPath";

import { ArrowControl } from "../ui/ArrowControl.jsx";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import { JournalLink } from "./JournalLink";
import styles from "./JournalCta.module.css";

interface JournalCtaProps {
    /** `inline` sits inside an article; `band` is a full-width closing block. */
    variant: "inline" | "band";
    /** Surface for the band. `ink` follows light content, `accent` precedes the dark footer. */
    tone?: "ink" | "accent";
    eyebrow?: string;
    title: string;
    /** A word inside `title` shown in the accent colour (band only). */
    titleAccent?: string;
    text: string;
    /** Ticked list under the copy (band only). */
    checks?: { title: string }[];
    /** Small print under the button (band with steps only). */
    note?: string;
    label: string;
    href: string;
    /** Quieter second action beside the main one (accent band only). */
    secondaryLabel?: string;
    secondaryHref?: string;
    id?: string;
}

function AccentTitle({ title, accent }: { title: string; accent?: string }) {
    if (!accent || !title.includes(accent)) return <>{title}</>;
    const [before, ...rest] = title.split(accent);
    return (
        <>
            {before}
            <span className={styles.bandAccentWord}>{accent}</span>
            {rest.join(accent)}
        </>
    );
}

export function JournalCta({
    variant,
    tone = "ink",
    eyebrow,
    title,
    titleAccent,
    text,
    checks,
    note,
    label,
    href,
    secondaryLabel,
    secondaryHref,
    id = "journal-cta-title",
}: JournalCtaProps) {
    const button = (
        <JournalLink className={styles.button} href={href}>
            {label}
        </JournalLink>
    );

    if (variant === "inline") {
        return (
            <aside className={styles.inline} aria-label={label}>
                <p className={styles.inlineTitle}>{title}</p>
                <p className={styles.inlineText}>{text}</p>
                <TextArrowAction
                    as={JournalLink}
                    className={styles.inlineAction}
                    href={href}
                >
                    {label}
                </TextArrowAction>
            </aside>
        );
    }

    if (checks) {
        return (
            <section
                className={cn(styles.band, tone === "accent" && styles.bandAccent)}
                aria-labelledby={id}
            >
                <div className={styles.bandInner}>
                    <div className={styles.bandCopy}>
                        {eyebrow ? (
                            <p className={styles.eyebrow}>{eyebrow}</p>
                        ) : null}
                        <h2 id={id} className={styles.bandTitle}>
                            <AccentTitle title={title} accent={titleAccent} />
                        </h2>
                        <p className={styles.bandText}>{text}</p>
                    <ul className={styles.checks}>
                        {checks.map((item) => (
                            <li key={item.title} className={styles.check}>
                                <span
                                    className={styles.checkMark}
                                    aria-hidden="true"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        width="14"
                                        height="14"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                                    </svg>
                                </span>
                                {item.title}
                            </li>
                        ))}
                    </ul>
                    </div>
                    <div className={styles.actions}>
                        <JournalLink
                            className={styles.cardButton}
                            href={href}
                            onClick={(event) => {
                                if (isPlainLeftClick(event)) queueReviewRequest();
                            }}
                        >
                            {label}
                            <ArrowControl variant="accent" />
                        </JournalLink>
                        {secondaryLabel && secondaryHref ? (
                            <JournalLink
                                className={styles.secondaryButton}
                                href={secondaryHref}
                            >
                                {secondaryLabel}
                            </JournalLink>
                        ) : null}
                        {note ? <p className={styles.note}>{note}</p> : null}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section
            className={cn(styles.band, tone === "accent" && styles.bandAccent)}
            aria-labelledby={id}
        >
            <div className={styles.bandInner}>
                <div className={styles.bandCopy}>
                    {eyebrow ? (
                        <p className={styles.eyebrow}>{eyebrow}</p>
                    ) : null}
                    <h2 id={id} className={styles.bandTitle}>
                        <AccentTitle title={title} accent={titleAccent} />
                    </h2>
                    <p className={styles.bandText}>{text}</p>
                </div>
                {button}
            </div>
        </section>
    );
}
