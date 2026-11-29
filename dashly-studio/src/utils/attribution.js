/**
 * Ad and campaign attribution for the contact form.
 *
 * Read once, from the URL the visitor landed on, when this module is first
 * evaluated (the contact form imports it statically, so that is app start).
 * Kept only in memory — nothing is written to cookies or storage — so it works
 * whether or not the visitor accepted cookies, and in-page hash navigation
 * does not lose it. It is the manual lead log: every enquiry carries where it
 * came from even when Google Analytics never saw the visit.
 */
const ATTRIBUTION_PARAMS = ["gclid", "utm_source", "utm_medium", "utm_campaign"];

function readLandingAttribution() {
    const empty = Object.fromEntries(ATTRIBUTION_PARAMS.map((key) => [key, ""]));

    if (typeof window === "undefined") {
        return empty;
    }

    const params = new URLSearchParams(window.location.search);

    return Object.fromEntries(
        ATTRIBUTION_PARAMS.map((key) => [key, (params.get(key) ?? "").slice(0, 200)]),
    );
}

export const LANDING_ATTRIBUTION = Object.freeze(readLandingAttribution());
