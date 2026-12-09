import {
    ANALYTICS_MEASUREMENT_ID,
    getDefaultConsentPreferences,
    getGoogleConsentModeState,
} from "./cookieConsent";

const GOOGLE_ANALYTICS_SCRIPT_ID = "dashly-google-analytics";
const GOOGLE_ANALYTICS_SCRIPT_SRC = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_MEASUREMENT_ID}`;
const CLARITY_PROJECT_ID = "znc93wiy53";
const CLARITY_SCRIPT_ID = "dashly-microsoft-clarity";
const CLARITY_SCRIPT_SRC = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`;
const ANALYTICS_COOKIE_PREFIXES = ["_ga", "_gid", "_gat", "_clck", "_clsk"];
// Google's click/conversion identifiers and Meta's browser/click IDs,
// cleared when advertising consent is absent or withdrawn, mirroring the
// analytics cleanup.
const ADVERTISING_COOKIE_PREFIXES = ["_gcl", "_gac", "_fbp", "_fbc"];
const META_PIXEL_ID = "1185426607766186";
const META_PIXEL_SCRIPT_ID = "dashly-meta-pixel";
const META_PIXEL_SCRIPT_SRC = "https://connect.facebook.net/en_US/fbevents.js";

let analyticsScriptPromise = null;
let analyticsConfigured = false;
let analyticsConsentGranted = false;
let hasInitializedConsentMode = false;
let lastConsentModeSignature = null;
let advertisingConsentGranted = false;

export const COOKIE_INTEGRATIONS = {
    necessary: [],
    analytics: ["Google Analytics 4", "Microsoft Clarity"],
    advertising: ["Google Ads", "Meta Pixel"],
};

function ensureGtag() {
    if (typeof window === "undefined") {
        return;
    }

    window.dataLayer = window.dataLayer || [];

    if (typeof window.gtag !== "function") {
        window.gtag = function gtag() {
            window.dataLayer.push(arguments);
        };
    }
}

function setGoogleAnalyticsDisabled(isDisabled) {
    if (typeof window === "undefined") {
        return;
    }

    window[`ga-disable-${ANALYTICS_MEASUREMENT_ID}`] = isDisabled;
}

function getConsentModeSignature(hasConsentDecision, googleConsentState) {
    return JSON.stringify({
        hasConsentDecision,
        ...googleConsentState,
    });
}

function initializeGoogleConsentMode() {
    if (typeof window === "undefined") {
        return;
    }

    ensureGtag();

    if (hasInitializedConsentMode) {
        return;
    }

    const defaultConsentState = getGoogleConsentModeState(
        getDefaultConsentPreferences(),
    );

    window.gtag("consent", "default", defaultConsentState);
    setGoogleAnalyticsDisabled(true);
    hasInitializedConsentMode = true;
    lastConsentModeSignature = getConsentModeSignature(
        false,
        defaultConsentState,
    );
}

function loadGoogleAnalyticsScript() {
    if (typeof window === "undefined") {
        return Promise.resolve();
    }

    if (analyticsScriptPromise) {
        return analyticsScriptPromise;
    }

    const existingScript = document.getElementById(GOOGLE_ANALYTICS_SCRIPT_ID);

    if (existingScript) {
        analyticsScriptPromise = Promise.resolve();
        return analyticsScriptPromise;
    }

    analyticsScriptPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.id = GOOGLE_ANALYTICS_SCRIPT_ID;
        script.async = true;
        script.src = GOOGLE_ANALYTICS_SCRIPT_SRC;
        script.onload = () => resolve();
        script.onerror = () => {
            analyticsScriptPromise = null;
            script.remove();
            reject(new Error("Failed to load analytics"));
        };
        document.head.appendChild(script);
    });

    return analyticsScriptPromise;
}

// Mirrors Microsoft's install snippet, but only ever runs after analytics
// consent. Clarity queues calls on window.clarity until its tag arrives.
function loadClarity(preferences) {
    if (typeof window === "undefined") {
        return;
    }

    window.clarity =
        window.clarity ||
        function clarity() {
            (window.clarity.q = window.clarity.q || []).push(arguments);
        };

    // Required for UK/EEA visitors. Sent before the tag arrives so the
    // queued call is the first thing Clarity processes, and re-sent when
    // consent is granted again after a withdrawal in the same session.
    sendClarityConsent(preferences);
    flushClarityTags();

    if (document.getElementById(CLARITY_SCRIPT_ID)) {
        return;
    }

    const script = document.createElement("script");
    script.id = CLARITY_SCRIPT_ID;
    script.async = true;
    script.src = CLARITY_SCRIPT_SRC;
    script.onerror = () => script.remove();
    document.head.appendChild(script);
}

// Custom Clarity tags (clarity("set", key, value)), invisible to visitors.
// Remembered so a tag raised before analytics consent is still sent once
// Clarity is allowed to load; nothing is ever sent without that consent.
const clarityTags = new Map();

function flushClarityTags() {
    if (typeof window.clarity !== "function") {
        return;
    }

    clarityTags.forEach((values, key) => {
        values.forEach((value) => window.clarity("set", key, value));
    });
    clarityTags.clear();
}

export function tagClarity(key, value) {
    if (typeof window === "undefined") {
        return;
    }

    if (analyticsConsentGranted && typeof window.clarity === "function") {
        window.clarity("set", key, value);
        return;
    }

    const values = clarityTags.get(key) ?? new Set();
    values.add(value);
    clarityTags.set(key, values);
}

function sendClarityConsent(preferences) {
    if (typeof window === "undefined" || typeof window.clarity !== "function") {
        return;
    }

    window.clarity("consentv2", {
        ad_Storage: preferences?.advertising ? "granted" : "denied",
        analytics_Storage: preferences?.analytics ? "granted" : "denied",
    });
}

function disableClarity() {
    if (typeof window === "undefined") {
        return;
    }

    // Tell a loaded tag that both storages are denied so it stops recording;
    // cookies are cleared with the analytics prefixes. Does nothing when
    // Clarity was never loaded, so Reject All never creates window.clarity.
    sendClarityConsent({ analytics: false, advertising: false });
}

function removeCookie(name, domain) {
    const domainValue = domain ? `;domain=${domain}` : "";
    const expires = "Thu, 01 Jan 1970 00:00:00 GMT";
    const secureSuffix = window.location.protocol === "https:" ? ";Secure" : "";

    document.cookie = `${name}=;expires=${expires};path=/${domainValue};SameSite=Lax${secureSuffix}`;
    document.cookie = `${name}=;expires=${expires};path=/${domainValue}`;
}

function clearCookiesByPrefixes(prefixes) {
    if (typeof document === "undefined") {
        return;
    }

    const hostnameParts = window.location.hostname.split(".");
    const domains = [undefined];

    for (let index = 0; index < hostnameParts.length - 1; index += 1) {
        domains.push(`.${hostnameParts.slice(index).join(".")}`);
    }

    document.cookie.split(";").forEach((cookieValue) => {
        const [rawName] = cookieValue.split("=");
        const name = rawName?.trim();

        if (!name || !prefixes.some((prefix) => name.startsWith(prefix))) {
            return;
        }

        domains.forEach((domain) => removeCookie(name, domain));
    });
}

function applyGoogleConsentState(hasConsentDecision, preferences) {
    if (typeof window === "undefined") {
        return;
    }

    ensureGtag();
    const googleConsentState = getGoogleConsentModeState(preferences);
    const nextSignature = getConsentModeSignature(
        hasConsentDecision,
        googleConsentState,
    );

    setGoogleAnalyticsDisabled(
        googleConsentState.analytics_storage !== "granted",
    );

    if (nextSignature === lastConsentModeSignature) {
        return googleConsentState;
    }

    window.gtag("consent", "update", googleConsentState);
    lastConsentModeSignature = nextSignature;

    return googleConsentState;
}

function enableAnalytics() {
    ensureGtag();
    setGoogleAnalyticsDisabled(false);

    return loadGoogleAnalyticsScript()
        .then(() => {
            if (!analyticsConsentGranted) {
                setGoogleAnalyticsDisabled(true);
                return;
            }

            if (!analyticsConfigured) {
                window.gtag("js", new Date());
                analyticsConfigured = true;
                window.gtag("config", ANALYTICS_MEASUREMENT_ID, {
                    anonymize_ip: true,
                    // SPA page views are sent by trackAnalyticsPageView so the
                    // initial load and route transitions share one path.
                    send_page_view: false,
                });
                return;
            }
        })
        .catch(() => {
            setGoogleAnalyticsDisabled(true);
        });
}

function disableAnalytics() {
    if (typeof window === "undefined") {
        return;
    }

    analyticsConsentGranted = false;
    try { window.sessionStorage.removeItem("dashly:blog-attribution"); } catch { /* Storage may be blocked. */ }
    setGoogleAnalyticsDisabled(true);
    disableClarity();
    clearCookiesByPrefixes(ANALYTICS_COOKIE_PREFIXES);
}

// Mirrors Meta's install snippet, but only ever runs after advertising
// consent. fbq queues calls until fbevents.js arrives. There is no <noscript>
// image fallback: it would fire before any consent decision. The Conversions
// API is not used; every event is sent from the browser only.
function loadMetaPixel() {
    if (typeof window === "undefined") {
        return;
    }

    if (typeof window.fbq !== "function") {
        const fbq = function fbq() {
            if (fbq.callMethod) {
                fbq.callMethod.apply(fbq, arguments);
            } else {
                fbq.queue.push(arguments);
            }
        };

        if (!window._fbq) {
            window._fbq = fbq;
        }

        fbq.push = fbq;
        fbq.loaded = true;
        fbq.version = "2.0";
        fbq.queue = [];
        // Page views are sent by trackMetaPageView on each route change.
        // Without this, fbevents.js also counts every history.pushState as a
        // PageView and every SPA navigation would be recorded twice.
        fbq.disablePushState = true;
        window.fbq = fbq;

        // Automatic events (button clicks, page metadata) are not part of
        // what visitors consented to; only PageView and Lead are sent.
        fbq("set", "autoConfig", false, META_PIXEL_ID);
        fbq("init", META_PIXEL_ID);
        // fbevents.js still sends its own PageView, as trackCustom, when a
        // page is restored from the back/forward cache; disablePushState does
        // not cover that. trackSingleOnly makes the pixel ignore every
        // broadcast call, that one included, so it receives only the
        // trackSingle events below. Must follow init.
        fbq("set", "trackSingleOnly", true, META_PIXEL_ID);
    }

    // Re-granted after a withdrawal in the same session, the already-loaded
    // pixel resumes sending.
    window.fbq("consent", "grant");

    if (document.getElementById(META_PIXEL_SCRIPT_ID)) {
        return;
    }

    const script = document.createElement("script");
    script.id = META_PIXEL_SCRIPT_ID;
    script.async = true;
    script.src = META_PIXEL_SCRIPT_SRC;
    script.onerror = () => script.remove();
    document.head.appendChild(script);
}

function disableAdvertising() {
    if (typeof window === "undefined") {
        return;
    }

    advertisingConsentGranted = false;

    // A loaded pixel cannot be unloaded; revoking stops it sending anything
    // further. Does nothing when it was never loaded, so Reject All and
    // analytics-only consent never create window.fbq.
    if (typeof window.fbq === "function") {
        window.fbq("consent", "revoke");
    }

    clearCookiesByPrefixes(ADVERTISING_COOKIE_PREFIXES);
}

export function syncConsentScripts(consent) {
    initializeGoogleConsentMode();

    const preferences = consent?.preferences ?? getDefaultConsentPreferences();
    const analyticsEnabled = Boolean(preferences.analytics);
    const advertisingEnabled = Boolean(preferences.advertising);
    const hasConsentDecision = Boolean(consent);

    applyGoogleConsentState(hasConsentDecision, preferences);

    if (analyticsEnabled) {
        analyticsConsentGranted = true;
        void enableAnalytics();
        loadClarity(preferences);
    } else {
        disableAnalytics();
    }

    if (advertisingEnabled) {
        advertisingConsentGranted = true;
        loadMetaPixel();
    } else {
        disableAdvertising();
    }
}

function trackMetaEvent(eventName) {
    if (
        typeof window === "undefined" ||
        !advertisingConsentGranted ||
        typeof window.fbq !== "function"
    ) {
        return;
    }

    try {
        // trackSingle sends a standard event to this pixel only, once per
        // call. Unlike broadcast track, it is not subject to fbevents'
        // one-PageView-per-document rule, so SPA route changes need no
        // workaround.
        window.fbq("trackSingle", META_PIXEL_ID, eventName);
    } catch {
        // Advertising measurement is best effort and never changes the UI.
    }
}

// Called on load and on every SPA route change while advertising consent
// is granted.
export function trackMetaPageView() {
    trackMetaEvent("PageView");
}

// Must wait for the tag like trackConsentedEvent does. gtag.js drains the
// dataLayer in order and discards any event queued ahead of the `config`
// command for its measurement ID, so a page view pushed the moment consent
// lands — while the script is still downloading — is thrown away. With
// send_page_view disabled nothing takes its place, and the view is simply
// lost, which on a first load is every landing page view there is.
export function trackAnalyticsPageView({
    pagePath,
    pageLocation,
    pageTitle,
} = {}) {
    if (typeof window === "undefined" || !analyticsConsentGranted) {
        return;
    }

    // Read the page identity now rather than after the await: a route change
    // can land while the tag loads, and resolving the defaults later would
    // attribute this view to whichever page won that race.
    const pageParameters = {
        page_path: pagePath ?? window.location.pathname,
        page_location: pageLocation ?? window.location.href,
        page_title: pageTitle ?? document.title,
    };

    void enableAnalytics()
        .then(() => {
            // Consent may have been withdrawn while the tag was loading.
            if (
                !analyticsConsentGranted ||
                !analyticsConfigured ||
                window[`ga-disable-${ANALYTICS_MEASUREMENT_ID}`]
            ) {
                return;
            }

            window.gtag("event", "page_view", {
                send_to: ANALYTICS_MEASUREMENT_ID,
                ...pageParameters,
            });
        })
        .catch(() => {
            // Analytics is best effort; a lost page view changes no UI.
        });
}

// Tracking failures must never change the UI state of the action that
// triggered them, so every send is best effort and swallows its errors.
function trackConsentedEvent(eventName, parameters) {
    if (typeof window === "undefined" || !analyticsConsentGranted) {
        return;
    }

    void enableAnalytics()
        .then(() => {
            // Consent may have been withdrawn while the tag was loading.
            if (
                !analyticsConsentGranted ||
                !analyticsConfigured ||
                window[`ga-disable-${ANALYTICS_MEASUREMENT_ID}`]
            ) {
                return;
            }

            window.gtag("event", eventName, {
                send_to: ANALYTICS_MEASUREMENT_ID,
                ...parameters,
            });
        })
        .catch(() => {
            // The user action already succeeded; analytics is best effort.
        });
}

// Call only after EmailJS accepts the enquiry. Never include form contents.
// Each consent category is checked on its own: the Meta Lead needs only
// advertising consent, generate_lead only analytics consent.
export function trackSuccessfulEnquiry() {
    let attribution = {};
    if (analyticsConsentGranted) {
        try {
            const stored = JSON.parse(window.sessionStorage.getItem("dashly:blog-attribution") || "null");
            if (stored && Date.now() - stored.time < 30 * 60 * 1000) {
                attribution = { lead_source: "blog", article_slug: stored.slug };
            }
            window.sessionStorage.removeItem("dashly:blog-attribution");
        } catch { /* Analytics storage is optional. */ }
    }
    trackConsentedEvent("generate_lead", { form_name: "project_enquiry", ...attribution });
    trackMetaEvent("Lead");
}

/** One consented event per commercial action, without form data or query strings. */
export function trackBlogCtaClick(destination) {
    if (!analyticsConsentGranted || typeof window === "undefined") return;
    if (!["services", "portfolio", "price_estimator", "website_review"].includes(destination)) return;
    const slug = window.location.pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1];
    if (!slug) return;
    try {
        window.sessionStorage.setItem("dashly:blog-attribution", JSON.stringify({ slug, time: Date.now() }));
    } catch { /* Navigation works without storage. */ }
    trackConsentedEvent("blog_cta_click", { article_slug: slug, destination });
}

export function trackEmailClick() {
    trackConsentedEvent("email_click", { link_location: "contact_section" });
}

// `platform` is the stable identity from constants/socialLinks.ts, never the
// profile URL, so the GA4 dimension stays a small closed set of values.
export function trackSocialClick(platform) {
    trackConsentedEvent("social_click", { platform });
}
