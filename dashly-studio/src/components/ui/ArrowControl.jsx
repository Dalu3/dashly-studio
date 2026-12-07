import arrowIcon from "../../assets/arrow.svg";
import styles from "./ArrowControl.module.css";

export function ArrowControl({ className = "", variant = "subtle" }) {
    const variantClass = variant === "accent" ? styles.accent : "";

    return (
        <span className={`${styles.root} ${variantClass} ${className}`} aria-hidden="true">
            <img src={arrowIcon} alt="" width="1080" height="1350" />
        </span>
    );
}
