import { cn } from "@/utils/cn";

import { ContactForm } from "./ContactForm";
import styles from "./Contact.module.css";

/**
 * "Have a project in mind?" — copy on the left, the lead-capture form on the
 * right. Two-column at rest on desktop, the form drops below the copy on
 * narrow viewports (see `.container` in Contact.module.css).
 */
export default function Contact() {
    return (
        <section
            id="contact"
            className={styles.root}
            aria-labelledby="contact-heading"
        >
            <div className={styles.container}>
                <header className={styles.intro}>
                    <h2 id="contact-heading" className={styles.heading}>
                        <span className={styles.headingLine}>Have a project</span>{" "}
                        <span className={cn(styles.headingLine, styles.headingAccent)}>
                         in mind?
                        </span>
                    </h2>
                    <p className={styles.body}>
                        We&rsquo;d love to hear about your idea.{" "}
                        <span className={styles.bodySentence}>
                            Fill out the form and we&rsquo;ll get back to you{" "}
                            <span className={styles.bodyPhrase}>
                                within one business day.
                            </span>
                        </span>
                    </p>
                </header>

                <ContactForm />
            </div>
        </section>
    );
}
