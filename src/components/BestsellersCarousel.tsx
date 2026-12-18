import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MouseEvent, useRef, useState } from 'react';
import { BESTSELLER_IDS } from '../data/catalog';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { ScrollReveal } from './ScrollReveal';

interface BestsellersCarouselProps {
  products: Product[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
  onOpenProduct: (id: string) => void;
}

export function BestsellersCarousel({
  products,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onOpenProduct,
}: BestsellersCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const bestsellers = BESTSELLER_IDS.map((id) =>
    products.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = 320;
    // In RTL, negative scrollLeft moves left (further items)
    el.scrollBy({
      left: direction === 'next' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;
    const dx = e.pageX - dragState.current.startX;
    if (Math.abs(dx) > 5) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  return (
    <section className="border-y border-[#6B4F3A]/10 bg-[#F3E8D9]/65 py-16 lg:py-22">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-medium text-[#C96F4A] sm:text-sm">
                اختيارات الزبائن المفضلة
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#2D2016] sm:text-4xl">
                الأكثر مبيعاً
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollByStep('prev')}
                aria-label="السابق"
                className="btn-3d btn-3d-cream h-10 w-10 rounded-full p-0"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep('next')}
                aria-label="التالي"
                className="btn-3d btn-3d-cream h-10 w-10 rounded-full p-0"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className={`no-scrollbar flex gap-5 overflow-x-auto pb-4 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {bestsellers.map((product) => (
            <div
              key={product.id}
              onClickCapture={(e) => {
                if (dragState.current.moved) {
                  e.stopPropagation();
                  e.preventDefault();
                }
              }}
              className="w-[260px] shrink-0 sm:w-[290px]"
            >
              <ProductCard
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onOpenProduct={onOpenProduct}
                aspectClass="aspect-[4/5]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
