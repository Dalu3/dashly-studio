/**
 * In-app navigation to another page of the site without a full reload. App.jsx
 * listens for `popstate`, so pushing the URL and dispatching one is all a
 * route change needs (the same approach the footer's legal links use).
 */
export function navigateToPath(path) {
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
}

/** True for a plain left click that the browser would handle as "same tab". */
export function isPlainLeftClick(event) {
    return !(
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
    );
}
