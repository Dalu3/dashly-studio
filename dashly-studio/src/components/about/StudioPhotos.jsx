import portrait from "../../assets/founder/daria-lysunets-about-109.webp";
import detail from "../../assets/founder/daria-lysunets-about-111.webp";
import desk from "../../assets/founder/daria-lysunets-about-102.webp";
import working from "../../assets/founder/daria-lysunets-about-107.webp";
import founder from "../../assets/founder/daria-lysunets-about-105.webp";
import styles from "./StudioPhotos.module.css";

const PHOTOS = [
    { src: portrait, alt: "Daria at her desk with a laptop", width: 800, height: 1200 },
    { src: detail, alt: "A close-up of Daria’s hands on the keyboard", width: 1200, height: 800 },
    { src: desk, alt: "Daria working at a white desk", width: 800, height: 1200 },
    { src: working, alt: "Daria focused on her laptop", width: 1200, height: 800 },
    { src: founder, alt: "Daria looking towards the camera from her workspace", width: 800, height: 1200 },
];

export default function StudioPhotos() {
    return (
        <div className={styles.gallery} role="region" aria-label="Behind the scenes at Dashly Studio" tabIndex={0}>
            <ul className={styles.photos}>
                {PHOTOS.map(({ src, alt, width, height }) => (
                    <li className={styles.frame} key={src}>
                        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                    </li>
                ))}
            </ul>
        </div>
    );
}
