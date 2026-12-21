import { SITE_EMAIL } from "../seo/siteMetadata.js";
import { useCookieConsent } from "../context/useCookieConsent.js";
import { InlineTextAction } from "./ui/InlineTextAction.jsx";
import "./Privacy.css";

export default function Privacy() {
    const { openPreferences } = useCookieConsent();

    return (
        <main className="privacy-container" id="main-content" tabIndex={-1}>
            <h1>Privacy Policy</h1>
            <p>Last updated: 19 December 2026</p>

            <section>
                <h2>1. Who We Are</h2>
                <p>
                    Dashly Studio is the trading name of Daria Lysunets, a web
                    design and development business in Aberdeen, Scotland. Daria
                    Lysunets, trading as Dashly Studio, is the data controller
                    for the personal information described here.
                </p>
                <p>
                    Contact us about your information at{" "}
                    <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
                </p>
            </section>

            <section>
                <h2>2. What We Collect</h2>
                <p>
                    <strong>Information you give us</strong> through our forms,
                    price estimator, chat, email or while we work together:
                </p>
                <ul>
                    <li>your name and contact details;</li>
                    <li>
                        your business, website and project details, including
                        budget and timeline;
                    </li>
                    <li>how you heard about us;</li>
                    <li>your messages and anything you attach or link to.</li>
                </ul>
                <p>
                    <strong>Information collected automatically:</strong> your
                    IP address and basic browser and device details, which our
                    hosting and chat providers receive when you visit. If you
                    allow analytics or advertising, we also collect information
                    about the pages you view and how you use the website.
                </p>
                <p>
                    <strong>Campaign tags:</strong> if you arrive from an advert
                    or tagged link, the tags in that address are sent to us with
                    your contact form, whatever your cookie choice. They are not
                    stored in your browser.
                </p>
                <p>
                    You do not have to give us any information, but without the
                    required form fields we cannot reply through that form.
                    Please do not send sensitive information, such as health or
                    bank details.
                </p>
            </section>

            <section>
                <h2>3. Why We Use It and Our Lawful Bases</h2>
                <ul>
                    <li>
                        <strong>
                            Replying to an enquiry, preparing an estimate or
                            proposal, and doing agreed work:
                        </strong>{" "}
                        steps before a contract and performance of a contract.
                        If you contact us for an organisation, our legitimate
                        interests.
                    </li>
                    <li>
                        <strong>
                            Answering other messages, keeping the website and
                            chat secure, preventing spam, improving the chat,
                            checking which adverts lead to enquiries, keeping
                            business records and handling legal claims:
                        </strong>{" "}
                        our legitimate interests in running, protecting and
                        improving our business.
                    </li>
                    <li>
                        <strong>
                            Tax and accounting records, lawful requests and
                            complaints:
                        </strong>{" "}
                        legal obligation.
                    </li>
                    <li>
                        <strong>Analytics and advertising technologies:</strong>{" "}
                        your consent, which you can withdraw at any time.
                    </li>
                </ul>
                <p>
                    We do not sell your information or make decisions about you
                    by automated means alone that have legal or similarly
                    significant effects.
                </p>
            </section>

            <section>
                <h2>4. Chat Assistant</h2>
                <p>
                    The assistant on our website and in our Instagram messages
                    is automated. It follows set rules and does not use
                    artificial intelligence.
                </p>
                <ul>
                    <li>
                        If you leave an enquiry, we collect your name, email
                        address, message and any estimate choices, plus your
                        website address for a website review, or your chosen
                        days and times for a call.
                    </li>
                    <li>
                        On the website we also record which page you sent the
                        enquiry from.
                    </li>
                    <li>
                        On Instagram we do not store your username or ID, only a
                        coded version of your ID so we can continue the
                        conversation and delete your enquiry if you ask.
                    </li>
                    <li>
                        To prevent spam we keep coded versions of your IP
                        address and enquiry. Coded information is still personal
                        information.
                    </li>
                    <li>
                        We count which chat steps are used. These counts do not
                        identify you.
                    </li>
                </ul>
                <p>
                    Instagram messages are delivered by Meta under its own
                    privacy policy. You can ask us to delete your chat details
                    by emailing us or typing DELETE MY DATA in the chat. On the
                    website, do this before you leave the page.
                </p>
            </section>

            <section>
                <h2>5. Cookies and Browser Storage</h2>
                <p>
                    <strong>
                        Needed for the website or for something you ask for:
                    </strong>
                </p>
                <ul>
                    <li>
                        your cookie choice, kept until you change or clear it;
                    </li>
                    <li>
                        a random code that lets you return to a chat, used for
                        up to 24 hours;
                    </li>
                    <li>
                        a temporary note that you asked for a website review,
                        while you move to the form.
                    </li>
                </ul>
                <p>
                    <strong>Only if you allow analytics:</strong>
                </p>
                <ul>
                    <li>
                        Google Analytics cookies, to measure how the website is
                        used: up to 2 years;
                    </li>
                    <li>
                        Microsoft Clarity cookies, for heatmaps and session
                        replays of how visitors click and scroll: up to 1 year.
                        Microsoft may also set cookies on its own domains;
                    </li>
                    <li>
                        a temporary record of the blog article that led you to
                        an enquiry: up to 30 minutes.
                    </li>
                </ul>
                <p>
                    <strong>Only if you allow advertising:</strong>
                </p>
                <ul>
                    <li>
                        Meta Pixel and Google advertising cookies, to measure
                        our adverts and show relevant ones: up to 90 days. Meta
                        may link this activity to your Meta account and may be a
                        joint controller with us for collecting it.
                    </li>
                </ul>
                <p>
                    Analytics and advertising are off until you allow them. We
                    never send the contents of your enquiry to Meta. You can
                    change your choice at any time in{" "}
                    <InlineTextAction
                        as="button"
                        onClick={openPreferences}
                        type="button"
                    >
                        Cookie Settings
                    </InlineTextAction>
                    , or delete cookies in your browser.
                </p>
            </section>

            <section>
                <h2>6. Who We Share It With</h2>
                <ul>
                    <li>
                        <strong>GitHub Pages:</strong> website hosting.
                    </li>
                    <li>
                        <strong>EmailJS and Zoho:</strong> delivering and
                        keeping enquiries and email.
                    </li>
                    <li>
                        <strong>Cloudflare:</strong> running the chat and
                        storing chat enquiries.
                    </li>
                    <li>
                        <strong>Telegram:</strong> alerting us to new chat
                        enquiries with a reference number and project details,
                        not your name, email address or message.
                    </li>
                    <li>
                        <strong>Google and Microsoft:</strong> analytics and
                        advertising measurement, with your consent.
                    </li>
                    <li>
                        <strong>Meta:</strong> Instagram messages, and
                        advertising measurement with your consent.
                    </li>
                </ul>
                <p>
                    Where necessary, we also share information with our
                    accountants, legal advisers, insurers or project
                    collaborators, with authorities where the law requires, or
                    with a buyer if the business is transferred.
                </p>
            </section>

            <section>
                <h2>7. Transfers Outside the UK</h2>
                <p>
                    Some of these providers process information outside the
                    United Kingdom, including in the United States. Such
                    transfers rely on a safeguard permitted by UK law, such as
                    UK adequacy regulations (including the UK Extension to the
                    EU-US Data Privacy Framework), the International Data
                    Transfer Agreement, or standard contractual clauses with the
                    UK Addendum. Email us for details or a copy.
                </p>
            </section>

            <section>
                <h2>8. How Long We Keep It</h2>
                <ul>
                    <li>
                        Enquiries that do not become projects: up to 12 months
                        after our last contact. Chat enquiries in the chat
                        system: up to 12 months.
                    </li>
                    <li>
                        Client, project, accounting and complaint records: up to
                        6 years.
                    </li>
                    <li>
                        Chat conversations: up to 24 hours after your last
                        message. Spam-prevention codes: about two days.
                        Technical logs: a few days.
                    </li>
                    <li>
                        Google Analytics data: up to 14 months. Microsoft
                        Clarity recordings: generally 30 days, and up to 9
                        months for some.
                    </li>
                    <li>
                        Meta, Google Ads and EmailJS: according to their own
                        retention policies.
                    </li>
                </ul>
                <p>
                    We may keep information longer if the law requires it or we
                    need it for a legal claim.
                </p>
            </section>

            <section>
                <h2>9. Your Rights</h2>
                <p>
                    <strong>
                        You can object at any time to our use of your
                        information based on legitimate interests, and to direct
                        marketing.
                    </strong>
                </p>
                <p>Depending on the circumstances, you can also ask us to:</p>
                <ul>
                    <li>give you a copy of your information;</li>
                    <li>correct or delete it;</li>
                    <li>restrict how we use it;</li>
                    <li>
                        give it to you or another provider in a portable format.
                    </li>
                </ul>
                <p>
                    Email us to use these rights. We may need to confirm your
                    identity.
                </p>
            </section>

            <section>
                <h2>10. Complaints</h2>
                <p>
                    Email us with the subject &ldquo;Data protection
                    complaint&rdquo;. We will acknowledge it within 30 days,
                    look into it without undue delay and tell you the outcome.
                </p>
                <p>
                    You can also complain to the UK data protection regulator,
                    the Information Commission (ICO).
                </p>
            </section>

            <section>
                <h2>11. Changes to This Policy</h2>
                <p>
                    We will post changes here and update the date above. We will
                    tell you about significant changes where appropriate.
                </p>
            </section>
        </main>
    );
}
