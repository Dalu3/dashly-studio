import { screenUrl } from "./screenUrl";
import { useEffect, useRef, useState } from "react";
import s from "./SoWhite.module.css";

const phone = {
    device: "phone",
    motion: "hero",
    finish: "natural",
    scroll: 1,
    speed: 1,
    tilt: 0.1,
    zoom: 1.24,
    shadow: 0.32,
    glare: 0.12,
    light: { exposure: 1, rim: 0.6 },
    hover: "tilt",
    hoverAmount: 0.5,
    duration: 10,
};

const laptop = {
    ...phone,
    device: "laptop",
    motion: "open",
    finish: "silver",
    tilt: 0.16,
    zoom: 0.88,
    shadow: 0.5,
    hoverAmount: 0.25,
};

const journeys = {
    hero: ["shop", "cards", "journal"],
    sets: ["saved", "checkout", "brand"],
    phone: ["menu", "routine", "options"],
    menu: ["routine", "quiz2", "options"],
    routine: ["quiz2", "filters", "options"],
    quiz2: ["filters", "options", "phone"],
    filters: ["options", "menu", "routine"],
    options: ["filters", "phone", "menu"],
};

async function makeTexture(name, paper, desktop) {
    const images = await Promise.all(
        [name, ...journeys[name]].map(async (key) => {
            const image = new Image();
            image.src = screenUrl(key);
            await image.decode();
            return image;
        }),
    );
    // Match the panel proportions and scroll stops in the supplied engine.
    const texture = document.createElement("canvas");
    texture.width = desktop ? 1200 : images[0].naturalWidth;
    const height = Math.round(texture.width * (desktop ? 18.6 / 29 : 14.08 / 6.53));
    texture.height = height * images.length;
    const ctx = texture.getContext("2d");
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, texture.width, texture.height);
    images.forEach((img, i) => {
        const h = desktop
            ? Math.min(height * 0.98, (texture.width * img.naturalHeight) / img.naturalWidth)
            : Math.min(height * 0.92, img.naturalHeight);
        const w = (h * img.naturalWidth) / img.naturalHeight;
        ctx.drawImage(
            img,
            (texture.width - w) / 2,
            Math.round((texture.height - height) * [0, 0.33, 0.66, 1][i]) + (height - h) / (desktop ? 2 : 1),
            w,
            h,
        );
    });
    return texture;
}

export default function Device({ name, device }) {
    const desktop = device === "laptop";
    const settings = desktop ? laptop : phone;
    const ref = useRef(null);
    const [paused, setPaused] = useState(false);
    useEffect(() => {
        const host = ref.current;
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        let visible = false,
            studio,
            frame,
            generation = 0,
            failed = false;
        function stop() {
            generation++;
            cancelAnimationFrame(frame);
            host.removeAttribute("data-ready");
            studio?.renderer.domElement.remove();
            studio?.dispose();
            studio = null;
        }
        function fallback() {
            failed = true;
            stop();
        }
        async function update() {
            stop();
            if (!visible || motion.matches || paused || failed || document.hidden) return;
            const current = generation;
            const bg = getComputedStyle(host).getPropertyValue("--case-paper").trim();
            try {
                const [{ createDevices }, texture] = await Promise.all([
                    import("./devices"),
                    makeTexture(name, bg, desktop),
                ]);
                if (current !== generation) return;
                studio = createDevices();
                const canvas = studio.renderer.domElement;
                host.append(canvas);
                studio.apply(
                    { ...settings, bg: { type: "transparent", c1: bg } },
                    desktop ? { desktop: texture } : { mobile: texture },
                );
                const start = performance.now();
                let last = -Infinity;
                function draw(now) {
                    if (current !== generation) return;
                    frame = requestAnimationFrame(draw);
                    if (now - last < 1000 / 30 - 1 || document.querySelector("dialog[open]")) return;
                    last = now;
                    const scale = Math.min(window.devicePixelRatio, 2, 1440 / host.clientWidth);
                    try {
                        if (studio.renderer.getContext().isContextLost()) return fallback();
                        studio.renderTo(
                            canvas,
                            Math.round(host.clientWidth * scale),
                            Math.round(host.clientHeight * scale),
                            ((now - start) / 1000) % settings.duration,
                            true,
                        );
                        if (!host.hasAttribute("data-ready")) host.setAttribute("data-ready", "");
                    } catch {
                        fallback();
                    }
                }
                frame = requestAnimationFrame(draw);
            } catch {
                if (current === generation) fallback();
            }
        }
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        });
        observer.observe(host);
        function move(e) {
            if (!studio || e.pointerType === "touch") return;
            const bounds = host.getBoundingClientRect();
            studio.pointer(
                (2 * (e.clientX - bounds.left)) / bounds.width - 1,
                1 - (2 * (e.clientY - bounds.top)) / bounds.height,
                true,
            );
        }
        const leave = () => studio?.pointer(0, 0, false);
        const button = host.previousElementSibling;
        button.addEventListener("pointermove", move);
        button.addEventListener("pointerleave", leave);
        motion.addEventListener("change", update);
        document.addEventListener("visibilitychange", update);
        return () => {
            observer.disconnect();
            motion.removeEventListener("change", update);
            document.removeEventListener("visibilitychange", update);
            button.removeEventListener("pointermove", move);
            button.removeEventListener("pointerleave", leave);
            stop();
        };
    }, [name, paused, desktop, settings]);
    return (
        <>
            <span className={s.canvas} aria-hidden="true" ref={ref} />
            <button
                type="button"
                className={s.pause}
                aria-label={`${paused ? "Play" : "Pause"} ${device} animation`}
                aria-pressed={paused}
                onClick={() => setPaused(!paused)}
            />
        </>
    );
}
