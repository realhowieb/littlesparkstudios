export const CATALOG = [
  {
    amazonUrl: null,
    slug: "sades-world-abc", title: "Sade's World ABC",
    blurb: "Letters A to Z, each paired with a happy word and a big picture to color.",
    cover: "/books/sades-world-abc-cover.png", status: "Paperback available", ages: "2–6",
    details: ["26 alphabet coloring activities", "Friendly pictures and big letter outlines", "A Junior Artist Certificate"],
    previews: ["/books/abc-a.png", "/books/abc-b.png", "/books/abc-c.png"],
    previewLabels: ["Letter A", "Letter B", "Letter C"],
  },
  {
    amazonUrl: "https://www.amazon.com/dp/B0HTZCLHWB",
    slug: "sades-world-123", title: "Sade's World 123: Numbers & Counting",
    blurb: "Count, color and trace from 1 to 20 with friendly things to find on every page.",
    cover: "/books/sades-world-123-cover-v4.png", status: "Paperback available", ages: "3–6",
    details: ["20 number activities from 1 to 20", "Number tracing, counting circles and find-it pictures", "A Counting Star Certificate", "46 paperback pages with blank activity backs"],
    previews: ["/books/sades-world-123-page-1.png", "/books/sades-world-123-page-2.png", "/books/sades-world-123-page-3.png"],
    previewLabels: ["Number 1", "Number 2", "Number 3"],
  },
  {
    amazonUrl: "https://www.amazon.com/dp/B0HV1592J8",
    slug: "sades-world-colors", title: "Sade's World: Colors, Shapes & Affirmations",
    blurb: "Circles, stars and rainbows, plus kind words kids can say about themselves.",
    cover: "/books/sades-world-colors-cover-v2.png", status: "Paperback available", ages: "3–6",
    details: ["8 themed color activities", "8 shape activities with tracing and matching", "4 affirmation coloring and drawing activities", "A Color & Kindness Certificate", "46 paperback pages with blank activity backs"],
    previews: ["/books/colors-green.png", "/books/colors-shape.png", "/books/colors-creative.png"],
    previewLabels: ["Green: I am growing", "Shape tracing and matching", "I am creative"],
  },
] as const;
export const DIGITAL_PRICE = "$4.99";
export const BUNDLE_PRICE = "$9.99";
