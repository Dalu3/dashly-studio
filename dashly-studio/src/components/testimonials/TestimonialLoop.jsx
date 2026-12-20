import { useEffect, useRef, useState } from "react";

import { ANIMATION_PREWARM_ROOT_MARGIN } from "../../constants/performance";
import styles from "./TestimonialLoop.module.css";

/** Auto-scroll speed in CSS px per second — slow enough to read in passing. */
const AUTO_SPEED = 28;
/** Quiet time (ms) after the last touch or scroll movement before the drift
 *  resumes. Long enough to cover the slow tail of a momentum scroll, where
 *  one-pixel steps arrive far apart: resuming (and re-centring) inside that
 *  tail cuts the momentum off with a visible jerk. */
const RESUME_DELAY = 150;
/** The drift eases from 0 to full speed over this long (ms) on resume. */
const RESUME_RAMP = 150;
/** Identical copies of the cards. Enough that a hard flick never runs out of
 *  content before the row is silently re-centred while idle. */
const COPIES = 5;
/** The middle copy (0-based). The scroll offset is kept within half a copy of
 *  its start, leaving room to flick in both directions. */
const HOME_COPY = 2;

/**
 * Endless, slowly drifting row of cards that people can swipe natively.
 *
 * The row is a real horizontal scroll container, so swiping, momentum and
 * direction locking are the phone's own — exactly how any other horizontal
 * list feels. On top of that, while nobody is touching it, the row drifts
 * slowly to the left.
 *
 * - Finger resting on a card: the drift stops, so a card can be read. A mouse
 *   merely hovering does not stop it; only dragging does. Scrolling the page vertically over the row does not
 *   stop it.
 * - Mouse: drag to browse (trackpads scroll natively).
 * - Swipe or flick: native scrolling, native momentum.
 * - Once touch and momentum have been quiet for RESUME_DELAY: the drift
 *   resumes from wherever the row was left.
 *
 * The loop is endless because the cards are repeated COPIES times. The scroll
 * position is only written while idle (never as a gesture starts or runs, which
 * would hitch it or kill iOS momentum), and only once it has strayed more than
 * half a copy from HOME_COPY. It then shifts by whole copies — they are
 * identical, so the jump is invisible. The drift's transform stays in place
 * through a gesture, so touching the row writes nothing at all.
 *
 * Decorative copy only (aria-hidden); the section renders an accessible,
 * static list of the same reviews for assistive technology.
 */
export function TestimonialLoop({ children, className = "", reverse = false }) {
    const rootRef = useRef(null);
    const trackRef = useRef(null);
    const copyRef = useRef(null);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const root = rootRef.current;
        const track = trackRef.current;
        const copy = copyRef.current;

        if (!root || !track || !copy) return undefined;

        let copyWidth = 0;
        // The drift is a sub-pixel transform on the track, NOT scrollLeft:
        // phones round scroll offsets to whole (device) pixels and update
        // them on the main thread, which made a 28px/s drift step and stutter.
        // A transform is composited and moves smoothly at any speed.
        let drift = 0; // px, within (-copyWidth, copyWidth)
        let lastSeen = -1; // scrollLeft after our last write or the last movement
        let frame = 0;
        let lastTime = 0;
        let resumedAt = 0; // timestamp the drift last resumed (for the ramp)
        let isVisible = false;
        let isTouching = false;
        let isUserScrolling = false;
        // Mouse drag-to-scroll (touch and trackpads scroll natively).
        let dragPointerId = null;
        let dragLastX = 0;
        let dragStartX = 0;
        let resumeTimer = 0;

        const setScroll = (value) => {
            root.scrollLeft = value;
            lastSeen = root.scrollLeft;
        };

        // Shift by whole copies back towards the home copy. Writes nothing
        // while the row is already within half a copy of it.
        const recentre = () => {
            if (copyWidth <= 0) return;
            const offset = root.scrollLeft - copyWidth * HOME_COPY;
            const copiesAway = Math.round(offset / copyWidth);
            if (copiesAway) setScroll(root.scrollLeft - copiesAway * copyWidth);
        };

        const hasMoved = () => Math.abs(root.scrollLeft - lastSeen) >= 0.5;

        const applyDrift = () => {
            track.style.transform = `translate3d(${drift}px, 0, 0)`;
        };

        const measure = () => {
            const width = copy.getBoundingClientRect().width;
            if (width <= 0) return;
            const ratio = copyWidth > 0 ? root.scrollLeft / copyWidth : HOME_COPY;
            copyWidth = width;
            drift = 0;
            applyDrift();
            setScroll(ratio * copyWidth);
            recentre();
            setIsReady(true);
        };

        const isIdle = () =>
            !isTouching && !isUserScrolling && dragPointerId === null;

        const tick = (time) => {
            frame = 0;
            const elapsedMs = lastTime ? Math.min(time - lastTime, 50) : 0;
            lastTime = time;

            if (isIdle() && copyWidth > 0) {
                if (!resumedAt) resumedAt = time;
                const ramp = Math.min(1, (time - resumedAt) / RESUME_RAMP);
                // A brief linear ramp: no jerk, but visibly moving at once.
                const speed = AUTO_SPEED * ramp * (reverse ? -1 : 1);
                drift -= (speed * elapsedMs) / 1000;
                // Copies are identical, so jumping back one copy is invisible.
                drift %= copyWidth;
                applyDrift();
            }

            if (isVisible) frame = window.requestAnimationFrame(tick);
        };

        const start = () => {
            if (!frame) {
                lastTime = 0;
                frame = window.requestAnimationFrame(tick);
            }
        };

        const stop = () => {
            if (frame) window.cancelAnimationFrame(frame);
            frame = 0;
        };

        const scheduleResume = () => {
            window.clearTimeout(resumeTimer);
            resumeTimer = window.setTimeout(() => {
                if (isTouching || dragPointerId !== null) return;
                // Still coasting, but its scroll event has not arrived yet.
                if (hasMoved()) {
                    lastSeen = root.scrollLeft;
                    scheduleResume();
                    return;
                }
                isUserScrolling = false;
                recentre(); // safe: the gesture and its momentum are over
                lastTime = 0;
                resumedAt = 0;
            }, RESUME_DELAY);
        };

        let touchStartX = 0;
        let touchStartY = 0;

        const onTouchStart = (event) => {
            const touch = event.touches?.[0];
            touchStartX = touch?.clientX ?? 0;
            touchStartY = touch?.clientY ?? 0;
            isTouching = true; // a finger resting on a card holds the row
            window.clearTimeout(resumeTimer);
        };

        // A mostly vertical move means the visitor is scrolling the page past
        // the reviews, not reading one: let the drift carry on.
        const onTouchMove = (event) => {
            if (!isTouching) return;
            const touch = event.touches?.[0];
            if (!touch) return;
            const dx = Math.abs(touch.clientX - touchStartX);
            const dy = Math.abs(touch.clientY - touchStartY);
            if (dy > 8 && dy > dx) {
                isTouching = false;
                lastTime = 0;
            }
        };

        const onTouchEnd = () => {
            if (!isTouching && !isUserScrolling) return; // page scroll: already drifting
            isTouching = false;
            scheduleResume();
        };

        const onScroll = () => {
            // Ignore the scroll events our own writes produce.
            if (!hasMoved()) return;
            isUserScrolling = true;
            lastSeen = root.scrollLeft;
            if (!isTouching) scheduleResume();
        };

        const onPointerDown = (event) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            dragPointerId = event.pointerId;
            dragLastX = event.clientX;
            window.clearTimeout(resumeTimer);
            dragStartX = event.clientX;
        };

        const onPointerMove = (event) => {
            if (event.pointerId !== dragPointerId) return;
            // Capture only once this is clearly a drag: capturing on press
            // would steal a plain click from the card underneath.
            if (!root.dataset.dragging && Math.abs(event.clientX - dragStartX) > 4) {
                try {
                    root.setPointerCapture(event.pointerId);
                } catch {
                    // Pointer already gone.
                }
                root.dataset.dragging = "true";
            }
            root.scrollLeft -= event.clientX - dragLastX;
            dragLastX = event.clientX;
        };

        const endMouseDrag = (event) => {
            if (event.pointerId !== dragPointerId) return;
            dragPointerId = null;
            delete root.dataset.dragging;
            scheduleResume();
        };

        root.addEventListener("pointerdown", onPointerDown);
        root.addEventListener("pointermove", onPointerMove);
        // On window: an uncaptured press may be released outside the row.
        window.addEventListener("pointerup", endMouseDrag);
        window.addEventListener("pointercancel", endMouseDrag);
        root.addEventListener("touchstart", onTouchStart, { passive: true });
        root.addEventListener("touchmove", onTouchMove, { passive: true });
        root.addEventListener("touchend", onTouchEnd, { passive: true });
        root.addEventListener("touchcancel", onTouchEnd, { passive: true });
        root.addEventListener("scroll", onScroll, { passive: true });

        measure();
        const resizeObserver = new ResizeObserver(measure);
        resizeObserver.observe(copy);

        // Only animate near the viewport.
        let intersectionObserver = null;
        if ("IntersectionObserver" in window) {
            intersectionObserver = new IntersectionObserver(
                ([entry]) => {
                    isVisible = Boolean(entry?.isIntersecting);
                    if (isVisible) start();
                    else stop();
                },
                { rootMargin: ANIMATION_PREWARM_ROOT_MARGIN, threshold: 0 },
            );
            intersectionObserver.observe(root);
        } else {
            isVisible = true;
            start();
        }

        return () => {
            stop();
            window.clearTimeout(resumeTimer);
            resizeObserver.disconnect();
            intersectionObserver?.disconnect();
            root.removeEventListener("pointerdown", onPointerDown);
            root.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", endMouseDrag);
            window.removeEventListener("pointercancel", endMouseDrag);
            root.removeEventListener("touchstart", onTouchStart);
            root.removeEventListener("touchmove", onTouchMove);
            root.removeEventListener("touchend", onTouchEnd);
            root.removeEventListener("touchcancel", onTouchEnd);
            root.removeEventListener("scroll", onScroll);
        };
    }, [reverse]);

    return (
        <div
            ref={rootRef}
            className={`${styles.root} ${className}`.trim()}
            data-ready={isReady ? "true" : undefined}
            aria-hidden="true"
            tabIndex={-1}
        >
            <div ref={trackRef} className={styles.track}>
                {Array.from({ length: COPIES }, (_, index) => (
                    <div
                        key={index}
                        ref={index === 0 ? copyRef : undefined}
                        className={styles.copy}
                    >
                        {children}
                    </div>
                ))}
            </div>
        </div>
    );
}
