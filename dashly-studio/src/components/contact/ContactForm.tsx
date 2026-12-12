import emailjs from "@emailjs/browser";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";

import { cn } from "@/utils/cn";
import { thankYouPage } from "@/seo/siteMetadata.js";
import { trackSuccessfulEnquiry } from "@/utils/consentScripts";
import { LANDING_ATTRIBUTION } from "@/utils/attribution";
import {
    PROJECT_TYPE_OPTIONS,
    PROJECT_TYPE_SELECT_EVENT,
    type ProjectType,
} from "@/constants/projectTypes";
import { CALL_REQUEST_EVENT, CALL_REQUEST_MESSAGE } from "@/constants/callRequest";
import {
    consumeReviewRequest,
    REVIEW_FORM_NOTE,
    REVIEW_REQUEST_EVENT,
    REVIEW_REQUEST_MESSAGE,
} from "@/constants/reviewRequest";

import styles from "./Contact.module.css";
import { FormField } from "./FormField";
import { FormSelect } from "./FormSelect";
import { ESTIMATE_HANDOFF_EVENT, takePendingEstimateHandoff } from "../estimator/estimatorEvents";

/** Mirrors the package names in `Packages.jsx` so a lead's "what do you need"
 *  answer lines up with the services actually offered. */
const BUDGET_OPTIONS = [
    "Under £1,000",
    "£1,000 – £3,000",
    "£3,000 – £5,000",
    "£5,000+",
] as const;

type Budget = "" | (typeof BUDGET_OPTIONS)[number];

/** Optional "how did you hear about us" answer. It is the only attribution a
 *  visitor gives us directly, so it covers word of mouth and outreach, which
 *  the hidden gclid/UTM fields cannot see. */
const SOURCE_OPTIONS = [
    "Google search",
    "LinkedIn",
    "Instagram or Facebook",
    "Recommendation",
    "Other",
] as const;

/** Picking "Other" swaps the dropdown for a text field, so the visitor
 *  writes where they heard about us instead of sending a bare "Other". */
const SOURCE_OTHER = "Other";

/**
 * Anti-spam, layer two. A person cannot focus the first field and complete a
 * valid enquiry inside this window, but a script that fills the DOM and
 * submits can. Deliberately generous: the cost of a false positive (a real
 * lead silently dropped) is far higher than the cost of letting a slow bot
 * through to the honeypot.
 */
const MIN_FILL_MS = 3000;

/**
 * Anti-spam, layer three. Google reCAPTCHA v2 site key — public by design, it
 * ships in the HTML whatever we do, exactly like the EmailJS public key in
 * `handleSubmit`. The matching SECRET key is never stored here: it goes into
 * the EmailJS template editor, Settings tab, "Enable reCAPTCHA V2
 * verification".
 *
 * Empty string = reCAPTCHA off. The widget is not rendered, the script is not
 * loaded and the form behaves exactly as it did before, so the key can be
 * filled in whenever the EmailJS side is ready without touching anything else.
 */
const RECAPTCHA_SITE_KEY = "";

type FormValues = {
    name: string;
    email: string;
    projectType: ProjectType | "";
    budget: Budget;
    timeline: string;
    /** A SOURCE_OPTIONS value, or free text once "Other" was picked. */
    source: string;
    message: string;
};

const INITIAL_FORM_VALUES: FormValues = {
    name: "",
    email: "",
    projectType: "",
    budget: "",
    timeline: "",
    source: "",
    message: "",
};

type FormErrors = Record<keyof FormValues, string>;

const INITIAL_ERRORS: FormErrors = {
    name: "",
    email: "",
    projectType: "",
    budget: "",
    timeline: "",
    source: "",
    message: "",
};

const INITIAL_TOUCHED: Record<keyof FormValues, boolean> = {
    name: false,
    email: false,
    projectType: false,
    budget: false,
    timeline: false,
    source: false,
    message: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Submit order, and the element id each field focuses. `FormField` puts the
 *  id on its input/textarea and `FormSelect` on its trigger button, so one
 *  `getElementById` works for both. Replaces the removed error summary as the
 *  thing that tells a keyboard or screen-reader user the submit failed. */
const FIELD_INPUT_IDS: ReadonlyArray<[keyof FormValues, string]> = [
    ["name", "contact-name"],
    ["email", "contact-email"],
    ["projectType", "contact-project-type"],
    ["budget", "contact-budget"],
    ["timeline", "contact-timeline"],
    ["source", "contact-source"],
    ["message", "contact-message"],
];

/** Name, email, project type, budget and message are required. A project type
 *  is prefilled only when the visitor arrives from a service or estimator. */
function validateField(field: keyof FormValues, rawValue: string): string {
    const value = rawValue.trim();

    if (field === "name" && !value) {
        return "Please enter your name.";
    }

    if (field === "email") {
        if (!value) {
            return "Please enter your email address.";
        }

        if (!EMAIL_PATTERN.test(value)) {
            return "Please enter a valid email address.";
        }
    }

    if (field === "budget" && !value) {
        return "Please select your budget.";
    }

    if (field === "projectType" && !value) {
        return "Please select what you need.";
    }

    if (field === "message" && !value) {
        return "Please tell us a little about your idea.";
    }

    return "";
}

const formatPounds = (amount: number) => `£${Math.round(amount).toLocaleString("en-GB")}`;

/** Flattens the estimator hand-off into one hidden field per answer so the
 *  EmailJS template can label each line instead of printing raw JSON. Empty
 *  strings matter: the template renders its "—" placeholder through an
 *  inverted `{{^field}}` section exactly when a value is missing. */
function estimatorFields(summary: Record<string, unknown> | null) {
    if (!summary) {
        return {
            websiteType: "",
            pages: "",
            features: "",
            startingPoint: "",
            estimate: "",
            range: "",
        };
    }

    const features = Array.isArray(summary.features) ? summary.features.map(String) : [];
    const range = summary.estimateRange && typeof summary.estimateRange === "object"
        ? summary.estimateRange as Record<string, unknown>
        : null;
    const minimum = range?.minimum;
    const maximum = range?.maximum;

    return {
        websiteType: String(summary.websiteType ?? ""),
        pages: typeof summary.pageCount === "number" ? String(summary.pageCount) : "",
        features: features.join(", "),
        startingPoint: String(summary.startingPoint ?? ""),
        estimate: typeof summary.estimate === "number" && Number.isFinite(summary.estimate)
            ? formatPounds(summary.estimate)
            : "",
        range: typeof minimum === "number" && typeof maximum === "number"
            ? `${formatPounds(minimum)} – ${formatPounds(maximum)}`
            : "",
    };
}

/** The visitor's estimator answers as plain lines for the Message field, so
 *  they can see (and edit) what they chose before sending. */
function estimatorMessage(fields: ReturnType<typeof estimatorFields>) {
    return [
        "My price estimator answers:",
        fields.websiteType && `Website: ${fields.websiteType}`,
        fields.pages && `Pages: ${fields.pages}`,
        fields.features && `Features: ${fields.features}`,
        fields.startingPoint && `Starting point: ${fields.startingPoint}`,
        fields.range && `Estimate: ${fields.range}`,
    ].filter(Boolean).join("\n");
}

function validateForm(values: FormValues): FormErrors {
    return {
        name: validateField("name", values.name),
        email: validateField("email", values.email),
        projectType: validateField("projectType", values.projectType),
        budget: validateField("budget", values.budget),
        timeline: "",
        source: "",
        message: validateField("message", values.message),
    };
}

/**
 * Contact form state, validation and submission.
 *
 * Kept wired to the same live EmailJS service/template the previous Contact
 * section used, just re-pointed at the new field set — swapping the
 * transport later (a different API, a serverless function) only touches the
 * body of `handleSubmit`, never `FormField`/`FormSelect` or the layout.
 */
export function ContactForm() {
    const formRef = useRef<HTMLFormElement>(null);
    const firstFocusAtRef = useRef<number | null>(null);
    const [formValues, setFormValues] = useState<FormValues>(INITIAL_FORM_VALUES);
    const [errors, setErrors] = useState<FormErrors>(INITIAL_ERRORS);
    const [touched, setTouched] =
        useState<Record<keyof FormValues, boolean>>(INITIAL_TOUCHED);
    const [isSourceOther, setIsSourceOther] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    // Bots fill this; real visitors never see it. See `handleSubmit`.
    const [honeypot, setHoneypot] = useState("");
    const [statusMessage, setStatusMessage] = useState("");
    const [isError, setIsError] = useState(false);
    const [showStatus, setShowStatus] = useState(false);
    const [captchaError, setCaptchaError] = useState("");
    const [estimateSummary, setEstimateSummary] = useState<Record<string, unknown> | null>(null);
    // Set once the visitor arrives from a "free website review" CTA.
    const [reviewRequested, setReviewRequested] = useState(false);
    const estimator = estimatorFields(estimateSummary);
    // The last estimator summary written into Message, so a later run can
    // replace it without touching text the visitor typed.
    const autoMessageRef = useRef("");

    useEffect(() => {
        const applyEstimateSummary = (summary: Record<string, unknown> | null) => {
            if (!summary) return;
            setEstimateSummary(summary);
            const estimatorType = String(summary.websiteType ?? "");
            const projectType: ProjectType = estimatorType === "Landing Page"
                ? "Landing Page"
                : estimatorType === "Catalogue Website"
                  ? "Catalogue Web"
                : estimatorType === "E-Commerce"
                  ? "E-commerce"
                    : estimatorType === "Web Application"
                      ? "Web Application"
                      : "Multi-Page Web";
            const message = estimatorMessage(estimatorFields(summary));
            // Read before the ref moves on: the updater below runs later.
            const previousAutoMessage = autoMessageRef.current;
            setFormValues((current) => ({
                ...current,
                projectType,
                timeline: String(summary.timeline ?? current.timeline),
                // Never overwrite what the visitor wrote themselves; a summary
                // from an earlier run of the estimator may be replaced.
                message: !current.message.trim() || current.message === previousAutoMessage
                    ? message
                    : current.message,
            }));
            autoMessageRef.current = message;
            setErrors((current) => ({ ...current, projectType: "", message: "" }));
        };
        // The estimator may have handed off before this form mounted
        // (quiz finished on another page, then routed to /#contact).
        applyEstimateSummary(takePendingEstimateHandoff());
        const handleEstimateHandoff = () => {
            applyEstimateSummary(takePendingEstimateHandoff());
        };
        window.addEventListener(ESTIMATE_HANDOFF_EVENT, handleEstimateHandoff);
        return () => window.removeEventListener(ESTIMATE_HANDOFF_EVENT, handleEstimateHandoff);
    }, []);

    // Loaded here rather than in index.html so a visitor who never reaches the
    // contact section never pays for Google's script, and so the widget's
    // container already exists when api.js auto-renders `.g-recaptcha`.
    useEffect(() => {
        if (!RECAPTCHA_SITE_KEY || window.grecaptcha) {
            return undefined;
        }

        const script = document.createElement("script");
        script.src = "https://www.google.com/recaptcha/api.js";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);

        // Intentionally not removed on unmount: grecaptcha registers globals
        // that a second load would re-register, and the form can remount.
        return undefined;
    }, []);

    useEffect(() => {
        if (!showStatus) {
            return undefined;
        }

        const timer = setTimeout(() => setShowStatus(false), 4000);
        return () => clearTimeout(timer);
    }, [showStatus]);

    useEffect(() => {
        const handleProjectTypeSelect = (event: Event) => {
            const requestedType = (event as CustomEvent<{ projectType?: string }>)
                .detail?.projectType;

            if (
                !requestedType ||
                !PROJECT_TYPE_OPTIONS.some((option) => option === requestedType)
            ) {
                return;
            }

            const projectType = requestedType as ProjectType;
            setFormValues((current) => ({ ...current, projectType }));
            setErrors((current) => ({ ...current, projectType: "" }));
            setTouched((current) => ({ ...current, projectType: false }));
        };

        window.addEventListener(PROJECT_TYPE_SELECT_EVENT, handleProjectTypeSelect);
        return () => {
            window.removeEventListener(
                PROJECT_TYPE_SELECT_EVENT,
                handleProjectTypeSelect,
            );
        };
    }, []);

    useEffect(() => {
        const handleReviewRequest = () => {
            setReviewRequested(true);
            // Never overwrite something the visitor has already written.
            setFormValues((current) =>
                current.message.trim()
                    ? current
                    : { ...current, message: REVIEW_REQUEST_MESSAGE },
            );
            setErrors((current) => ({ ...current, message: "" }));
        };

        if (consumeReviewRequest()) handleReviewRequest();
        window.addEventListener(REVIEW_REQUEST_EVENT, handleReviewRequest);
        return () => window.removeEventListener(REVIEW_REQUEST_EVENT, handleReviewRequest);
    }, []);

    // "Request a call" (phone hero): start a message about arranging a call.
    useEffect(() => {
        const handleCallRequest = () => {
            setReviewRequested(false);
            // Never overwrite something the visitor has already written.
            setFormValues((current) =>
                current.message.trim()
                    ? current
                    : { ...current, message: CALL_REQUEST_MESSAGE },
            );
            setErrors((current) => ({ ...current, message: "" }));
        };

        window.addEventListener(CALL_REQUEST_EVENT, handleCallRequest);
        return () => window.removeEventListener(CALL_REQUEST_EVENT, handleCallRequest);
    }, []);

    const handleChange = (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        const { name, value } = event.target;
        const field = name as keyof FormValues;

        setFormValues((current) => ({ ...current, [field]: value }));

        if (touched[field]) {
            setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
        }
    };

    // Focus the free-text field as soon as it replaces the dropdown.
    useEffect(() => {
        if (isSourceOther) {
            document.getElementById("contact-source")?.focus();
        }
    }, [isSourceOther]);

    const handleSelectChange = (
        field: "projectType" | "budget" | "source",
        value: string,
    ) => {
        if (field === "source" && value === SOURCE_OTHER) {
            setIsSourceOther(true);
            setFormValues((current) => ({ ...current, source: "" }));
            return;
        }

        setFormValues((current) => ({ ...current, [field]: value }));

        if (touched[field]) {
            setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
        }
    };

    const handleBlur = (
        event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        const { name, value } = event.target;
        const field = name as keyof FormValues;

        setTouched((current) => ({ ...current, [field]: true }));
        setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
    };

    // Leaving the free-text field empty brings the dropdown back, so a
    // visitor who picked "Other" by mistake can still choose from the list.
    const handleSourceOtherBlur = (
        event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        if (!event.target.value.trim()) {
            setIsSourceOther(false);
            setFormValues((current) => ({ ...current, source: "" }));
        }
    };

    const resetForm = () => {
        setFormValues(INITIAL_FORM_VALUES);
        setIsSourceOther(false);
        setErrors(INITIAL_ERRORS);
        setTouched(INITIAL_TOUCHED);
        // Re-arm the fill-time trap for a second enquiry in the same session.
        // If the caret is still inside the form, restart the clock from now
        // rather than nulling it: refocusing an already-focused field fires
        // no focus event, so a null here would lock a real person out of
        // every later attempt once they had tripped a trap.
        firstFocusAtRef.current = formRef.current?.contains(document.activeElement)
            ? Date.now()
            : null;
        window.grecaptcha?.reset();
    };

    // Capture phase on the form, so every field feeds the trap without
    // FormField and FormSelect each needing an onFocus prop.
    const handleFormFocus = () => {
        firstFocusAtRef.current ??= Date.now();
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // A filled honeypot means a bot. Mirror the reset a person sees on
        // success without sending the email, tracking a lead or navigating,
        // so the submission looks accepted and reveals nothing.
        if (honeypot) {
            setHoneypot("");
            resetForm();
            return;
        }

        const nextErrors = validateForm(formValues);
        const hasErrors = Object.values(nextErrors).some(Boolean);

        setTouched({
            name: true,
            email: true,
            projectType: true,
            budget: true,
            timeline: true,
            source: true,
            message: true,
        });
        setErrors(nextErrors);

        if (hasErrors) {
            // No summary banner: each field shows its own message, and moving
            // focus to the first bad one is what announces the failure to a
            // keyboard or screen-reader user.
            const firstInvalid = FIELD_INPUT_IDS.find(
                ([field]) => nextErrors[field],
            );

            if (firstInvalid) {
                document.getElementById(firstInvalid[1])?.focus();
            }

            return;
        }

        // Only now, once the submission is otherwise valid, do the silent
        // traps run. Validation has to come first: a person who clicks Send
        // on an empty form has not focused anything, which would trip the
        // no-focus trap and reset the form without ever showing them why.
        // Running the traps last means they only ever swallow submissions
        // that would actually have been sent.
        //
        // A null `firstFocusAt` is its own signal, not a missing measurement:
        // there is no way to type a name, email and message without focusing
        // a field, so no focus at all means a script wrote the DOM. Measuring
        // from mount instead would let exactly that bot through by waiting.
        //
        // Nothing here is announced — no email, no lead tracked, no redirect,
        // and nothing in the UI that tells a script which check it tripped.
        const firstFocusAt = firstFocusAtRef.current;

        if (firstFocusAt === null || Date.now() - firstFocusAt < MIN_FILL_MS) {
            resetForm();
            return;
        }

        // Unlike the two traps above this one is visible: a person who simply
        // has not ticked the box must be told, not silently ignored.
        if (RECAPTCHA_SITE_KEY && !window.grecaptcha?.getResponse()) {
            setCaptchaError("Please confirm you are not a robot.");
            return;
        }

        setCaptchaError("");

        if (isSubmitting || !formRef.current) {
            return;
        }

        setIsSubmitting(true);

        try {
            await emailjs.sendForm(
                "service_2nd0eb8",
                "template_78ai7du",
                formRef.current,
                "OTcxOIk9MP9dFnPQG",
            );
            resetForm();
            // Track the lead before navigating: the event is queued on the
            // same gtag instance either way, but firing first keeps the
            // conversion independent of the route transition.
            trackSuccessfulEnquiry();
            window.scrollTo(0, 0);
            window.history.pushState({}, "", thankYouPage.path);
            window.dispatchEvent(new PopStateEvent("popstate"));
        } catch {
            // A spent token cannot be submitted twice, so the retry needs a
            // fresh tick of the box.
            window.grecaptcha?.reset();
            setStatusMessage("Something went wrong. Please try again shortly.");
            setIsError(true);
            setShowStatus(true);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form
            ref={formRef}
            className={styles.card}
            onSubmit={handleSubmit}
            onFocusCapture={handleFormFocus}
            noValidate
        >
            {/* Honeypot: rendered (so bots fill it) but hidden from sight,
                assistive technology and the tab order. */}
            <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="contact-company-website">Company website</label>
                <input
                    id="contact-company-website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                />
            </div>
            {/* Estimator hand-off: one named field per answer so the EmailJS
                template can label them, plus the raw payload as a fallback. */}
            <input type="hidden" name="estimatorWebsiteType" value={estimator.websiteType} />
            <input type="hidden" name="estimatorPages" value={estimator.pages} />
            <input type="hidden" name="estimatorFeatures" value={estimator.features} />
            <input type="hidden" name="estimatorStartingPoint" value={estimator.startingPoint} />
            <input type="hidden" name="estimatorEstimate" value={estimator.estimate} />
            <input type="hidden" name="estimatorRange" value={estimator.range} />
            <input type="hidden" name="estimatorRaw" value={estimateSummary ? JSON.stringify(estimateSummary) : ""} />
            {/* Landing-page attribution (see utils/attribution.js). Empty for
                visitors who did not arrive from a tagged link. */}
            <input type="hidden" name="gclid" value={LANDING_ATTRIBUTION.gclid} />
            <input type="hidden" name="utm_source" value={LANDING_ATTRIBUTION.utm_source} />
            <input type="hidden" name="utm_medium" value={LANDING_ATTRIBUTION.utm_medium} />
            <input type="hidden" name="utm_campaign" value={LANDING_ATTRIBUTION.utm_campaign} />
            <FormField
                id="contact-name"
                name="name"
                label="Name"
                placeholder="Your name"
                autoComplete="name"
                required
                value={formValues.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name ? errors.name : undefined}
            />

            <FormField
                id="contact-email"
                name="email"
                label="Email"
                type="email"
                placeholder="Your email"
                autoComplete="email"
                required
                value={formValues.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email ? errors.email : undefined}
            />

            <FormSelect
                id="contact-project-type"
                name="projectType"
                label="What do you need?"
                value={formValues.projectType}
                onChange={(value) => handleSelectChange("projectType", value)}
                options={PROJECT_TYPE_OPTIONS}
                placeholder="Select what you need"
                required
                error={touched.projectType ? errors.projectType : undefined}
            />

            <FormSelect
                id="contact-budget"
                name="budget"
                label="Budget"
                value={formValues.budget}
                onChange={(value) => handleSelectChange("budget", value)}
                options={BUDGET_OPTIONS}
                placeholder="Select your budget"
                required
                error={touched.budget ? errors.budget : undefined}
            />

            <FormField
                id="contact-timeline"
                name="timeline"
                label="When do you need it?"
                className={styles.noErrorSlot}
                placeholder="2–3 months, flexible, ASAP"
                value={formValues.timeline}
                onChange={handleChange}
                onBlur={handleBlur}
            />

            {/* Pairs with the timeline on laptop: two short, optional
                questions side by side before the message. */}
            {isSourceOther ? (
                <FormField
                    id="contact-source"
                    name="source"
                    label="How did you hear about us?"
                    className={styles.noErrorSlot}
                    placeholder="Tell us where"
                    value={formValues.source}
                    onChange={handleChange}
                    onBlur={handleSourceOtherBlur}
                />
            ) : (
                <FormSelect
                    id="contact-source"
                    name="source"
                    label="How did you hear about us?"
                    value={formValues.source}
                    onChange={(value) => handleSelectChange("source", value)}
                    options={SOURCE_OPTIONS}
                    placeholder="Select an option"
                />
            )}

            <FormField
                id="contact-message"
                name="message"
                label="Message"
                hint={reviewRequested ? REVIEW_FORM_NOTE : undefined}
                className={styles.fullWidth}
                placeholder="Tell us about your idea"
                multiline
                autoGrow
                required
                value={formValues.message}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.message ? errors.message : undefined}
            />

            {RECAPTCHA_SITE_KEY && (
                /* api.js finds this by class and renders the widget into it.
                   The hidden `g-recaptcha-response` field it injects sits
                   inside the form, so `emailjs.sendForm` serialises it along
                   with everything else — no extra wiring needed. */
                <div className={cn(styles.fullWidth, styles.captcha)}>
                    <div
                        className="g-recaptcha"
                        data-sitekey={RECAPTCHA_SITE_KEY}
                    />
                    {captchaError && (
                        <span
                            className={cn(styles.status, styles.statusError)}
                            role="alert"
                        >
                            {captchaError}
                        </span>
                    )}
                </div>
            )}

            <button type="submit" className={styles.submit} disabled={isSubmitting}>
                {isSubmitting ? "Sending…" : "Send"}
            </button>

            <p className={cn(styles.fullWidth, styles.privacyNotice)}>
                By submitting, you agree to our{" "}
                <a href="/privacy/">Privacy Policy</a>.
            </p>

            {showStatus && isError && (
                <span
                    className={cn(styles.status, styles.statusError)}
                    role="status"
                    aria-live="polite"
                >
                    {statusMessage}
                </span>
            )}

        </form>
    );
}
