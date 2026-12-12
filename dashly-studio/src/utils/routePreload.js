/**
 * Fetches a lazy page before the route changes, so in-app navigation can swap
 * straight to it instead of painting an empty Suspense fallback first.
 */
let pendulumPage = null;
let pendulumRequest = null;

export function loadPendulumPage() {
    pendulumRequest ??= import("../components/pendulum/PendulumPage")
        .then((module) => {
            pendulumPage = module.default;
            return module;
        })
        .catch((error) => {
            pendulumRequest = null;
            throw error;
        });
    return pendulumRequest;
}

export const getLoadedPendulumPage = () => pendulumPage;

/** A promise while the page at `path` still has to load, otherwise null. */
export function preloadRoute(path) {
    if (path.replace(/\/$/, "") !== "/services" || pendulumPage) return null;

    const request = loadPendulumPage();
    // Hover and focus ignore the result; navigation handles a failure itself.
    request.catch(() => {});
    return request;
}
