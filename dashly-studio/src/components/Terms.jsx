import { SITE_EMAIL } from "../seo/siteMetadata.js";
import { InlineTextAction } from "./ui/InlineTextAction.jsx";
import "./Privacy.css";

export default function Terms() {
    return (
        <main className="privacy-container" id="main-content" tabIndex={-1}>
            <h1>Terms and Conditions</h1>
            <p>Last updated: 19 December 2026</p>

            <section>
                <h2>1. Who We Are</h2>
                <p>
                    Dashly Studio is the trading name of Daria Lysunets, a web
                    design and development business in Aberdeen, Scotland (“we”,
                    “us” or “our”).
                </p>
                <p>
                    These Terms apply to your use of this website (“Site”). Paid
                    work is governed by a separate proposal, quotation, contract
                    or other written agreement. If that agreement conflicts with
                    these Terms, the agreement takes priority.
                </p>
            </section>

            <section>
                <h2>2. Using the Site</h2>
                <p>You may use the Site for lawful purposes. You must not:</p>
                <ul>
                    <li>break the law or infringe anyone&rsquo;s rights;</li>
                    <li>
                        try to gain unauthorised access, introduce harmful code
                        or disrupt the Site;
                    </li>
                    <li>
                        impersonate anyone or send spam through our forms or
                        chat;
                    </li>
                    <li>
                        use automated tools to copy substantial parts of the
                        Site without our written permission. Ordinary search
                        engine indexing is allowed.
                    </li>
                </ul>
                <p>
                    We may restrict access where reasonably necessary to protect
                    the Site, our business or other users.
                </p>
            </section>

            <section>
                <h2>3. Content and Intellectual Property</h2>
                <p>
                    The Site&rsquo;s text, branding, design, code, images and
                    other content are owned by us or licensed to us. You may
                    view it, but you may not copy, republish, sell or reuse
                    substantial parts of it without permission, unless the law
                    allows it.
                </p>
                <p>
                    Client names, logos and materials shown in our portfolio may
                    belong to those clients or other third parties.
                </p>
                <p>
                    Materials you send us remain yours. You confirm you have the
                    right to share them, and you allow us to use them to respond
                    to you and provide any agreed services.
                </p>
            </section>

            <section>
                <h2>4. Estimates, Enquiries and Chat</h2>
                <ul>
                    <li>
                        Prices from the estimator or chat assistant are
                        estimates based on your choices. They are not quotations
                        or binding offers.
                    </li>
                    <li>
                        The chat assistant is automated and gives general
                        information. A chosen call day or time is a request, not
                        a confirmed booking.
                    </li>
                    <li>
                        Sending an enquiry does not create a contract. We may
                        decline any enquiry or project.
                    </li>
                    <li>
                        A price and scope become binding only when confirmed in
                        a written agreement.
                    </li>
                </ul>
            </section>

            <section>
                <h2>5. Free Website Review</h2>
                <p>
                    A free review does not oblige you to buy anything, and we
                    may decline a request. Only ask us to review a website you
                    own or are authorised to ask about. Our findings are a
                    general opinion, not a full technical, security,
                    accessibility or legal audit, and we do not guarantee
                    results.
                </p>
            </section>

            <section>
                <h2>6. Information and Availability</h2>
                <p>
                    Content on the Site is general information, not legal,
                    financial or other professional advice. Past projects and
                    testimonials do not guarantee the same results for you.
                </p>
                <p>
                    We may change, suspend or remove parts of the Site or our
                    services, and we do not guarantee that the Site will always
                    be available, accurate or error-free.
                </p>
                <p>
                    We do not control, and are not responsible for, third-party
                    websites and services that we link to or mention. Their own
                    terms apply.
                </p>
            </section>

            <section>
                <h2>7. Liability</h2>
                <p>
                    Nothing in these Terms excludes or limits liability that
                    cannot lawfully be excluded or limited, including for death
                    or personal injury caused by negligence, for fraud, or your
                    statutory rights as a consumer.
                </p>
                <p>
                    Subject to that, we are not responsible for losses caused by
                    the Site being unavailable, reliance on general information
                    on it, third-party services, misuse of the Site or events
                    outside our reasonable control, or for indirect or
                    consequential losses from your use of the Site.
                </p>
                <p>
                    Liability for paid work is set out in the project agreement.
                </p>
            </section>

            <section>
                <h2>8. Privacy and Cookies</h2>
                <p>
                    Our{" "}
                    <InlineTextAction href="/privacy/">
                        Privacy Policy
                    </InlineTextAction>{" "}
                    explains how we use personal information, cookies and
                    browser storage.
                </p>
            </section>

            <section>
                <h2>9. Changes and Governing Law</h2>
                <p>
                    We may update these Terms and will change the date above. If
                    part of them is unenforceable, the rest still applies.
                </p>
                <p>
                    Scots law governs these Terms, and the Scottish courts have
                    jurisdiction. This does not remove any mandatory rights you
                    have as a consumer, including any right to bring proceedings
                    where you live.
                </p>
            </section>

            <section>
                <h2>10. Contact Us</h2>
                <p>
                    Email: <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
                </p>
            </section>
        </main>
    );
}
