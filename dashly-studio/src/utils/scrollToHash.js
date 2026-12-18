import { markHeroScrollActivity } from "../components/hero/heroResumeScheduler";

export const VIEWPORT_CHECK_EVENT = "dashly:viewport-check";

const DEFAULT_SCROLL_DURATION = 420;
const TOUCH_SCROLL_MEDIA_QUERY = "(max-width: 63.999rem)";
const PHONE_SCROLL_MEDIA_QUERY = "(max-width: 47.999rem)";
const CONTENT_SCROLL_CLEARANCE = 50;
const PHONE_CONTENT_SCROLL_CLEARANCE = 24;
const HASH_TARGET_ALIASES = {
    services: "packages",
};

let activeScrollFrame = 0;
let activeScrollToken = 0;
let removeActiveScrollInterrupts = null;

function getScrollDuration() {
    if (typeof window === "undefined") {
        return DEFAULT_SCROLL_DURATION;
    }

    const durationToken = window.matchMedia(TOUCH_SCROLL_MEDIA_QUERY).matches
        ? "--duration-slower"
        : "--duration-slow";
    const duration = Number.parseFloat(
        window
            .getComputedStyle(document.documentElement)
            .getPropertyValue(durationToken),
    );

    return Number.isFinite(duration) && duration > 0
        ? duration
        : DEFAULT_SCROLL_DURATION;
}

function getContentScrollClearance() {
    if (
        typeof window === "undefined" ||
        typeof window.matchMedia !== "function"
    ) {
        return CONTENT_SCROLL_CLEARANCE;
    }

    return window.matchMedia(PHONE_SCROLL_MEDIA_QUERY).matches
        ? PHONE_CONTENT_SCROLL_CLEARANCE
        : CONTENT_SCROLL_CLEARANCE;
}

function normalizePathname(pathname = "/") {
    if (!pathname) {
        return "/";
    }

    let normalized = pathname.replace(/index\.html$/, "");

    if (!normalized.startsWith("/")) {
        normalized = `/${normalized}`;
    }

    if (normalized !== "/" && normalized.endsWith("/")) {
        normalized = normalized.slice(0, -1);
    }

    return normalized || "/";
}

export function getSectionContentScrollTop(
    element,
    elementTop = window.scrollY + element.getBoundingClientRect().top,
) {
    const header = document.querySelector(".glass-navbar");
    const sectionPaddingTop = Number.parseFloat(
        window.getComputedStyle(element).paddingTop,
    );
    // Between 30rem and 48rem the header is not pinned and scrolls away, so its
    // bottom goes negative and would push the target past the section.
    const headerBottom = Math.max(
        0,
        header?.getBoundingClientRect().bottom ?? 0,
    );
    const contentStart =
        elementTop + (Number.isFinite(sectionPaddingTop) ? sectionPaddingTop : 0);
    const contentScrollClearance = getContentScrollClearance();

    // Every standard section lands with a small clearance below the fixed
    // header. The content position follows the section's real padding, so
    // responsive section tokens remain the source of truth.
    return contentStart - headerBottom - contentScrollClearance;
}

function getElevatedSectionScrollTop(element, elementTop) {
    // FAQ and Contact need one additional shared clearance step above their
    // content while retaining the same anchor rule as the rest of navigation.
    return (
        getSectionContentScrollTop(element, elementTop) -
        getContentScrollClearance()
    );
}

function getWorkScrollTop(element, elementTop) {
    const hero = document.querySelector('[aria-label="Introduction"]');
    const header = document.querySelector(".glass-navbar");
    const sectionPaddingTop = Number.parseFloat(
        window.getComputedStyle(element).paddingTop,
    );
    const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
    const heroBottom = hero
        ? window.scrollY + hero.getBoundingClientRect().bottom
        : elementTop;
    const heroMeta = hero?.querySelector('[aria-label="Studio information"]');
    const heroMetaBottom = heroMeta
        ? window.scrollY + heroMeta.getBoundingClientRect().bottom
        : heroBottom;
    const tickerText = element.querySelector('[class*="tickerText"]');
    const tickerTextPaddingTop = tickerText
        ? Number.parseFloat(window.getComputedStyle(tickerText).paddingTop)
        : 0;
    const tickerTextTop = tickerText
        ? window.scrollY + tickerText.getBoundingClientRect().top
        : elementTop +
          (Number.isFinite(sectionPaddingTop) ? sectionPaddingTop : 0);
    const visualTickerTop =
        tickerTextTop +
        (Number.isFinite(tickerTextPaddingTop) ? tickerTextPaddingTop : 0);

    // Work follows the full-screen Hero directly. At widths where its actual
    // top padding is shorter than the floating header, stopping just after
    // Hero would place the marquee beneath the header. Keep the marquee's
    // first rendered line flush with the header instead, using the section's
    // computed padding rather than a breakpoint-specific offset. At laptop
    // and desktop widths the padding is already at least as tall as the
    // header, so Hero is fully outside the viewport.
    const shouldClearHeroShell =
        !Number.isFinite(sectionPaddingTop) || sectionPaddingTop >= headerBottom;
    const heroBoundary = shouldClearHeroShell ? heroBottom : heroMetaBottom;
    // Leave the same small clearance under the header that every other
    // section gets, so the marquee does not sit flush against the header.
    const lastSafeTickerScrollTop =
        visualTickerTop - headerBottom - getContentScrollClearance();

    return Math.ceil(Math.min(heroBoundary, lastSafeTickerScrollTop));
}

function dispatchViewportCheck() {
    if (typeof window === "undefined") {
        return;
    }

    window.dispatchEvent(new Event(VIEWPORT_CHECK_EVENT));
}

function shouldUseNativeSmoothScroll() {
    if (
        typeof window === "undefined" ||
        typeof window.matchMedia !== "function" ||
        typeof window.CSS?.supports !== "function"
    ) {
        return false;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return false;
    }

    // Safari on touch devices supports native smooth scrolling, but the
    // previous desktop-only gate forced it through a less reliable JS frame
    // loop. Prefer the browser compositor wherever the platform advertises
    // scroll-behavior support; keep the JS loop as the legacy fallback.
    return window.CSS.supports("scroll-behavior", "smooth");
}

function detachActiveScrollInterrupts() {
    if (!removeActiveScrollInterrupts) {
        return;
    }

    removeActiveScrollInterrupts();
    removeActiveScrollInterrupts = null;
}

function attachActiveScrollInterrupts() {
    if (typeof window === "undefined" || removeActiveScrollInterrupts) {
        return;
    }

    const handleInterrupt = () => {
        cancelActiveScroll();
    };

    window.addEventListener("touchstart", handleInterrupt, { passive: true });
    window.addEventListener("touchmove", handleInterrupt, { passive: true });
    window.addEventListener("pointerdown", handleInterrupt, { passive: true });
    window.addEventListener("wheel", handleInterrupt, { passive: true });

    removeActiveScrollInterrupts = () => {
        window.removeEventListener("touchstart", handleInterrupt);
        window.removeEventListener("touchmove", handleInterrupt);
        window.removeEventListener("pointerdown", handleInterrupt);
        window.removeEventListener("wheel", handleInterrupt);
    };
}

function cancelActiveScroll() {
    activeScrollToken += 1;

    if (!activeScrollFrame) {
        detachActiveScrollInterrupts();
        return;
    }

    window.cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = 0;
    detachActiveScrollInterrupts();
}

function easeOutCubic(progress) {
    return 1 - Math.pow(1 - progress, 3);
}

// Sine has a much lower peak speed than a cubic over the same time.
function easeInOutSine(progress) {
    return (1 - Math.cos(Math.PI * progress)) / 2;
}

/** A long trip takes longer, within limits, so it never turns into a blur. */
function getGlideDuration(distance) {
    return Math.min(1300, 600 + Math.abs(distance) * 0.1);
}

function smoothScrollWindowTo(
    top,
    duration = getScrollDuration(),
    easing = easeOutCubic,
) {
    cancelActiveScroll();
    attachActiveScrollInterrupts();
    markHeroScrollActivity();

    const startY =
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
    const maxScrollTop = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
    );
    const nextScrollTop = Math.min(Math.max(0, top), maxScrollTop);

    if (
        Math.abs(nextScrollTop - startY) < 1 ||
        typeof window.requestAnimationFrame !== "function"
    ) {
        window.scrollTo(0, nextScrollTop);
        dispatchViewportCheck();
        return;
    }

    const token = activeScrollToken;
    const startTime = window.performance?.now?.() ?? Date.now();

    const step = (timestamp) => {
        if (token !== activeScrollToken) {
            return;
        }

        const elapsed = timestamp - startTime;
        // The first frame's timestamp can be slightly before startTime.
        const progress = Math.min(1, Math.max(0, elapsed / duration));
        const easedProgress = easing(progress);
        const currentY = Math.round(
            startY + (nextScrollTop - startY) * easedProgress,
        );

        window.scrollTo(0, currentY);
        markHeroScrollActivity();
        dispatchViewportCheck();

        if (progress < 1) {
            activeScrollFrame = window.requestAnimationFrame(step);
            return;
        }

        activeScrollFrame = 0;
        detachActiveScrollInterrupts();
        dispatchViewportCheck();
    };

    activeScrollFrame = window.requestAnimationFrame(step);
}

function nativeSmoothScrollWindowTo(top) {
    cancelActiveScroll();
    // Logo navigation uses native smooth scrolling. Mark its first frame here
    // as well as in Hero's scroll listener, so content resume cannot win a
    // callback-order race before the first browser scroll event is delivered.
    markHeroScrollActivity();

    const maxScrollTop = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
    );
    const nextScrollTop = Math.min(Math.max(0, top), maxScrollTop);

    window.scrollTo({
        top: nextScrollTop,
        left: 0,
        behavior: "smooth",
    });
    dispatchViewportCheck();
}

export function scrollToTop() {
    // The browser owns the return-to-top interpolation. Unlike a manual
    // frame-by-frame scroll, this does not compete with the Hero's own
    // scroll-driven rendering while it is coming back into view.
    nativeSmoothScrollWindowTo(0);
}

export function scrollToElement(element, options = {}) {
    if (!element) {
        return false;
    }

    const elementTop = window.pageYOffset + element.getBoundingClientRect().top;
    const nextScrollTop =
        element.id === "work"
            ? getWorkScrollTop(element, elementTop)
            : element.id === "contact" || element.id === "faq"
              ? getElevatedSectionScrollTop(element, elementTop)
            : getSectionContentScrollTop(element, elementTop);
    const behavior = options.behavior ?? "smooth";

    if (
        behavior === "smooth" &&
        options.glide &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        smoothScrollWindowTo(
            nextScrollTop,
            getGlideDuration(nextScrollTop - window.scrollY),
            easeInOutSine,
        );
        return true;
    }

    if (behavior === "smooth") {
        if (shouldUseNativeSmoothScroll()) {
            nativeSmoothScrollWindowTo(nextScrollTop);
            return true;
        }

        smoothScrollWindowTo(nextScrollTop, options.duration);
        return true;
    }

    cancelActiveScroll();
    window.scrollTo(0, nextScrollTop);
    dispatchViewportCheck();

    return true;
}

export function scrollToHash(hash, options) {
    if (!hash) {
        return false;
    }

    const requestedId = decodeURIComponent(hash.replace(/^#/, ""));
    const id = HASH_TARGET_ALIASES[requestedId] ?? requestedId;
    const element = document.getElementById(id);

    if (!element) return false;

    return scrollToElement(element, options);
}

export function navigateToHash(event, hash, pathname = "/", scrollOptions) {
    if (event) {
        event.preventDefault();
    }

    if (!hash) {
        return;
    }

    const normalizedTargetPath = normalizePathname(pathname);
    const normalizedCurrentPath = normalizePathname(window.location.pathname);
    const targetUrl = `${normalizedTargetPath}${hash}`;

    if (normalizedCurrentPath !== normalizedTargetPath) {
        window.history.pushState({}, "", targetUrl);
        window.dispatchEvent(new PopStateEvent("popstate"));

        let attempts = 0;
        const scrollWhenTargetIsReady = () => {
            if (scrollToHash(hash, scrollOptions) || attempts >= 120) return;
            attempts += 1;
            requestAnimationFrame(scrollWhenTargetIsReady);
        };
        requestAnimationFrame(scrollWhenTargetIsReady);

        return;
    }

    if (window.location.hash !== hash) {
        window.history.pushState({}, "", targetUrl);
    }

    if (scrollToHash(hash, scrollOptions)) {
        return;
    }

    let attempts = 0;
    const scrollWhenTargetIsReady = () => {
        if (scrollToHash(hash, scrollOptions) || attempts >= 120) {
            return;
        }

        attempts += 1;
        requestAnimationFrame(scrollWhenTargetIsReady);
    };

    requestAnimationFrame(scrollWhenTargetIsReady);
}
