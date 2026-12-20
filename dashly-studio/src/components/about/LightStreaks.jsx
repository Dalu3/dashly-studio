import { useEffect, useRef } from "react";

// Each streak is painted once onto a small sprite; a frame only moves and
// stretches the sprites, so it costs one image draw per streak.
const SPRITE_WIDTH = 256;
const SPRITE_HEIGHT = 16;
// The sprite is much taller than the streak, so its edges melt away.
const SPREAD = 3.2;
const FRAME_GAP = 1000 / 30;
// How fast the streaks swing, in turns per second for a speed of 1.
const SWING = 0.6;

// Palette tones, by token. A streak runs through several of them.
const TONES = {
    white: "--color-surface-raised",
    pale: "--color-surface-accent-subtle",
    brand: "--color-action-accent-bg",
};

// [centre y, thickness, length, tones left to right, strength, centre x,
//  swing, speed, phase, bright core strength]. Sizes are fractions of the
// screen. Streaks at nearly the same height swing in opposite phase, so they
// slide apart and back together.
const STREAKS = [
    [0.12, 0.08, 1.0, ["brand", "white", "brand"], 0.45, 0.3, 0.08, 0.09, 0.3],
    [0.15, 0.025, 0.6, ["white", "brand"], 0.7, 0.65, 0.14, 0.12, 0.3 + Math.PI, 0.7],
    [0.22, 0.1, 1.1, ["brand", "pale", "white", "pale"], 0.55, 0.55, 0.1, 0.08, 1.1],
    [0.24, 0.03, 0.55, ["white", "brand"], 0.7, 0.3, 0.15, 0.13, 1.1 + Math.PI, 0.9],
    [0.27, 0.015, 0.4, ["brand", "white"], 0.7, 0.72, 0.18, 0.16, 2.2, 0.8],
    [0.33, 0.05, 0.8, ["brand", "white", "brand"], 0.55, 0.2, 0.12, 0.1, 2.8],
    [0.36, 0.02, 0.45, ["white", "brand"], 0.7, 0.8, 0.16, 0.14, 2.8 + Math.PI, 0.8],
    [0.45, 0.09, 1.0, ["white", "pale", "brand"], 0.45, 0.65, 0.09, 0.07, 0.6],
    [0.48, 0.02, 0.5, ["brand", "white"], 0.6, 0.4, 0.16, 0.12, 0.6 + Math.PI, 0.8],
    [0.57, 0.06, 0.85, ["brand", "white", "brand"], 0.55, 0.35, 0.11, 0.09, 1.7],
    [0.6, 0.025, 0.5, ["white", "brand"], 0.7, 0.68, 0.15, 0.12, 1.7 + Math.PI, 0.9],
    [0.66, 0.015, 0.35, ["brand", "white"], 0.7, 0.25, 0.18, 0.17, 3.3, 0.8],
    [0.72, 0.11, 1.1, ["brand", "white", "pale", "brand"], 0.55, 0.55, 0.09, 0.08, 4.1],
    [0.75, 0.03, 0.6, ["white", "pale", "brand"], 0.7, 0.3, 0.14, 0.11, 4.1 + Math.PI, 0.9],
    [0.84, 0.05, 0.8, ["brand", "pale", "white"], 0.5, 0.7, 0.12, 0.1, 5],
    [0.87, 0.02, 0.45, ["white", "brand"], 0.65, 0.35, 0.16, 0.14, 5 + Math.PI, 0.8],
    [0.95, 0.1, 1.2, ["white", "pale", "brand"], 0.45, 0.5, 0.08, 0.08, 2.4],
];

function withAlpha(color, alpha) {
    const [r, g, b] = color.match(/\d+(\.\d+)?/g).map(Number);
    return `rgb(${r} ${g} ${b} / ${alpha})`;
}

// A long bar that runs through its colours and fades out on all four sides.
function createSprite(colors) {
    const sprite = document.createElement("canvas");
    sprite.width = SPRITE_WIDTH;
    sprite.height = SPRITE_HEIGHT;
    const context = sprite.getContext("2d");

    const along = context.createLinearGradient(0, 0, SPRITE_WIDTH, 0);
    along.addColorStop(0, withAlpha(colors[0], 0));
    colors.forEach((color, index) => {
        along.addColorStop(0.24 + (0.52 * index) / Math.max(colors.length - 1, 1), color);
    });
    along.addColorStop(1, withAlpha(colors[colors.length - 1], 0));
    context.fillStyle = along;
    context.fillRect(0, 0, SPRITE_WIDTH, SPRITE_HEIGHT);

    context.globalCompositeOperation = "destination-in";
    const across = context.createLinearGradient(0, 0, 0, SPRITE_HEIGHT);
    [
        // A bell curve, so no edge of the streak reads as drawn.
        [0, 0],
        [0.15, 0.04],
        [0.28, 0.2],
        [0.4, 0.6],
        [0.5, 0.85],
        [0.6, 0.6],
        [0.72, 0.2],
        [0.85, 0.04],
        [1, 0],
    ].forEach(([stop, alpha]) => across.addColorStop(stop, `rgb(0 0 0 / ${alpha})`));
    context.fillStyle = across;
    context.fillRect(0, 0, SPRITE_WIDTH, SPRITE_HEIGHT);
    return sprite;
}

export default function LightStreaks({ className }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const tones = {};
        Object.entries(TONES).forEach(([name, token]) => {
            canvas.style.color = `var(${token})`;
            tones[name] = getComputedStyle(canvas).color;
        });
        const paint = (names) => createSprite(names.map((name) => tones[name]));

        const streaks = STREAKS.map(
            ([y, thickness, length, colors, strength, x, swing, speed, phase, core = 0]) => ({
                y,
                thickness,
                length,
                strength,
                x,
                swing,
                speed,
                phase,
                core,
                sprite: paint(colors),
                coreSprite: core ? paint(["brand", colors[1]]) : null,
            }),
        );
        const place = (sprite, centreX, centreY, width, height, alpha) => {
            context.globalAlpha = alpha;
            const left = centreX - width / 2;
            const top = centreY - (height * SPREAD) / 2;
            context.drawImage(sprite, left, top, width, height * SPREAD);
        };

        let lengthScale = 1;
        let thicknessScale = 1;
        const draw = (time) => {
            const { width, height } = canvas;
            const seconds = still ? 0 : time / 1000;
            context.clearRect(0, 0, width, height);

            streaks.forEach((streak) => {
                const turn = seconds * streak.speed * Math.PI * 2 * SWING + streak.phase;
                const x = (streak.x + streak.swing * Math.sin(turn)) * width;
                const y = streak.y * height;
                // The length breathes too, so meeting streaks run into each other.
                const length =
                    streak.length * width * lengthScale * (1 + 0.12 * Math.sin(seconds * streak.speed * 1.3 + streak.phase));
                const thickness = streak.thickness * height * thicknessScale;

                place(streak.sprite, x, y, length, thickness, streak.strength);
                if (streak.coreSprite) {
                    place(
                        streak.coreSprite,
                        x + length * 0.05,
                        y,
                        length * 0.6,
                        Math.max(thickness * 0.3, 2),
                        streak.core * 0.55,
                    );
                }
            });

            context.globalAlpha = 1;
        };

        // Half resolution is enough for something this soft.
        const resize = () => {
            const styles = getComputedStyle(canvas);
            lengthScale = Number(styles.getPropertyValue("--about-streak-length")) || 1;
            thicknessScale = Number(styles.getPropertyValue("--about-streak-thickness")) || 1;
            canvas.width = Math.ceil(canvas.clientWidth / 2);
            canvas.height = Math.ceil(canvas.clientHeight / 2);
            draw(performance.now());
        };

        let frame = 0;
        let drawnAt = 0;
        const tick = (time) => {
            if (time - drawnAt >= FRAME_GAP - 1) {
                drawnAt = time;
                draw(time);
            }
            frame = requestAnimationFrame(tick);
        };

        const resizer = new ResizeObserver(resize);
        resizer.observe(canvas);

        const watcher = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting && !still) frame = requestAnimationFrame(tick);
        });
        watcher.observe(canvas);

        return () => {
            cancelAnimationFrame(frame);
            resizer.disconnect();
            watcher.disconnect();
        };
    }, []);

    return <canvas className={className} ref={canvasRef} aria-hidden="true" />;
}
