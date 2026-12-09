export const OPEN_ESTIMATOR_EVENT = "dashly:open-estimator";
export const ESTIMATE_HANDOFF_EVENT = "dashly:estimate-handoff";

// The estimator also runs on pages without the contact form (e.g. /services).
// "Let's talk" there navigates to /#contact, and the form mounts only after
// the handoff event has fired, so the latest summary is kept here until the
// form picks it up.
let pendingEstimateHandoff = null;

export function openEstimator(trigger) {
    window.dispatchEvent(new CustomEvent(OPEN_ESTIMATOR_EVENT, { detail: { trigger } }));
}

export function handOffEstimate(summary) {
    pendingEstimateHandoff = summary;
    window.dispatchEvent(new CustomEvent(ESTIMATE_HANDOFF_EVENT, { detail: summary }));
}

export function takePendingEstimateHandoff() {
    const summary = pendingEstimateHandoff;
    pendingEstimateHandoff = null;
    return summary;
}
