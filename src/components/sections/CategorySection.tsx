import { productCategories } from "@/data/categories";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryCard } from "@/components/cards/CategoryCard";

const CATEGORY_LAYOUT: Array<{ spanClass: string; horizontal: boolean }> = [
  { spanClass: "lg:col-span-7", horizontal: true },
  { spanClass: "lg:col-span-5", horizontal: false },
  { spanClass: "lg:col-span-5", horizontal: false },
  { spanClass: "lg:col-span-7", horizontal: true },
  { spanClass: "lg:col-span-6", horizontal: false },
  { spanClass: "lg:col-span-6", horizontal: false },
];

export function CategorySection() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-t border-[var(--color-border)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="categories-heading">
          <SectionHeading
            eyebrow="Hardware Categories"
            title="Systems & accessories matched to how you work and play."
            description="Browse our core computer and peripheral categories. Reach out directly by WhatsApp or phone to discuss specifications, availability and recommendations—no online cart required."
            align="split"
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {productCategories.map((category, idx) => {
            const layout = CATEGORY_LAYOUT[idx] ?? {
              spanClass: "lg:col-span-6",
              horizontal: false,
            };
            return (
              <CategoryCard
                key={category.id}
                category={category}
                spanClass={layout.spanClass}
                horizontal={layout.horizontal}
                delay={Math.min(idx * 0.04, 0.16)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
