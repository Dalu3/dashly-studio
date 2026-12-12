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
