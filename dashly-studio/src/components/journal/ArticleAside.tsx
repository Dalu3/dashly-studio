import { useEffect, useRef, useState, type MouseEvent } from "react";

import { SOCIAL_PROFILE_LINKS } from "@/constants/socialLinks";
import { cn } from "@/utils/cn";
import { isPlainLeftClick } from "@/utils/navigateToPath";
import { navigateToHash } from "@/utils/scrollToHash";

import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import styles from "./ArticleAside.module.css";

interface ArticleAsideProps {
    title: string;
    url: string;
    className?: string;
}

const ICON_PROPS = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
};

const LinkIcon = () => (
    <svg {...ICON_PROPS}>
        <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5" />
        <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5" />
    </svg>
);

const LinkedInIcon = () => (
    <svg {...ICON_PROPS} strokeWidth={2.5}>
        <circle cx="5" cy="5" r="1.25" fill="currentColor" stroke="none" />
        <path d="M5 10v10M11 20V10m0 4a4 4 0 0 1 8 0v6" />
    </svg>
);

const InstagramIcon = () => (
    <svg {...ICON_PROPS} strokeWidth={1.75}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="3.75" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </svg>
);

const MailIcon = () => (
    <svg {...ICON_PROPS}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
    </svg>
);

/**
 * Right-hand side of an article: share buttons and a short note about the
 * studio. Sticky beside the text on wide screens, stacked under it otherwise.
 */
export function ArticleAside({ title, url, className }: ArticleAsideProps) {
    const [copied, setCopied] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard blocked: the other share links still work.
        }
    };

    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    const links = [
        {
            label: "Share on LinkedIn",
            href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
            icon: <LinkedInIcon />,
            external: true,
        },
        {
            // Instagram has no share-URL, so this opens the studio's profile.
            label: "Dashly Studio on Instagram",
            href:
                SOCIAL_PROFILE_LINKS.find((p) => p.platform === "instagram")
                    ?.href ?? "https://www.instagram.com/",
            icon: <InstagramIcon />,
            external: true,
        },
        {
            label: "Share by email",
            href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
            icon: <MailIcon />,
            external: false,
        },
    ];

    return (
        <aside
            className={cn(styles.aside, className)}
            aria-label="Share and about"
        >
            <section className={styles.about} aria-labelledby="about-dashly">
                <img
                    className={styles.aboutImage}
                    src="/images/blog/how-to-choose-website-team-at-laptop.webp"
                    alt=""
                    width={1600}
                    height={800}
                    loading="lazy"
                    decoding="async"
                />
                <div className={styles.aboutBody}>
                    <h2 id="about-dashly" className={styles.aboutTitle}>
                        Dashly Studio
                    </h2>
                    <p className={styles.aboutText}>
                        We design and build custom-coded{" "}
                        <span className={styles.noBreak}>e-commerce</span> and
                        catalogue websites for UK product businesses, written
                        from scratch with no templates.
                    </p>
                    <TextArrowAction
                        className={styles.aboutAction}
                        href="/#work"
                        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                            if (isPlainLeftClick(event)) {
                                navigateToHash(event, "#work", "/");
                            }
                        }}
                    >
                        See our work
                    </TextArrowAction>
                </div>
            </section>

            <div className={styles.share}>
                <p className={styles.shareLabel}>Share this article</p>
                <ul className={styles.shareList}>
                    <li>
                        <button
                            type="button"
                            className={styles.shareButton}
                            onClick={copyLink}
                            aria-label={copied ? "Link copied" : "Copy link"}
                        >
                            <LinkIcon />
                        </button>
                    </li>
                    {links.map((link) => (
                        <li key={link.label}>
                            <a
                                className={styles.shareButton}
                                href={link.href}
                                aria-label={link.label}
                                {...(link.external
                                    ? {
                                          target: "_blank",
                                          rel: "noopener noreferrer",
                                      }
                                    : {})}
                            >
                                {link.icon}
                            </a>
                        </li>
                    ))}
                </ul>
                <p className={styles.copied} role="status">
                    {copied ? "Link copied" : ""}
                </p>
            </div>
        </aside>
    );
}
