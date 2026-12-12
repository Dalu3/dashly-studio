import { useEffect, useId, useState } from "react";
import "./FAQ.css";
import { faqItems } from "../seo/siteMetadata.js";
import { openEstimator } from "./estimator/estimatorEvents.js";

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState(null);
    const idPrefix = useId().replace(/:/g, "");

    useEffect(() => {
        const closeOnOutsidePress = (event) => {
            const clickedQuestion = event.target.closest?.(".faq-question");
            const clickedAnswer = event.target.closest?.(".faq-answer");

            if (!clickedQuestion && !clickedAnswer) {
                setActiveIndex(null);
            }
        };

        document.addEventListener("pointerdown", closeOnOutsidePress);

        return () => {
            document.removeEventListener("pointerdown", closeOnOutsidePress);
        };
    }, []);

    const toggleFAQ = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    return (
        <section
            className="faq-section"
            id="faq"
            aria-labelledby="faq-title"
        >
            <div className="faq-container">
                <header className="faq-intro">
                    <h2 id="faq-title">FAQ</h2>
                    <p>Everything You Need to Know</p>
                    <svg
                        className="faq-bubbles"
                        viewBox="0 0 240 184"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <g className="faq-bubble faq-bubble-question">
                            <path d="M28 8h88a24 24 0 0 1 24 24v40a24 24 0 0 1-24 24H52l-30 22 8-27C16 87 4 78 4 62V32A24 24 0 0 1 28 8Z" />
                            <path
                                className="faq-bubble-mark"
                                d="M60 40c1-8 6-12 13-12s13 5 13 12c0 9-13 9-13 20M73 74v.1"
                            />
                        </g>
                        <g className="faq-bubble faq-bubble-reply">
                            <path d="M136 80h76a24 24 0 0 1 24 24v26c0 14-9 23-21 25l8 23-28-22h-59a24 24 0 0 1-24-24v-28a24 24 0 0 1 24-24Z" />
                            <circle cx="150" cy="118" r="5" />
                            <circle cx="174" cy="118" r="5" />
                            <circle cx="198" cy="118" r="5" />
                        </g>
                    </svg>
                </header>
                <div className="faq-list">
                    {faqItems.map((item, i) => {
                        const isOpen = activeIndex === i;
                        const questionId = `${idPrefix}-faq-question-${i}`;
                        const answerId = `${idPrefix}-faq-answer-${i}`;

                        return (
                            <div
                                key={item.question}
                                className={`faq-item ${isOpen ? "active" : ""}`}
                            >
                                <h3>
                                    <button
                                        id={questionId}
                                        className="faq-question"
                                        // A mouse click must not leave focus
                                        // behind: the browser would show the
                                        // keyboard underline on the next key press.
                                        onMouseDown={(event) => event.preventDefault()}
                                        onClick={() => toggleFAQ(i)}
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={answerId}
                                    >
                                        <span className="faq-question-text">
                                            {item.question}
                                        </span>
                                        <span className="faq-icon" aria-hidden="true">
                                            <svg viewBox="0 0 16 16" focusable="false">
                                                <path d="M8 1v14M1 8h14" />
                                            </svg>
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={answerId}
                                    className="faq-answer"
                                    role="region"
                                    aria-labelledby={questionId}
                                    aria-hidden={!isOpen}
                                >
                                    <div className="faq-answer-inner">
                                        <p>
                                            {item.answerBeforeEstimator ?? item.answer}
                                            {item.estimatorLabel && (
                                                <button
                                                    className="faq-estimator-inline-link"
                                                    onClick={(event) =>
                                                        openEstimator(event.currentTarget)
                                                    }
                                                    type="button"
                                                >
                                                    {item.estimatorLabel}
                                                </button>
                                            )}
                                            {item.answerAfterEstimator}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
