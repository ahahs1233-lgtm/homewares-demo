import { ArrowLeft } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { CategoryName, Product } from '../types';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

interface CategorySectionProps {
  products: Product[];
  onSelectCategory: (category: CategoryName) => void;
}

export function CategorySection({
  products,
  onSelectCategory,
}: CategorySectionProps) {
  const getProductById = (id: string) =>
    products.find((p) => p.id === id);

  return (
    <section
      id="categories-section"
      className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <ScrollReveal>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-medium text-[#7D8C6F] sm:text-sm">
              تشكيلات منتقاة بعناية
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#2D2016] sm:text-4xl">
              تسوق حسب القسم
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6B4F3A] sm:text-base">
            خمسة أقسام رئيسية تجمع بين الفخار الدافئ، البورسلين الأنيق، والكتان الطبيعي لتفاصيل بيت متكاملة.
          </p>
        </div>
      </ScrollReveal>

      {/* Editorial Asymmetric 5-Category Showcase */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {CATEGORIES.map((cat, idx) => {
          const cover = getProductById(cat.coverProductId);
          const count = products.filter((p) => p.category === cat.name).length;
          const spanClass =
            idx === 0
              ? 'lg:col-span-6 lg:row-span-2 min-h-[340px] lg:min-h-[460px]'
              : idx === 1 || idx === 2
              ? 'lg:col-span-3 min-h-[220px]'
              : 'lg:col-span-3 min-h-[220px]';

          return (
            <ScrollReveal
              key={cat.name}
              delayMs={idx * 65}
              className={spanClass}
            >
              <button
                type="button"
                onClick={() => onSelectCategory(cat.name)}
                style={{ backgroundColor: cat.tone }}
                className="group shadow-warm-card hover:shadow-warm-hover relative flex h-full min-h-[inherit] w-full cursor-pointer flex-col justify-end overflow-hidden rounded-[26px] text-right transition-all duration-300 hover:-translate-y-1"
              >
                {cover && (
                  <ResilientImage
                    src={cover.image}
                    alt={cat.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#2D2016]/85 via-[#2D2016]/25 to-transparent transition-opacity duration-300 group-hover:from-[#2D2016]/90"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="mb-1 text-xs font-medium text-[#FAF3EA]/80 tabular-nums">
                      {count} قطع متوفرة
                    </p>
                    <h3 className="font-display text-xl font-extrabold text-[#FFFDF9] sm:text-2xl">
                      {cat.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#FAF3EA]/85 sm:text-sm">
                      {cat.subtitle}
                    </p>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#2D2016] shadow-md transition-transform duration-300 group-hover:-translate-x-1 group-hover:bg-[#C96F4A] group-hover:text-white">
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
