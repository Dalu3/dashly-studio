import { useEffect, useRef } from "react";

// The body is a scroll container here, so `position: sticky` cannot pin a
// screen. This marks a tall track as before / pinned / after, so CSS can fix its
// first child in place, and publishes how far the track has been scrolled (0 to
// 1) on the parent as `property`. The value eases, so the motion glides.
export function useScrollTrack(property, enabled, onProgress) {
    const trackRef = useRef(null);

    useEffect(() => {
        if (!enabled) return;

        const track = trackRef.current;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame = 0;
        let current = 0;

        const measure = () => {
            const { top, height } = track.getBoundingClientRect();
            return { top, distance: height - track.firstElementChild.offsetHeight };
        };

        const update = () => {
            const { top, distance } = measure();
            const target =
                reducedMotion.matches || distance <= 0
                    ? 0
                    : Math.min(1, Math.max(0, -top / distance));
            current += (target - current) * 0.14;
            const settled = Math.abs(target - current) < 0.001;
            if (settled) current = target;
            track.parentElement.style.setProperty(property, current.toFixed(4));
            onProgress?.(current);
            frame = settled ? 0 : requestAnimationFrame(update);
        };

        const schedule = () => {
            const { top, distance } = measure();
            // Set at once, not on the next frame, so the screen never jumps.
            track.dataset.pin = top > 0 ? "before" : -top >= distance ? "after" : "pinned";
            if (!frame) frame = requestAnimationFrame(update);
        };

        schedule();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            delete track.dataset.pin;
            track.parentElement.style.removeProperty(property);
        };
    }, [property, enabled, onProgress]);

    return trackRef;
}
