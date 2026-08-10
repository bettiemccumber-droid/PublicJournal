import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore thoroughly tested product recommendations with detailed reviews and ratings.",
};

/**
 * Product catalog with spotlight hero and staggered grid layouts.
 */
export default function ProductsPage() {
  const [featured, ...rest] = products;

  return (
    <>
      <PageHeader
        variant="default"
        title="Product Reviews"
        description="Every product we recommend has been hands-on tested. No sponsored rankings — just honest verdicts."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {featured && (
          <div className="mb-14">
            <SectionHeading
              eyebrow="Top Rated"
              title="Editor's Choice"
              description={featured.tagline}
            />
            <div className="max-w-3xl">
              <ProductCard product={featured} variant="spotlight" />
            </div>
          </div>
        )}

        <SectionHeading
          eyebrow="Full Catalog"
          title="All Reviews"
          description="Browse our complete library of tested products."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              variant="default"
              index={index}
            />
          ))}
        </div>
      </div>
    </>
  );
}
