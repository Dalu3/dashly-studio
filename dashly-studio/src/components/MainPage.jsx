import { Fragment } from "react";

import "./MainPage.css";
import { ArrowControl } from "./ui/ArrowControl";
import { TextArrowAction } from "./ui/TextArrowAction.jsx";
import { navigateToHash } from "../utils/scrollToHash";
import { CALL_REQUEST_EVENT } from "../constants/callRequest";
import {
    REVIEW_OFFER_LABEL,
    REVIEW_REQUEST_EVENT,
} from "../constants/reviewRequest";

import { homeContent } from "../seo/siteMetadata.js";

function requestReview(event) {
    window.dispatchEvent(new Event(REVIEW_REQUEST_EVENT));
    navigateToHash(event, "#contact");
}

export function MainPage() {
    return (
        <div className="hero-copy" id="main">
            <div className="hero-copy__message">
                <span
                    className="hero-copy__grid-sizer"
                    aria-hidden="true"
                >
                    {homeContent.heroTitleLines[1]}
                </span>
                <h1 id="hero-title">
                    {homeContent.heroTitleLines.map((line, index) => (
                        <Fragment key={line}>
                            {index > 0 && " "}
                            <span>{line}</span>
                        </Fragment>
                    ))}
                </h1>
                <p>
                    <span className="hero-copy__subtitle-full">
                        {homeContent.heroSubtitle
                            .split("\n")
                            .map((line, index) => (
                                <Fragment key={line}>
                                    {index > 0 && (
                                        <>
                                            <br className="hero-copy__break" />{" "}
                                        </>
                                    )}
                                    {line}
                                </Fragment>
                            ))}
                    </span>
                    <span className="hero-copy__subtitle-short">
                        {homeContent.heroSubtitleShort}
                    </span>
                </p>
                {/* Phone-only call to action (shown in MainPage.css), styled
                    like the testimonials section's "Request a call". */}
                <TextArrowAction
                    className="hero-copy__call"
                    href="#contact"
                    onClick={(event) => {
                        // The contact form prefills a call-request message
                        // on this event.
                        window.dispatchEvent(new Event(CALL_REQUEST_EVENT));
                        navigateToHash(event, "#contact");
                    }}
                >
                    Request a call
                </TextArrowAction>
            </div>

            <div className="hero-copy__meta" aria-label="Studio information">
                <span>
                    Based in <br className="hero-copy__meta-break" /> Aberdeen
                </span>
                <div className="hero-copy__meta-center">
                    <a
                        href="#work"
                        onClick={(event) => navigateToHash(event, "#work")}
                    >
                        <span className="hero-copy__scroll-label">Scroll to explore</span>
                        <ArrowControl
                            className="hero-copy__scroll-icon"
                            variant="accent"
                        />
                    </a>
                    {/* Laptop only: replaces "Scroll to explore". */}
                    <div className="hero-copy__review">
                        <a
                            className="hero-copy__review-link"
                            href="#contact"
                            onClick={requestReview}
                        >
                            <span>{REVIEW_OFFER_LABEL}</span>
                            <ArrowControl variant="accent" />
                        </a>
                    </div>
                </div>
                <span>
                    Working <br className="hero-copy__meta-break" /> UK-wide
                </span>
            </div>
        </div>
    );
}
