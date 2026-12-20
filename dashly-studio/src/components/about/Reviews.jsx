import { TestimonialCards } from "../testimonials/Testimonials.jsx";
import styles from "./Reviews.module.css";

/** The same client review carousel used on the home page. */
export default function Reviews() {
    return (
        <div className={styles.row}>
            <TestimonialCards />
        </div>
    );
}
