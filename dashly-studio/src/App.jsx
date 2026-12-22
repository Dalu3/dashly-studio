import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import "./App.css";
import "./components/NotFound.css";
import "./styles/tokens/pendulum.css";
import "./components/pendulum/ServicesPage.css";
import Header from "./components/Header.jsx";
import Footer from "./components/footer/Footer";
import { RouteLoader } from "./components/ui/PageLoader.jsx";
import CookieConsent from "./components/CookieConsent.jsx";
import HomePage from "./components/HomePage.jsx";
import ThankYou from "./components/ThankYou.jsx";
import { TextArrowAction } from "./components/ui/TextArrowAction.jsx";
import { scrollToHash } from "./utils/scrollToHash";
import { CookieConsentProvider } from "./context/CookieConsentContext.jsx";
import {
    trackAnalyticsPageView,
    trackMetaPageView,
} from "./utils/consentScripts";
import { useCookieConsent } from "./context/useCookieConsent.js";
import { openEstimator } from "./components/estimator/estimatorEvents.js";
import { EstimatorHost } from "./components/estimator/EstimatorHost.jsx";
import {
    getPageMetadataByPath,
    normalizePathname,
} from "./seo/siteMetadata.js";
import { syncRouteMetadata } from "./seo/routeMetadata.js";
import { SERVICE_DETAIL_PAGES_ENABLED, SERVICES_PAGES_ENABLED } from "./data/services.js";
import { CASE_STUDY_PAGES_ENABLED } from "./data/projects.js";
import { getLoadedServicesPage, loadServicesPage } from "./utils/routePreload.js";

const Privacy = lazy(() => import("./components/Privacy.jsx"));
const Terms = lazy(() => import("./components/Terms.jsx"));
const SoWhite = CASE_STUDY_PAGES_ENABLED
    ? lazy(() => import("./components/sowhite/SoWhite"))
    : null;
const JournalPage = lazy(() => import("./components/journal/JournalPage"));
const ArticlePage = lazy(() => import("./components/journal/ArticlePage"));
const AboutPage = lazy(() => import("./components/about/AboutPage"));
const LazyServicesPage = lazy(loadServicesPage);
const ServiceDetailPage = lazy(() => import("./components/pendulum/ServiceDetailPage"));

function LegalRouteFallback({ title }) {
    return (
        <main className="privacy-container" id="main-content" tabIndex={-1}>
            <h1>{title}</h1>
        </main>
    );
}

// A page that is already downloaded renders directly: `lazy` would still paint
// its empty fallback once. The choice is held for the life of the mount.
function ServicesRoute() {
    const [Page] = useState(() => getLoadedServicesPage() ?? LazyServicesPage);
    return <Page />;
}

function AnalyticsPageTracker({ pathname, routeKey }) {
    const { consent } = useCookieConsent();
    const lastTrackedRouteKey = useRef(null);

    useEffect(() => {
        if (!consent?.preferences.analytics) {
            lastTrackedRouteKey.current = null;
            return;
        }

        if (lastTrackedRouteKey.current === routeKey) return;

        const timer = window.setTimeout(() => {
            if (
                !consent?.preferences.analytics ||
                lastTrackedRouteKey.current === routeKey
            ) {
                return;
            }

            lastTrackedRouteKey.current = routeKey;

            trackAnalyticsPageView({
                pagePath: pathname,
                pageLocation: window.location.href,
                pageTitle: document.title,
            });
        }, 0);

        return () => window.clearTimeout(timer);
    }, [consent?.preferences.analytics, pathname, routeKey]);

    return null;
}

// Same pattern as AnalyticsPageTracker, gated on advertising consent alone:
// one Meta PageView per route, including the first page once consent lands.
function MetaPixelPageTracker({ routeKey }) {
    const { consent } = useCookieConsent();
    const advertisingAllowed = Boolean(consent?.preferences.advertising);
    const lastTrackedRouteKey = useRef(null);

    useEffect(() => {
        if (!advertisingAllowed) {
            lastTrackedRouteKey.current = null;
            return;
        }

        if (lastTrackedRouteKey.current === routeKey) return;

        const timer = window.setTimeout(() => {
            if (lastTrackedRouteKey.current === routeKey) return;

            lastTrackedRouteKey.current = routeKey;
            trackMetaPageView();
        }, 0);

        return () => window.clearTimeout(timer);
    }, [advertisingAllowed, routeKey]);

    return null;
}

function AppFrame({ pathname }) {
    if (SERVICES_PAGES_ENABLED && pathname === "/services") {
        return (
            <>
                <Header />
                <Suspense fallback={<RouteLoader />}>
                    <ServicesRoute />
                </Suspense>
                <Footer />
            </>
        );
    }
    const page = getPageMetadataByPath(pathname);

    if (SERVICE_DETAIL_PAGES_ENABLED && page?.kind === "service-detail") {
        return (
            <>
                <Header />
                <Suspense fallback={<RouteLoader />}>
                    <ServiceDetailPage serviceId={page.serviceId} />
                </Suspense>
                <Footer />
            </>
        );
    }

    if (!page) {
        return (
            <>
                <Header />
                <main className="not-found-page" id="main-content" tabIndex={-1}>
                    <div className="not-found-page__inner">
                        <div className="not-found-page__copy">
                            <p className="not-found-page__eyebrow">404</p>
                            <h1>Page not found</h1>
                            <p>This page took a wrong turn. Let’s get you back to the studio.</p>
                            <TextArrowAction className="not-found-page__action" href="/">
                                Back to homepage
                            </TextArrowAction>
                        </div>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    if (page.key === "privacy") {
        return (
            <>
                <Header />
                <Suspense fallback={<LegalRouteFallback title="Privacy Policy" />}>
                    <Privacy />
                    <Footer />
                </Suspense>
            </>
        );
    }

    if (page.kind === "case-study" || page.kind === "journal" || page.kind === "article") {
        return (
            <>
                <Header />
                <Suspense fallback={<RouteLoader />}>
                    {SoWhite && page.kind === "case-study" ? (
                        <SoWhite />
                    ) : page.kind === "journal" ? (
                        <JournalPage />
                    ) : (
                        <ArticlePage slug={page.slug} />
                    )}
                </Suspense>
                <Footer />
            </>
        );
    }

    if (page.kind === "about") {
        return (
            <>
                <Header />
                <Suspense fallback={<RouteLoader />}>
                    <AboutPage />
                </Suspense>
                <Footer />
            </>
        );
    }

    if (page.key === "thankYou") {
        return (
            <>
                <Header />
                <ThankYou />
                <Footer />
            </>
        );
    }

    if (page.key === "terms") {
        return (
            <>
                <Header />
                <Suspense fallback={<LegalRouteFallback title="Terms and Conditions" />}>
                    <Terms />
                    <Footer />
                </Suspense>
            </>
        );
    }

    return (
        <>
            <Header />
            <HomePage />
            <Footer />
        </>
    );
}

function App() {
    useLayoutEffect(() => {
        const loader = window.__dashlyInitialLoader;
        const remaining = loader
            ? Math.max(0, loader.minimumDuration - (performance.now() - loader.startedAt))
            : 0;
        const revealPage = () => {
            document.getElementById("initial-hero-poster")?.remove();
            document.getElementById("initial-loader")?.remove();
            document.documentElement.removeAttribute("data-js-loading");
            document.documentElement.removeAttribute("data-loader");
            document.documentElement.removeAttribute("data-home-poster");
        };
        if (!remaining) {
            revealPage();
            return undefined;
        }
        const timer = window.setTimeout(revealPage, remaining);
        return () => window.clearTimeout(timer);
    }, []);

    const initialPathname = normalizePathname(window.location.pathname);
    const didReload = window.performance
        ?.getEntriesByType("navigation")
        .some((entry) => entry.type === "reload");
    const [route, setRoute] = useState(() => ({
        pathname: initialPathname,
        search: window.location.search,
    }));
    const { pathname, search } = route;
    const shouldResetScrollOnReload = useRef(didReload);

    const focusMainContent = useCallback(() => {
        window.requestAnimationFrame(() => {
            document.getElementById("main-content")?.focus({
                preventScroll: true,
            });
        });
    }, []);

    useLayoutEffect(() => {
        window.history.scrollRestoration = "manual";

        if (shouldResetScrollOnReload.current) {
            const { pathname: currentPathname, search: currentSearch } = window.location;
            window.history.replaceState({}, "", `${currentPathname}${currentSearch}`);
        }

        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        syncRouteMetadata(pathname);
    }, [pathname]);

    // Lets CSS tell the homepage from every other page (see chat-widget.css).
    useEffect(() => {
        document.documentElement.dataset.page = pathname === "/" ? "home" : "inner";
    }, [pathname]);

    useEffect(() => {
        const syncPathname = () => {
            setRoute({
                pathname: normalizePathname(window.location.pathname),
                search: window.location.search,
            });
        };

        window.addEventListener("popstate", syncPathname);
        window.addEventListener("hashchange", syncPathname);

        return () => {
            window.removeEventListener("popstate", syncPathname);
            window.removeEventListener("hashchange", syncPathname);
        };
    }, []);

    useEffect(() => {
        if (!window.location.hash) return undefined;

        let frameId = 0;
        let attempts = 0;

        const scrollWhenReady = () => {
            if (window.location.hash === "#estimator") {
                frameId = requestAnimationFrame(() =>
                    openEstimator(document.activeElement),
                );
                return;
            }

            if (scrollToHash(window.location.hash) || attempts >= 120) {
                return;
            }

            attempts += 1;
            frameId = requestAnimationFrame(scrollWhenReady);
        };

        frameId = requestAnimationFrame(scrollWhenReady);

        return () => cancelAnimationFrame(frameId);
    }, [pathname]);

    useEffect(() => {
        const handleNavigationScroll = () => {
            if (window.location.hash) {
                scrollToHash(window.location.hash);
                return;
            }

            window.scrollTo(0, 0);
        };

        window.addEventListener("popstate", handleNavigationScroll);
        window.addEventListener("hashchange", handleNavigationScroll);

        return () => {
            window.removeEventListener("popstate", handleNavigationScroll);
            window.removeEventListener("hashchange", handleNavigationScroll);
        };
    }, []);

    return (
        <CookieConsentProvider>
            <a
                className="skip-to-main-content"
                href="#main-content"
                onClick={focusMainContent}
            >
                Skip to main content
            </a>
            <AnalyticsPageTracker pathname={pathname} routeKey={`${pathname}${search}`} />
            <MetaPixelPageTracker routeKey={`${pathname}${search}`} />
            <AppFrame pathname={pathname} />
            <EstimatorHost />
            <CookieConsent />
        </CookieConsentProvider>
    );
}

export default App;
