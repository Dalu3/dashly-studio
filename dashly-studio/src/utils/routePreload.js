/**
 * Fetches a lazy page before the route changes, so in-app navigation can swap
 * straight to it instead of painting an empty Suspense fallback first.
 */
let servicesPage = null;
let servicesRequest = null;

export function loadServicesPage() {
    servicesRequest ??= import("../components/pendulum/ServicesPage")
        .then((module) => {
            servicesPage = module.default;
            return module;
        })
        .catch((error) => {
            servicesRequest = null;
            throw error;
        });
    return servicesRequest;
}

export const getLoadedServicesPage = () => servicesPage;

/** A promise while the page at `path` still has to load, otherwise null. */
export function preloadRoute(path) {
    if (path.replace(/\/$/, "") !== "/services" || servicesPage) return null;

    const request = loadServicesPage();
    // Hover and focus ignore the result; navigation handles a failure itself.
    request.catch(() => {});
    return request;
}
