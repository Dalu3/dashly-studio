import { useEffect, useRef, useState } from "react";

import { ANIMATION_PREWARM_ROOT_MARGIN } from "../../constants/performance";
import styles from "./TestimonialLoop.module.css";

/** Auto-scroll speed in CSS px per second — slow enough to read in passing. */
const AUTO_SPEED = 28;
/** Quiet time (ms) after the last touch or scroll event before the drift
 *  resumes. Every momentum scroll event restarts this timer, so it counts from
 *  the moment the row actually comes to rest. Just long enough to bridge the
 *  gap between momentum scroll events, so the restart feels immediate. */
const RESUME_DELAY = 80;
/** The drift eases from 0 to full speed over this long (ms) on resume. */
const RESUME_RAMP = 150;
/** Identical copies of the cards. Enough that a hard flick never runs out of
 *  content before the row is silently re-centred while idle. */
const COPIES = 5;
/** The copy the row is kept within while idle (0-based). */
const HOME_COPY = 1;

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
 * The loop is endless because the cards are repeated COPIES times. Only while
 * idle (never during a gesture, which would kill iOS momentum) the scroll
 * position is shifted by exactly one copy width to stay near HOME_COPY — the
 * copies are identical, so the jump is invisible.
 *
 * Decorative copy only (aria-hidden); the section renders an accessible,
 * static list of the same reviews for assistive technology.
 */
export function TestimonialLoop({ children, className = "" }) {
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
        let drift = 0; // px, within (-copyWidth, 0]
        let lastWritten = -1; // scrollLeft as read back after our last write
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

        const homeStart = () => copyWidth * HOME_COPY;

        // Shift by whole copies so the row sits within the home copy.
        const recentre = () => {
            if (copyWidth <= 0) return;
            const start = homeStart();
            let next = root.scrollLeft;
            while (next >= start + copyWidth) next -= copyWidth;
            while (next < start) next += copyWidth;
            setScroll(next);
        };

        const setScroll = (value) => {
            root.scrollLeft = value;
            lastWritten = root.scrollLeft;
        };

        const applyDrift = () => {
            track.style.transform = `translate3d(${drift}px, 0, 0)`;
        };

        // Hand the accumulated drift over to the native scroll offset before
        // the visitor takes control, so their swipe starts from what they see.
        // Only whole pixels move into scrollLeft; the sub-pixel rest stays in
        // the transform, so nothing visibly jumps.
        const bakeDrift = () => {
            const whole = Math.round(-drift);
            if (!whole) return;
            setScroll(root.scrollLeft + whole);
            drift += whole;
            applyDrift();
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
                const speed = AUTO_SPEED * ramp;
                drift -= (speed * elapsedMs) / 1000;
                // Copies are identical, so jumping back one copy is invisible.
                if (drift <= -copyWidth) drift += copyWidth;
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
            bakeDrift();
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
            // Ignore the scroll events our own drift produces.
            if (Math.abs(root.scrollLeft - lastWritten) < 1.5) return;
            isUserScrolling = true;
            lastWritten = root.scrollLeft;
            if (!isTouching) scheduleResume();
        };

        const onPointerDown = (event) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            dragPointerId = event.pointerId;
            dragLastX = event.clientX;
            window.clearTimeout(resumeTimer);
            dragStartX = event.clientX;
            bakeDrift();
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
    }, []);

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
