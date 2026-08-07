import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PortfolioBrowser from "@/components/PortfolioBrowser";
import { person } from "@/content/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Editorial, campaign and beauty photography plus motion work by ${person.name}.`,
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title="The book"
        lede="Editorial, campaign and beauty, with motion work at the bottom. Filter by category, or open any frame full screen."
      />
      <section className="gutter" style={{ paddingBottom: "var(--section)" }}>
        <PortfolioBrowser />
      </section>
    </>
  );
}
