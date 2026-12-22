/**
 * The case study pages under /work/ are built but not published yet. While
 * false they have no route, prerendered file or public images, and links that
 * would open one go to the live client website instead.
 */
export const CASE_STUDY_PAGES_ENABLED = false;

/** Where SoWhite links point: its case study, or the live store. */
export const SOWHITE_HREF = CASE_STUDY_PAGES_ENABLED
    ? "/work/sowhite/"
    : "https://sowhite.com.ua/";

/**
 * Shared project content used by the interactive work section and the
 * post-build static fallback. Keep wording and links here so both renderers
 * always describe the same work.
 */
export const PROJECT_METADATA = [
    {
        id: "sowhite",
        title: "E-commerce Store",
        description: "Online store for SoWhite, an oral-care brand.",
        mobileDescription: "Online store for the SoWhite brand.",
        imageAlt: "SoWhite oral-care online store on desktop, tablet and phone screens",
        assetBase: "sowhite-store-collage-en",
        width: 1616,
        height: 942,
        href: SOWHITE_HREF,
    },
    {
        id: "private-practice",
        title: "Private Practice",
        description: "Personal website for a private doctor.",
        mobileDescription: "Personal website for a private doctor.",
        imageAlt: "Custom responsive website for a private healthcare professional displayed on a tablet",
        assetBase: "private-doc-work",
        width: 1260,
        height: 760,
        // English version of the site.
        href: "https://anastasiiaponomarenko.com/en/",
    },
    {
        id: "for-people",
        title: "Healthcare Platform",
        description: "Custom healthcare website with a tailored CMS.",
        mobileDescription: "Custom healthcare website with tailored CMS.",
        imageAlt: "Safe Health medical centre website on tablets and phones, showing health screening and vacancies pages",
        assetBase: "forpeople-work",
        width: 1616,
        height: 973,
        href: "https://forpeople.com.ua/",
    },
    {
        id: "digital-cv",
        title: "Digital CV",
        description: "Interactive personal portfolio website.",
        imageAlt: "Daria Lysunets’ personal portfolio website on a tablet held against a dark blue background",
        assetBase: "cv-web-work",
        width: 630,
        height: 380,
        href: "https://darialysunets.com/",
    },
];
