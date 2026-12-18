import { ArrowRight, Heart } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface FavoritesViewProps {
  products: Product[];
  favorites: string[];
  onBack: () => void;
  onBrowseCatalog: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
  onOpenProduct: (id: string) => void;
}

export function FavoritesView({
  products,
  favorites,
  onBack,
  onBrowseCatalog,
  onToggleFavorite,
  onAddToCart,
  onOpenProduct,
}: FavoritesViewProps) {
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="animate-page-enter mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#6B4F3A] transition-colors hover:text-[#C96F4A]"
      >
        <ArrowRight className="h-4 w-4" />
        <span>العودة للرئيسية</span>
      </button>

      <div className="mb-10 border-b border-[#6B4F3A]/10 pb-6">
        <h1 className="font-display text-3xl font-extrabold text-[#2D2016] sm:text-4xl">
          قائمة المفضلة
        </h1>
        <p className="mt-2 text-sm text-[#6B4F3A] tabular-nums">
          {favoriteProducts.length} قطع محفوظة محلياً في متصفحك
        </p>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="mx-auto max-w-lg rounded-[28px] border border-[#6B4F3A]/12 bg-[#FFFDF9] p-10 text-center shadow-warm-card">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5E2D8] text-[#C96F4A]">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="font-display text-xl font-bold text-[#2D2016]">
            مفضلتك فارغة حالياً
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6B4F3A]">
            اضغط على رمز القلب على أي قطعة تعجبك حتى تحتفظ بها هنا وترجع لها بسهولة.
          </p>
          <button
            type="button"
            onClick={onBrowseCatalog}
            className="btn-3d btn-3d-terracotta mt-6 px-6 py-3 text-sm"
          >
            استكشف القطع
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}
