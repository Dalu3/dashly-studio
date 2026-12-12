/**
 * Minimal physics for draggable "chips". Every chip is a capsule (a segment
 * with a radius), which matches the pill shape exactly; a round badge is a
 * capsule with a zero-length segment. No dependency needed for that.
 */

const GRAVITY = 2000;
const SUBSTEPS = 4;
const ITERATIONS = 8;
const MAX_SPEED = 2400;
const MAX_SPIN = 14;
const FRICTION = 0.45;
const RESTITUTION = 0.22;
const SLOP = 0.5;
const CORRECTION = 0.35;
const REST_MS = 900;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function endpoints(body) {
    const dx = Math.cos(body.a) * body.hl;
    const dy = Math.sin(body.a) * body.hl;
    if (!body.hl) return [[body.x, body.y]];
    return [[body.x - dx, body.y - dy], [body.x + dx, body.y + dy]];
}

function closestOnSegment(px, py, [start, end = start]) {
    const sx = end[0] - start[0];
    const sy = end[1] - start[1];
    const length = sx * sx + sy * sy;
    const t = length ? clamp(((px - start[0]) * sx + (py - start[1]) * sy) / length, 0, 1) : 0;
    return [start[0] + sx * t, start[1] + sy * t];
}

function segmentsCross(first, second) {
    if (first.length < 2 || second.length < 2) return false;
    const side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
    return side(first[0], first[1], second[0]) * side(first[0], first[1], second[1]) < 0
        && side(second[0], second[1], first[0]) * side(second[0], second[1], first[1]) < 0;
}

/** Contacts between two capsules. The normal always points from A to B. */
function collide(A, B, contacts) {
    const reach = A.hl + A.r + B.hl + B.r;
    if ((B.x - A.x) ** 2 + (B.y - A.y) ** 2 > reach * reach) return;

    const first = endpoints(A);
    const second = endpoints(B);
    const radius = A.r + B.r;

    if (segmentsCross(first, second)) {
        const distance = Math.hypot(B.x - A.x, B.y - A.y);
        const nx = distance ? (B.x - A.x) / distance : 0;
        const ny = distance ? (B.y - A.y) / distance : 1;
        contacts.push({ A, B, nx, ny, px: (A.x + B.x) / 2, py: (A.y + B.y) / 2, depth: radius / 2 });
        return;
    }

    const add = (ax, ay, bx, by) => {
        const distance = Math.hypot(bx - ax, by - ay);
        if (distance >= radius || !distance) return;
        const nx = (bx - ax) / distance;
        const ny = (by - ay) / distance;
        const along = A.r - (radius - distance) / 2;
        contacts.push({ A, B, nx, ny, px: ax + nx * along, py: ay + ny * along, depth: radius - distance });
    };

    first.forEach(([x, y]) => add(x, y, ...closestOnSegment(x, y, second)));
    second.forEach(([x, y]) => add(...closestOnSegment(x, y, first), x, y));
}

function collideWalls(body, width, height, contacts) {
    endpoints(body).forEach(([x, y]) => {
        const { r } = body;
        const add = (nx, ny, depth) => contacts.push({ A: body, B: null, nx, ny, px: x + nx * r, py: y + ny * r, depth });
        // A chip resting exactly on the floor still counts as touching it.
        if (y + r > height - SLOP) add(0, 1, y + r - height);
        if (x - r < 0) add(-1, 0, r - x);
        if (x + r > width) add(1, 0, x + r - width);
    });
}

function relativeVelocity({ A, B, rax, ray, rbx, rby }) {
    const bx = B ? B.vx - B.w * rby : 0;
    const by = B ? B.vy + B.w * rbx : 0;
    return [bx - (A.vx - A.w * ray), by - (A.vy + A.w * rax)];
}

function effectiveMass({ A, B, rax, ray, rbx, rby }, x, y) {
    let k = A.invM + A.invI * (rax * y - ray * x) ** 2;
    if (B) k += B.invM + B.invI * (rbx * y - rby * x) ** 2;
    return 1 / k;
}

function applyImpulse({ A, B, rax, ray, rbx, rby }, ix, iy) {
    A.vx -= ix * A.invM;
    A.vy -= iy * A.invM;
    A.w -= A.invI * (rax * iy - ray * ix);
    if (!B) return;
    B.vx += ix * B.invM;
    B.vy += iy * B.invM;
    B.w += B.invI * (rbx * iy - rby * ix);
}

function solve(contacts) {
    contacts.forEach((c) => {
        c.rax = c.px - c.A.x;
        c.ray = c.py - c.A.y;
        c.rbx = c.B ? c.px - c.B.x : 0;
        c.rby = c.B ? c.py - c.B.y : 0;
        c.normalMass = effectiveMass(c, c.nx, c.ny);
        c.tangentMass = effectiveMass(c, -c.ny, c.nx);
        const [vx, vy] = relativeVelocity(c);
        const approach = vx * c.nx + vy * c.ny;
        c.bounce = approach < -90 ? -approach * RESTITUTION : 0;
        c.jn = 0;
        c.jt = 0;
    });

    for (let i = 0; i < ITERATIONS; i += 1) {
        contacts.forEach((c) => {
            let [vx, vy] = relativeVelocity(c);
            const jn = Math.max(0, c.jn + (c.bounce - (vx * c.nx + vy * c.ny)) * c.normalMass);
            applyImpulse(c, c.nx * (jn - c.jn), c.ny * (jn - c.jn));
            c.jn = jn;

            [vx, vy] = relativeVelocity(c);
            const limit = FRICTION * c.jn;
            const jt = clamp(c.jt - (vx * -c.ny + vy * c.nx) * c.tangentMass, -limit, limit);
            applyImpulse(c, -c.ny * (jt - c.jt), c.nx * (jt - c.jt));
            c.jt = jt;
        });
    }

    contacts.forEach(({ A, B, nx, ny, depth }) => {
        const push = (Math.max(0, depth - SLOP) * CORRECTION) / (A.invM + (B ? B.invM : 0));
        A.x -= nx * push * A.invM;
        A.y -= ny * push * A.invM;
        if (!B) return;
        B.x += nx * push * B.invM;
        B.y += ny * push * B.invM;
    });
}

/** Pulls the grabbed point towards the pointer, so the chip swings as it moves. */
function pull(drag) {
    const { body, localX, localY, x, y } = drag;
    const cos = Math.cos(body.a);
    const sin = Math.sin(body.a);
    const rx = localX * cos - localY * sin;
    const ry = localX * sin + localY * cos;
    const ex = (x - body.x - rx) * 18 - (body.vx - body.w * ry);
    const ey = (y - body.y - ry) * 18 - (body.vy + body.w * rx);
    const k11 = body.invM + body.invI * ry * ry;
    const k12 = -body.invI * rx * ry;
    const k22 = body.invM + body.invI * rx * rx;
    const determinant = k11 * k22 - k12 * k12;
    const ix = (k22 * ex - k12 * ey) / determinant;
    const iy = (k11 * ey - k12 * ex) / determinant;
    body.vx += ix * body.invM;
    body.vy += iy * body.invM;
    body.w = (body.w + body.invI * (rx * iy - ry * ix)) * 0.96;
}

/** `pile` is a snapshot() of an earlier run: the chips start where they lay. */
export function createChipsPhysics(stage, elements, pile) {
    let width = stage.clientWidth;
    let height = stage.clientHeight;
    let frame = 0;
    let last = 0;
    let restedFor = 0;
    let visible = false;
    let drag = null;
    let dropped = false;
    let layer = 1;

    // Sizes change with breakpoints, so they are re-read whenever a chip resizes.
    const measure = (body) => {
        const w = body.element.offsetWidth;
        const h = body.element.offsetHeight;
        const r = Math.min(w, h) / 2;
        const hl = Math.max(0, w / 2 - r);
        const mass = (4 * hl * r + Math.PI * r * r) / 1000;
        Object.assign(body, {
            // Chips hidden at this screen width take no part in the simulation.
            hidden: !w,
            hl,
            r,
            halfW: w / 2,
            halfH: h / 2,
            invM: 1 / mass,
            invI: 12 / (mass * ((2 * (hl + r)) ** 2 + (2 * r) ** 2)),
        });
        return body;
    };

    const bodies = elements.map((element, index) => {
        const body = measure({ element, vx: 0, vy: 0, w: 0 });
        // Golden-ratio spacing spreads the drop across the width without clumps.
        const spread = (index * 0.618 + 0.2) % 1;
        const half = body.hl + body.r;
        return Object.assign(body, {
            x: half + spread * Math.max(0, width - 2 * half),
            y: -half - index * body.r * 2.4,
            a: body.hl ? (((index * 0.381) % 1) - 0.5) * 2 : 0,
        });
    });

    const render = () => {
        bodies.forEach((body) => {
            body.element.style.transform = `translate3d(${body.x - body.halfW}px, ${body.y - body.halfH}px, 0) rotate(${body.a}rad)`;
        });
    };

    if (pile) {
        bodies.forEach((body, index) => {
            const { x, lift, a } = pile[index];
            Object.assign(body, { x: x * width, y: height - lift, a });
        });
    }

    const step = (dt) => {
        const active = bodies.filter((body) => !body.hidden);
        active.forEach((body) => {
            body.vy += GRAVITY * dt;
        });
        if (drag) pull(drag);

        const contacts = [];
        active.forEach((body, index) => {
            collideWalls(body, width, height, contacts);
            for (let other = index + 1; other < active.length; other += 1) collide(body, active[other], contacts);
        });
        solve(contacts);

        active.forEach((body) => {
            const speed = Math.hypot(body.vx, body.vy);
            if (speed > MAX_SPEED) {
                body.vx *= MAX_SPEED / speed;
                body.vy *= MAX_SPEED / speed;
            }
            body.vx *= 0.999;
            body.w = clamp(body.w * 0.996, -MAX_SPIN, MAX_SPIN);
            body.x = clamp(body.x + body.vx * dt, body.r, Math.max(body.r, width - body.r));
            body.y += body.vy * dt;
            body.a += body.w * dt;
            // The floor is absolute: a heavy pile must never push a chip below it.
            const lowest = height - Math.abs(Math.sin(body.a)) * body.hl - body.r;
            if (body.y > lowest) {
                body.y = lowest;
                body.vy = Math.min(0, body.vy);
            }
        });
    };

    const tick = (time) => {
        const elapsed = Math.min(32, time - (last || time - 16));
        last = time;
        for (let i = 0; i < SUBSTEPS; i += 1) step(elapsed / 1000 / SUBSTEPS);
        render();

        const still = !drag && bodies.every((body) => body.hidden || (body.y > 0 && Math.hypot(body.vx, body.vy) < 12 && Math.abs(body.w) < 0.12));
        restedFor = still ? restedFor + elapsed : 0;
        frame = restedFor < REST_MS ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
        restedFor = 0;
        if (frame || !visible) return;
        last = 0;
        frame = requestAnimationFrame(tick);
    };

    const point = (event) => {
        const rect = stage.getBoundingClientRect();
        return [clamp(event.clientX - rect.left, 0, width), clamp(event.clientY - rect.top, 0, height)];
    };

    const onDown = (event) => {
        if (drag || event.button !== 0) return;
        const body = bodies.find((item) => item.element === event.currentTarget);
        const [x, y] = point(event);
        const cos = Math.cos(body.a);
        const sin = Math.sin(body.a);
        const dx = x - body.x;
        const dy = y - body.y;
        drag = { body, id: event.pointerId, x, y, localX: dx * cos + dy * sin, localY: dy * cos - dx * sin };
        event.preventDefault();
        body.element.setPointerCapture(event.pointerId);
        body.element.classList.add("is-dragged");
        layer += 1;
        body.element.style.zIndex = layer;
        wake();
    };

    const onMove = (event) => {
        if (drag?.id !== event.pointerId) return;
        [drag.x, drag.y] = point(event);
    };

    const onUp = (event) => {
        if (drag?.id !== event.pointerId) return;
        drag.body.element.classList.remove("is-dragged");
        drag = null;
        wake();
    };

    const events = { pointerdown: onDown, pointermove: onMove, pointerup: onUp, pointercancel: onUp, lostpointercapture: onUp };
    bodies.forEach(({ element }) => {
        Object.entries(events).forEach(([name, handler]) => element.addEventListener(name, handler));
    });

    const drop = () => {
        dropped = true;
        render();
        stage.classList.add("is-dropped");
    };
    if (pile) drop();

    const resize = new ResizeObserver(() => {
        // A detached stage measures 0 and would wipe the positions.
        if (!stage.isConnected) return;
        width = stage.clientWidth;
        height = stage.clientHeight;
        bodies.forEach(measure);
        wake();
    });
    resize.observe(stage);
    elements.forEach((element) => resize.observe(element, { box: "border-box" }));

    // Drop when the block scrolls into view, and idle while it is off screen.
    const view = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
            drop();
            wake();
            return;
        }
        cancelAnimationFrame(frame);
        frame = 0;
    }, { threshold: 0.35 });
    view.observe(stage);

    return {
        /** Positions relative to the stage, or null if the drop never ran. */
        snapshot: () => dropped
            ? bodies.map((body) => ({ x: body.x / width, lift: height - body.y, a: body.a }))
            : null,
        destroy() {
            cancelAnimationFrame(frame);
            resize.disconnect();
            view.disconnect();
            stage.classList.remove("is-dropped");
            bodies.forEach(({ element }) => {
                Object.entries(events).forEach(([name, handler]) => element.removeEventListener(name, handler));
                element.classList.remove("is-dragged");
                element.removeAttribute("style");
            });
        },
    };
}
