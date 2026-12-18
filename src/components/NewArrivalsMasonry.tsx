import { NEW_ARRIVAL_IDS } from '../data/catalog';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { ScrollReveal } from './ScrollReveal';

interface NewArrivalsMasonryProps {
  products: Product[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onViewAll: () => void;
}

const MASONRY_ASPECTS = [
  'aspect-[3/4]',
  'aspect-[4/4]',
  'aspect-[4/5]',
  'aspect-[4/3]',
  'aspect-[3/4]',
  'aspect-[5/4]',
  'aspect-[4/5]',
  'aspect-[3/4]',
  'aspect-[4/4]',
  'aspect-[4/5]',
];

export function NewArrivalsMasonry({
  products,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onOpenProduct,
  onViewAll,
}: NewArrivalsMasonryProps) {
  // Include any user-added custom products from /admin right at the top!
  const customProducts = products.filter((p) => p.isCustom);
  const curatedNewArrivals = NEW_ARRIVAL_IDS.map((id) =>
    products.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  const displayItems = [...customProducts, ...curatedNewArrivals];

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <ScrollReveal>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-medium text-[#7D8C6F] sm:text-sm">
              إصدارات الموسم الجديد
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#2D2016] sm:text-4xl">
              وصل حديثاً
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="btn-3d btn-3d-cream self-start px-5 py-2.5 text-sm sm:self-auto"
          >
            عرض كل المنتجات
          </button>
        </div>
      </ScrollReveal>

      {/* Editorial Staggered Masonry Columns */}
      <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {displayItems.map((product, idx) => (
          <div key={product.id} className="break-inside-avoid">
            <ScrollReveal delayMs={(idx % 3) * 70}>
              <ProductCard
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onOpenProduct={onOpenProduct}
                aspectClass={MASONRY_ASPECTS[idx % MASONRY_ASPECTS.length]}
              />
            </ScrollReveal>
          </div>
        ))}
      </div>
    </section>
  );
}
