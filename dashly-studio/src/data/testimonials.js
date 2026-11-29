/**
 * Client testimonials shown between "How we make it work" and the FAQ.
 *
 * Quotes are copied verbatim from public reviews — do not edit the wording.
 * (Artem's closing "The product is PromptPlan if you want to take a look."
 * is left out.) `quote` is optional: a rating-only review
 * renders as stars and the reviewer's name.
 * `rating` is 1–5. `initial` is the avatar letter; it falls back to the first
 * letter of `name` when omitted. `source` names where the review was left.
 */
/** Public Reviews tab of the Dashly Studio profile on Google Maps. */
export const GOOGLE_REVIEWS_URL =
    "https://www.google.com/maps/place//data=!4m4!3m3!1s0xa262d3182405d2d7:0x6805d8d53d2f50ae!9m1!1b1";

export const TESTIMONIALS = [
    {
        id: "anastasiia-ponomarenko",
        rating: 5,
        quote: "I’m very happy with the website! Everything looks great and works well. Communication was easy, and all my requests were completed quickly. Thank you for the great work! I highly recommend!",
        name: "Anastasiia Ponomarenko",
        role: "Doctor",
        source: "Google review",
    },
    {
        id: "artem-lushchan",
        rating: 5,
        quote: "They built the website for my web business, and we’re really happy with the result, especially for such a fair price. High quality and fast.",
        name: "Artem Lushchan",
        source: "Google review",
    },
    {
        // TODO: Google review not posted yet — confirm it is live before deploy.
        id: "bill-clark",
        rating: 5,
        quote: "I needed some help with a small task and everything went really well. Easy to communicate with, quick to respond and really helpful throughout. Would definitely recommend!",
        name: "Bill Clark",
        source: "Google review",
    },
    {
        id: "tamila-oleynik",
        rating: 5,
        quote: "had a great experience, no issues at all. everything was handled well and the service was spot on",
        name: "Tamila Oleynik",
        source: "Google review",
    },
    {
        id: "dmitriy",
        rating: 5,
        quote: "Great service, everything went smoothly and quickly. Very satisfied with the experience. Highly recommend!",
        name: "Dmitriy",
        source: "Google review",
    },
    {
        id: "max-strus",
        rating: 5,
        quote: "Very happy with my new website, exactly what I was looking for",
        name: "Max Strus",
        source: "Google review",
    },
];
