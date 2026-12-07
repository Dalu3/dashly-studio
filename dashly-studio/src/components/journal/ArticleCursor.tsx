import { useEffect, useRef } from "react";

import { ArrowControl } from "../ui/ArrowControl.jsx";

import styles from "./ArticleCursor.module.css";

/**
 * One round arrow that replaces the mouse pointer over any element marked
 * with `data-cursor-area` (the article rows). It is a single shared element,
 * so it stays put across the gaps between cards instead of vanishing and
 * reappearing per card. Touch and pen are left alone.
 */
export function ArticleCursor() {
    const moverRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mover = moverRef.current;
        if (
            !mover ||
            !window.matchMedia("(min-width: 48rem) and (hover: hover) and (pointer: fine)").matches
        ) {
            return undefined;
        }

        let x = 0;
        let y = 0;
        let frame = 0;
        let seen = false;

        const paint = () => {
            frame = 0;
            mover.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        };

        const refresh = (target: Element | null) => {
            const inside =
                Boolean(target?.closest("[data-cursor-area]")) &&
                !target?.closest('[data-dragging="true"]');
            mover.dataset.visible = inside ? "true" : "false";
        };

        const onMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            x = event.clientX;
            y = event.clientY;
            seen = true;
            if (!frame) frame = window.requestAnimationFrame(paint);
            refresh(event.target as Element | null);
        };

        // Content scrolling under a still pointer changes what it is over.
        const onScroll = () => {
            if (seen) refresh(document.elementFromPoint(x, y));
        };

        const onLeave = () => {
            mover.dataset.visible = "false";
        };

        document.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerdown", onMove, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);

        return () => {
            document.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerdown", onMove);
            window.removeEventListener("scroll", onScroll);
            document.documentElement.removeEventListener(
                "pointerleave",
                onLeave,
            );
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div
            ref={moverRef}
            className={styles.mover}
            data-visible="false"
            aria-hidden="true"
        >
            <ArrowControl className={styles.arrow} variant="accent" />
        </div>
    );
}
