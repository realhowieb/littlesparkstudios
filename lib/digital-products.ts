export const DIGITAL_PRODUCTS = {
  abc: { title: "Sade's World ABC — Digital Edition", cents: 499, file: "Sades_World_ABC_Digital_Edition.pdf" },
  numbers: { title: "Sade's World 123: Numbers & Counting — Digital Edition", cents: 499, file: "Sades_World_123_Digital_Edition.pdf" },
  colors: { title: "Sade's World: Colors, Shapes & Affirmations — Digital Edition", cents: 499, file: "Sades_World_Colors_Digital_Edition.pdf" },
  bundle: { title: "Sade's World Three-Book Digital Collection", cents: 999, file: "Sades_World_Three_Book_Digital_Bundle.zip" },
} as const;
export type ProductId = keyof typeof DIGITAL_PRODUCTS;
export function productFor(id: unknown) { return typeof id === "string" && Object.hasOwn(DIGITAL_PRODUCTS, id) ? DIGITAL_PRODUCTS[id as ProductId] : null; }
