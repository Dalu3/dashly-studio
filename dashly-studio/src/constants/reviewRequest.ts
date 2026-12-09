/** Fired by the "Get a free website review" CTAs so the contact form can
 *  start the message. */
export const REVIEW_REQUEST_EVENT = "dashly:review-request";
const REVIEW_REQUEST_PENDING_KEY = "dashly:pending-review-request";

/** Carry a review CTA request across in-app route changes. */
export function queueReviewRequest() {
    try {
        window.sessionStorage.setItem(REVIEW_REQUEST_PENDING_KEY, "1");
    } catch {
        // The link still navigates when browser storage is unavailable.
    }
}

export function consumeReviewRequest() {
    try {
        const pending = window.sessionStorage.getItem(REVIEW_REQUEST_PENDING_KEY) === "1";
        window.sessionStorage.removeItem(REVIEW_REQUEST_PENDING_KEY);
        return pending;
    } catch {
        return false;
    }
}

export const REVIEW_REQUEST_MESSAGE =
    "Hello, I would like to get a website review. Here is the link to my website: ";

/** The offer, worded once so the hero and testimonials never drift. */
export const REVIEW_OFFER_LABEL = "Get a free website review";

/** Shown at the top of the contact form once the visitor asks for a review. */
export const REVIEW_FORM_NOTE =
    "Send us your website link. We\u2019ll review it, then contact you to arrange a call to discuss our findings, improvement ideas and recommended fixes.";
