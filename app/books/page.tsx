import type { Metadata } from "next";
import Section from "@/components/Section";
import SeriesShelf from "@/components/SeriesShelf";
import DigitalOffer from "@/components/DigitalOffer";
export const metadata: Metadata = { title: "Sade's World Books & Printables", description: "Explore ABC, Numbers & Counting, and Colors, Shapes & Affirmations. Look inside the books and try a free collection sampler.", alternates: { canonical: "/books" } };
export default function BooksPage() { return <Section eyebrow="The collection" title="A little world of learning" intro="Letters, numbers, colors and kind words—with Sade on every adventure."><SeriesShelf /><DigitalOffer /></Section>; }
