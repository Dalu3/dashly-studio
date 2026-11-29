import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./CookieConsent.css";
import { useCookieConsent } from "../context/useCookieConsent.js";
import {
    COOKIE_CATEGORY_DETAILS,
    getDefaultConsentPreferences,
} from "../utils/cookieConsent";
import { InlineTextAction } from "./ui/InlineTextAction.jsx";

/** How long phones show only the cookie button before the question appears. */
const BANNER_DELAY_MS = 6000;

export default function CookieConsent() {
    const {
        consent,
        hasConsentDecision,
        isPreferencesOpen,
        openPreferences,
        closePreferences,
        acceptAll,
        rejectAll,
        savePreferences,
    } = useCookieConsent();
    const [draftPreferences, setDraftPreferences] = useState(() =>
        consent?.preferences ?? getDefaultConsentPreferences(),
    );
    const [isMobileViewport, setIsMobileViewport] = useState(() => {
        if (typeof window === "undefined") {
            return false;
        }

        return window.matchMedia("(max-width: 768px)").matches;
    });
    // Phones first show only a small cookie button; the full question appears
    // after BANNER_DELAY_MS or as soon as the button is tapped. Optional
    // cookies stay off until consent either way, so the delay is safe.
    const [isBannerRevealed, setIsBannerRevealed] = useState(false);
    const dialogRef = useRef(null);
    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
        if (typeof window === "undefined") {
            return undefined;
        }

        const mediaQuery = window.matchMedia("(max-width: 768px)");
        const handleChange = (event) => {
            setIsMobileViewport(event.matches);
        };

        setIsMobileViewport(mediaQuery.matches);

        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener("change", handleChange);
            return () => mediaQuery.removeEventListener("change", handleChange);
        }

        mediaQuery.addListener(handleChange);
        return () => mediaQuery.removeListener(handleChange);
    }, []);

    useEffect(() => {
        if (hasConsentDecision || !isMobileViewport || isBannerRevealed) {
            return undefined;
        }

        const timer = window.setTimeout(
            () => setIsBannerRevealed(true),
            BANNER_DELAY_MS,
        );

        return () => window.clearTimeout(timer);
    }, [hasConsentDecision, isMobileViewport, isBannerRevealed]);

    useEffect(() => {
        if (!isPreferencesOpen) {
            return;
        }

        setDraftPreferences(
            consent?.preferences ?? getDefaultConsentPreferences(),
        );
    }, [consent, isPreferencesOpen]);

    useEffect(() => {
        if (!isPreferencesOpen) {
            return;
        }

        const dialog = dialogRef.current;
        const previouslyFocusedElement = document.activeElement;
        const previousHtmlOverflow = document.documentElement.style.overflow;
        const previousBodyOverflow = document.body.style.overflow;

        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";

        const getFocusableElements = () =>
            dialog?.querySelectorAll(
                'button, a[href], [tabindex]:not([tabindex="-1"])',
            ) ?? [];

        const focusableElements = getFocusableElements();
        focusableElements[0]?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closePreferences();
                return;
            }

            if (event.key !== "Tab") {
                return;
            }

            const focusable = getFocusableElements();
            const firstElement = focusable[0];
            const lastElement = focusable[focusable.length - 1];

            if (!firstElement || !lastElement) {
                return;
            }

            if (
                event.shiftKey &&
                document.activeElement === firstElement
            ) {
                event.preventDefault();
                lastElement.focus();
            }

            if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {
                event.preventDefault();
                firstElement.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.documentElement.style.overflow = previousHtmlOverflow;
            document.body.style.overflow = previousBodyOverflow;
            document.removeEventListener("keydown", handleKeyDown);

            if (previouslyFocusedElement instanceof HTMLElement) {
                previouslyFocusedElement.focus();
            }
        };
    }, [closePreferences, isPreferencesOpen]);

    const setCategoryValue = (category, nextValue) => {
        setDraftPreferences((currentPreferences) => ({
            ...currentPreferences,
            [category]: nextValue,
        }));
    };

    const handleSave = () => {
        savePreferences(draftPreferences);
    };

    const handlePrivacyPolicyNavigation = (event) => {
        if (
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        event.preventDefault();
        closePreferences();
        window.scrollTo(0, 0);
        window.history.pushState({}, "", "/privacy/");
        window.dispatchEvent(new PopStateEvent("popstate"));
    };

    const preferencesDialog =
        isPreferencesOpen && document.body
            ? createPortal(
                  <div
                      className="cookie-consent-modal-backdrop"
                      onClick={closePreferences}
                  >
                      <div
                          ref={dialogRef}
                          className="cookie-consent-modal"
                          role="dialog"
                          aria-modal="true"
                          aria-labelledby={titleId}
                          aria-describedby={descriptionId}
                          onClick={(event) => event.stopPropagation()}
                      >
                          <div className="cookie-consent-modal__header">
                              <h2 id={titleId}>Cookie settings</h2>

                              <button
                                  type="button"
                                  className="cookie-consent-modal__close"
                                  onClick={closePreferences}
                                  aria-label="Close cookie settings"
                              >
                                  <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
                                      <path d="M6 6l12 12M18 6 6 18" />
                                  </svg>
                              </button>
                          </div>

                          <p
                              id={descriptionId}
                              className="cookie-consent-modal__intro"
                          >
                              Choose which optional cookies we may use. They
                              stay off until you turn them on.{" "}
                              <a
                                  href="/privacy/"
                                  className="cookie-consent-modal__inline-link"
                                  onClick={handlePrivacyPolicyNavigation}
                              >
                                  Privacy Policy
                              </a>
                          </p>

                          <div className="cookie-consent-modal__categories">
                              {Object.entries(COOKIE_CATEGORY_DETAILS).map(
                                  ([category, details]) => {
                                      const isNecessary =
                                          category === "necessary";
                                      const isEnabled = isNecessary
                                          ? true
                                          : draftPreferences[category];

                                      return (
                                          <div
                                              key={category}
                                              className="cookie-consent-category"
                                          >
                                              <div className="cookie-consent-category__copy">
                                                  <h3>{details.label}</h3>
                                                  <p>
                                                      {details.summary ??
                                                          details.description}
                                                  </p>
                                              </div>

                                              {isNecessary ? (
                                                  <span className="cookie-consent-category__badge">
                                                      Always on
                                                  </span>
                                              ) : (
                                                  <button
                                                      type="button"
                                                      className={`cookie-toggle ${
                                                          isEnabled
                                                              ? "is-active"
                                                              : ""
                                                      }`}
                                                      role="switch"
                                                      aria-checked={isEnabled}
                                                      aria-label={`${details.label} cookies`}
                                                      onClick={() =>
                                                          setCategoryValue(
                                                              category,
                                                              !isEnabled,
                                                          )
                                                      }
                                                  >
                                                      <span className="cookie-toggle__handle"></span>
                                                  </button>
                                              )}
                                          </div>
                                      );
                                  },
                              )}
                          </div>

                          <div className="cookie-consent-modal__footer">
                              <div className="cookie-consent-modal__actions">
                                  <InlineTextAction
                                      as="button"
                                      type="button"
                                      className="cookie-consent-modal__policy-link"
                                      onClick={rejectAll}
                                  >
                                      Reject All
                                  </InlineTextAction>
                                  <InlineTextAction
                                      as="button"
                                      type="button"
                                      className="cookie-consent-modal__policy-link"
                                      onClick={handleSave}
                                  >
                                      Save
                                  </InlineTextAction>
                                  <InlineTextAction
                                      as="button"
                                      type="button"
                                      className="cookie-consent-button cookie-consent-button--primary"
                                      onClick={acceptAll}
                                  >
                                      Accept All
                                  </InlineTextAction>
                              </div>
                          </div>
                      </div>
                  </div>,
                  document.body,
              )
            : null;

    const showCookieButton =
        !hasConsentDecision &&
        !isPreferencesOpen &&
        isMobileViewport &&
        !isBannerRevealed;

    const cookieButton = showCookieButton
        ? createPortal(
              <button
                  type="button"
                  className="cookie-consent-fab"
                  aria-label="Cookie settings"
                  onClick={() => setIsBannerRevealed(true)}
              >
                  <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
                      <path d="M20.9 12.4A9 9 0 1 1 11.6 3.1a3 3 0 0 0 3.6 3.6 3 3 0 0 0 3.7 3.7 3 3 0 0 0 2 2z" />
                      <circle cx="8.5" cy="9.5" r="1.1" />
                      <circle cx="9" cy="15" r="1.1" />
                      <circle cx="14.5" cy="15.5" r="1.1" />
                      <circle cx="12.5" cy="11.5" r="0.8" />
                  </svg>
              </button>,
              document.body,
          )
        : null;

    const cookieBanner =
        !hasConsentDecision && !isPreferencesOpen && !showCookieButton
            ? createPortal(
                  <section
                      className="cookie-consent-banner"
                      role="region"
                      aria-label="Cookie consent"
                  >
                      <div className="cookie-consent-banner__content">
                          <p>
                              {/* Phones get a shorter wording with the same
                                  meaning, so the banner covers less content. */}
                              <span className="cookie-consent-banner__copy--full">
                                  We use necessary cookies to run the website, plus
                                  optional analytics and advertising cookies. The
                                  optional ones stay off unless you accept them. You
                                  can accept all, reject the optional ones, or choose
                                  per category.
                              </span>
                              <span className="cookie-consent-banner__copy--short">
                                  Optional analytics and ad cookies stay off unless
                                  you accept them.
                              </span>{" "}
                              See our{" "}
                              <a
                                  href="/privacy/"
                                  className="cookie-consent-banner__link"
                              >
                                  Privacy Policy
                              </a>
                              .
                          </p>
                      </div>

                      <div className="cookie-consent-banner__actions">
                          <InlineTextAction
                              as="button"
                              type="button"
                              className="cookie-consent-banner__link cookie-consent-banner__manage"
                              onClick={openPreferences}
                          >
                              Manage Preferences
                          </InlineTextAction>
                          <InlineTextAction
                              as="button"
                              type="button"
                              className="cookie-consent-banner__link cookie-consent-banner__manage"
                              onClick={rejectAll}
                          >
                              Reject All
                          </InlineTextAction>
                          <InlineTextAction
                              as="button"
                              type="button"
                              className="cookie-consent-button cookie-consent-button--primary"
                              onClick={acceptAll}
                          >
                              Accept All
                          </InlineTextAction>
                      </div>
                  </section>,
                  document.body,
              )
            : null;

    return (
        <>
            {cookieButton}
            {cookieBanner}
            {preferencesDialog}
        </>
    );
}
