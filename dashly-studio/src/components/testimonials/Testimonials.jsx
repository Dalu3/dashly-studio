import { useRef } from "react";

import styles from "./Testimonials.module.css";
import { DragCarousel } from "../selected-work/DragCarousel";
import { TestimonialLoop } from "./TestimonialLoop.jsx";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { TextArrowAction } from "../ui/TextArrowAction.jsx";
import { navigateToHash } from "../../utils/scrollToHash";
import { REVIEW_OFFER_LABEL, REVIEW_REQUEST_EVENT } from "../../constants/reviewRequest";
import { GOOGLE_REVIEWS_URL, TESTIMONIALS } from "../../data/testimonials.js";

/* A small resting tilt per card, cycled, so the row reads as hand-placed
   cards rather than a rigid grid. */
const CARD_TILTS = ["-1.5deg", "0.75deg", "-0.5deg", "1.25deg"];

/* A tap or click is short and still; anything longer is someone holding the
   card to read it, and anything that moves is a swipe or drag. */
const TAP_MAX_MS = 500;
const TAP_MAX_MOVE = 8;

function useTapToOpen(url) {
    const press = useRef(null);

    return {
        onPointerDown: (event) => {
            press.current = { time: event.timeStamp, x: event.clientX, y: event.clientY };
        },
        onClick: (event) => {
            const start = press.current;
            press.current = null;

            if (!start || event.timeStamp - start.time > TAP_MAX_MS) return;
            if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > TAP_MAX_MOVE) return;

            window.open(url, "_blank", "noopener,noreferrer");
        },
    };
}

function Stars({ rating }) {
    return (
        <span className={styles.stars} role="img" aria-label={`Rated ${rating} out of 5`}>
            {Array.from({ length: 5 }, (_, index) => (
                <svg
                    key={index}
                    viewBox="0 0 24 24"
                    focusable="false"
                    aria-hidden="true"
                    data-filled={index < rating ? "true" : "false"}
                >
                    <path d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                </svg>
            ))}
        </span>
    );
}

/* Under the intro on phones and tablets, beside it on laptop. */
function Actions() {
    const requestCall = (event) => {
        window.dispatchEvent(new Event(REVIEW_REQUEST_EVENT));
        navigateToHash(event, "#contact");
    };

    return (
        <div className={styles.actions}>
            <TextArrowAction
                href="#contact"
                className={styles.primaryAction}
                onClick={requestCall}
            >
                {REVIEW_OFFER_LABEL}
            </TextArrowAction>
        </div>
    );
}

/* Card body shared by the drag carousel (laptop) and the loop (phones). */
function TestimonialCard({ item, index }) {
    const tapHandlers = useTapToOpen(GOOGLE_REVIEWS_URL);
    const isGoogleReview = item.source === "Google review";
    const className = [
        styles.card,
        !item.quote && styles.cardCompact,
        isGoogleReview && styles.cardLinked,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <figure
            {...(isGoogleReview ? tapHandlers : {})}
            className={className}
            style={{ "--card-tilt": CARD_TILTS[index % CARD_TILTS.length] }}
        >
            <Stars rating={item.rating} />

            {item.quote && (
                <blockquote className={styles.quote}>
                    <p>&ldquo;{item.quote}&rdquo;</p>
                </blockquote>
            )}

            <figcaption className={styles.author}>
                <span className={styles.avatar} aria-hidden="true">
                    {/* Generic person icon instead of an initial. */}
                    <svg viewBox="0 0 24 24" focusable="false">
                        <circle cx="12" cy="8.5" r="3.75" />
                        <path d="M4.75 19.25c0-3.6 3.25-6 7.25-6s7.25 2.4 7.25 6" />
                    </svg>
                </span>
                <span className={styles.authorText}>
                    <span className={styles.name}>{item.name}</span>
                    <span className={styles.role}>
                        {[item.role, item.source].filter(Boolean).join(" · ")}
                    </span>
                </span>
            </figcaption>
        </figure>
    );
}

/* The review cards themselves, shared with the About page. Every screen size
   gets the slow, continuous loop (swipe, trackpad or mouse-drag to browse).
   Anyone who has asked the OS to reduce motion gets the still drag carousel
   instead. */
export function TestimonialCards() {
    const prefersReducedMotion = usePrefersReducedMotion();
    const useLoop = !prefersReducedMotion;

    return (
        <div className={styles.cards}>
            {useLoop ? (
                <>
                    {/* Decorative moving copy (aria-hidden inside TestimonialLoop);
                        screen readers get the same reviews once, still. */}
                    <TestimonialLoop className={styles.loop}>
                        <div className={styles.loopRow}>
                            {TESTIMONIALS.map((item, index) => (
                                <TestimonialCard key={item.id} item={item} index={index} />
                            ))}
                        </div>
                    </TestimonialLoop>
                    <div className={styles.srOnly}>
                        {TESTIMONIALS.map((item, index) => (
                            <TestimonialCard key={item.id} item={item} index={index} />
                        ))}
                    </div>
                </>
            ) : (
                <DragCarousel className={styles.carousel} label="Client testimonials">
                    {TESTIMONIALS.map((item, index) => (
                        <TestimonialCard key={item.id} item={item} index={index} />
                    ))}
                </DragCarousel>
            )}
        </div>
    );
}

export default function Testimonials() {
    return (
        <section
            className={styles.root}
            id="testimonials"
            aria-labelledby="testimonials-title"
        >
            <div className={styles.content}>
                <header className={styles.header}>
                    <h2 id="testimonials-title" className={styles.title}>
                        Kind words from{" "}
                        <span className={styles.titleLine}>
                            the people{" "}
                            <span className={styles.titleUnderline}>we build for</span>
                        </span>
                    </h2>

                    <div className={styles.introRow}>
                        <p className={styles.intro}>
                            Every project is a partnership.{" "}
                            <span className={styles.introSentence}>
                                <span className={styles.introPhone}>
                                    Here&rsquo;s what our clients say about
                                    working with us.
                                </span>
                                <span className={styles.introWide}>
                                    Hear from the people we&rsquo;ve had the
                                    pleasure of working with.
                                </span>
                            </span>
                        </p>
                        <Actions />
                    </div>
                </header>
            </div>

            <TestimonialCards />
        </section>
    );
}
