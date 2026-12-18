import { ArrowRight, Check, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types';
import { formatIQD } from '../utils/storage';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  favorites: string[];
  isFavorite: boolean;
  onBack: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string, quantity: number) => void;
  onOpenProduct: (id: string) => void;
}

export function ProductDetailView({
  product,
  allProducts,
  favorites,
  isFavorite,
  onBack,
  onToggleFavorite,
  onAddToCart,
  onOpenProduct,
}: ProductDetailViewProps) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    onAddToCart(product.id, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="animate-page-enter mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Breadcrumb Back */}
      <button
        type="button"
        onClick={onBack}
        className="mb-8 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#6B4F3A] transition-colors hover:text-[#C96F4A]"
      >
        <ArrowRight className="h-4 w-4" />
        <span>العودة للتسوق</span>
      </button>

      {/* Main Contiguous Purchase Module */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Large Product Image */}
        <div className="lg:col-span-7">
          <div className="shadow-warm-card overflow-hidden rounded-[28px] bg-[#EFE6DA]">
            <ResilientImage
              src={product.image}
              alt={product.name}
              loading="eager"
              className="aspect-[4/4] w-full object-cover sm:aspect-[5/4]"
            />
          </div>
        </div>

        {/* Product Details & Buy Controls */}
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <div className="rounded-[28px] border border-[#6B4F3A]/10 bg-[#FFFDF9] p-6 shadow-warm-card sm:p-8">
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#7D8C6F] sm:text-sm">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.room}</span>
            </div>

            <h1 className="font-display text-2xl font-extrabold leading-snug text-[#2D2016] sm:text-3xl">
              {product.name}
            </h1>

            <p className="mt-4 font-display text-2xl font-extrabold text-[#C96F4A] tabular-nums sm:text-3xl">
              {formatIQD(product.price)}
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#6B4F3A]">
              {product.description}
            </p>

            <div className="mt-6 space-y-2 border-y border-[#6B4F3A]/10 py-4 text-sm text-[#6B4F3A]">
              <div className="flex items-center justify-between">
                <span>الخامة</span>
                <span className="font-bold text-[#2D2016]">{product.material}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>المكان المناسب</span>
                <span className="font-bold text-[#2D2016]">{product.room}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>التوفر</span>
                <span className="font-bold text-[#7D8C6F]">متوفر للطلب التجريبي</span>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex h-12 items-center justify-between rounded-2xl border border-[#6B4F3A]/15 bg-[#FAF3EA] px-3 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="إنقاص الكمية"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-[#2D2016] transition-colors hover:bg-[#EFE4D5]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-display text-base font-bold text-[#2D2016] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="زيادة الكمية"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-[#2D2016] transition-colors hover:bg-[#EFE4D5]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="btn-3d btn-3d-terracotta h-12 flex-1 px-6 text-base"
              >
                {justAdded ? (
                  <>
                    <Check className="h-5 w-5" />
                    <span>تمت الإضافة للسلة</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-5 w-5" />
                    <span>أضف للسلة</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-label={isFavorite ? 'إزالة من المفضلة' : 'أضف للمفضلة'}
                className={`btn-3d btn-3d-cream h-12 w-12 shrink-0 p-0 ${
                  isFavorite ? '!border-[#C96F4A] !text-[#C96F4A]' : ''
                }`}
              >
                <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-[#6B4F3A]/10 pt-12">
          <h2 className="mb-8 font-display text-2xl font-extrabold text-[#2D2016]">
            قطع مشابهة من {product.category}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={(id) => onAddToCart(id, 1)}
                onOpenProduct={onOpenProduct}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
