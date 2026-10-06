// Swap these placeholder URLs for the real retailer pages  one-line change each.
export const RETAILERS = [
  { name: "Amazon Kindle", short: "amazon", url: "#amazon-kindle-url" },
  { name: "Barnes & Noble", short: "b&n", url: "#barnes-and-noble-url" },
  { name: "Apple Books", short: "apple", url: "#apple-books-url" },
  { name: "Kobo", short: "kobo", url: "#kobo-url" },
  { name: "Google Play Books", short: "google play", url: "#google-play-books-url" },
] as const;

export const AMAZON_URL = "#amazon-kindle-url";

export const BOOK = {
  title: "Deliverance",
  subtitle: "The Pᵉlêyṭâh Principle",
  author: "David Leroy Goble",
  hebrew: "עַל־צֹר קִינָה",
  translit: "qîynâh Tsôr ʿal",
  gloss: "“for Tyrus a lamentation”",
  blurb:
    "A model for the ships of Tarshish to sail forth on the currents of Havilah, The Great Circle Oceanic Gyre, on a three-year round-trip voyage westward to the isles afar off.",
};

export const WORD_PAIRS = [
  {
    hebrew: "אֶל",
    translit: "ʼel",
    meaning: "to",
    native: "el",
    nativeLang: "Lakota",
    nativeMeaning: "to",
  },
  {
    hebrew: "אֶל",
    translit: "ʼel",
    meaning: "at",
    native: "el",
    nativeLang: "Lakota",
    nativeMeaning: "at",
  },
  {
    hebrew: "אֶל",
    translit: "ʼel",
    meaning: "on",
    native: "el",
    nativeLang: "Lakota",
    nativeMeaning: "on",
  },
  {
    hebrew: "אֶל",
    translit: "ʼel",
    meaning: "in",
    native: "el",
    nativeLang: "Lakota",
    nativeMeaning: "in",
  },
  {
    hebrew: "אֶל",
    translit: "ʼel",
    meaning: "into",
    native: "el",
    nativeLang: "Lakota",
    nativeMeaning: "into",
  },
  {
    hebrew: "אֶל",
    translit: "ʼel",
    meaning: "unto",
    native: "el",
    nativeLang: "Lakota",
    nativeMeaning: "unto",
  },
];

export const REVIEWS = [
  {
    quote:
      "Placeholder endorsement  a meticulous, patient piece of linguistic detective work that refuses to let an inconvenient pattern go unexamined.",
    name: "Reviewer Name",
    role: "Placeholder  client to supply",
    stars: 5,
  },
  {
    quote:
      "Placeholder endorsement  reads like an ocean chart unrolled across three thousand years. The current maps alone are worth the price.",
    name: "Reviewer Name",
    role: "Placeholder  client to supply",
    stars: 5,
  },
  {
    quote:
      "Placeholder endorsement  rigorous with its sources and generous with its wonder. I finished it and immediately started again.",
    name: "Reviewer Name",
    role: "Placeholder  client to supply",
    stars: 4,
  },
];

export const FAQS = [
  {
    q: "What is the Pᵉlêyṭâh Principle?",
    a: "Placeholder answer  pᵉlêyṭâh is the Hebrew word for a remnant that escapes. The book argues that such a remnant carried its language westward along the ocean gyre, leaving traces in Siouan place names and speech.",
  },
  {
    q: "Is this a work of history, linguistics, or theology?",
    a: "Placeholder answer  all three. The research method is linguistic, the evidence is geographic and archaeological, and the framing draws on biblical texts concerning Tarshish, Tyre and the isles afar off.",
  },
  {
    q: "Where can I buy the book?",
    a: "Placeholder answer  Deliverance is available on Amazon Kindle, Barnes & Noble, Apple Books, Kobo and Google Play Books. Retailer links appear throughout this site.",
  },
  {
    q: "Which formats are available?",
    a: "Placeholder answer  ebook editions are available now across all major stores; paperback availability and shipping details are to be confirmed by the publisher.",
  },
  {
    q: "Can the author speak to my group or podcast?",
    a: "Placeholder answer  yes. Use the contact form and include your dates, audience and format; the author responds to most enquiries within a few days.",
  },
  {
    q: "Are the sources and word lists documented?",
    a: "Placeholder answer  the book includes full citation of lexicons, chart sources and place-name registers so readers can retrace every comparison themselves.",
  },
];

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About the Author", to: "/about-the-author" },
  { label: "About the Book", to: "/about-the-book" },
  { label: "Contact", to: "/contact" },
  { label: "FAQs", to: "/faqs" },
] as const;
