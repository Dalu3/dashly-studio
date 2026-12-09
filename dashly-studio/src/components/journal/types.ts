/** Shapes of the journal content in `src/data/journal.js`. */

export type CoverTone = "accent" | "ink" | "paper";

export type ArticleBlock =
    | { type: "p"; text: string }
    | { type: "h3"; text: string }
    | { type: "list"; ordered?: boolean; items: string[]; children?: Record<number, string[]> }
    | { type: "quote"; text: string }
    | { type: "image"; tone: CoverTone; caption: string }
    | { type: "code"; language: string; code: string }
    | { type: "note"; text: string }
    | { type: "table"; head: string[]; rows: string[][]; columnLayout?: "balanced" | "label-wide" | "description" }
    | { type: "links"; label: string; items: { label: string; href: string }[] };

export interface ArticleSection {
    heading: string;
    blocks: ArticleBlock[];
}

export interface ArticleCoverData {
    tone: CoverTone;
    /** Future real artwork. When set it replaces the placeholder tone. */
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
}

export interface JournalArticle {
    slug: string;
    /** When true the article is kept in the data but not published anywhere. */
    hidden?: boolean;
    title: string;
    /** Search title; the full editorial title remains the visible H1. */
    seoTitle?: string;
    /** Short card copy. */
    excerpt: string;
    /** Longer copy for the featured card. */
    listingExcerpt: string;
    seoDescription: string;
    category: string;
    /** ISO date, YYYY-MM-DD. */
    publishedAt: string;
    updatedAt: string;
    readingMinutes: number;
    cover: ArticleCoverData;
    intro: string;
    /** The key takeaways box is hidden when this is empty. */
    takeaways: string[];
    /** Blocks between the intro and the first heading. */
    lead?: ArticleBlock[];
    sections: ArticleSection[];
    /** Optional per-article override of the shared inline CTA. */
    cta?: InlineCta;
}

export interface InlineCta {
    title: string;
    text: string;
    label: string;
    href: string;
}

export interface JournalCategory {
    id: string;
    label: string;
    /** Banner title when the topic is selected. */
    heading: string;
    /** Banner copy when the topic is selected. */
    description: string;
}
