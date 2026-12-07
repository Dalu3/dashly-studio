/**
 * Full-screen page loader: a spinner on the light page surface.
 *
 * Its styles live in index.html, because the same loader has to paint before
 * the bundle and its stylesheets arrive. Change the look there; the markup here
 * must match #initial-loader.
 */
export function PageLoader({ label = "Loading page" }) {
    return (
        <div className="dl-loader" role="status">
            <span className="dl-loader__spinner" aria-hidden="true" />
            <span className="dl-loader__label">{label}</span>
        </div>
    );
}

/** Reserve space for lazy routes without showing a loader on first visits. */
export function RouteLoader() {
    return (
        <main className="route-loader" id="main-content" tabIndex={-1} aria-busy="true" />
    );
}
