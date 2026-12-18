import { Heart, Plus } from 'lucide-react';
import { Product } from '../types';
import { formatIQD } from '../utils/storage';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  aspectClass?: string;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onOpenProduct,
  aspectClass = 'aspect-[4/5]',
}: ProductCardProps) {
  return (
    <article className="group shadow-warm-card hover:shadow-warm-hover relative flex flex-col overflow-hidden rounded-[22px] bg-[#FFFDF9] transition-all duration-300 hover:-translate-y-1">
      {/* Image Frame */}
      <div className={`relative w-full overflow-hidden bg-[#EFE6DA] ${aspectClass}`}>
        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className="block h-full w-full cursor-pointer text-right"
          aria-label={`عرض تفاصيل ${product.name}`}
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </button>

        {/* Favorite Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'أضف للمفضلة'}
          className={`absolute top-3 left-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 active:scale-90 ${
            isFavorite
              ? 'bg-[#C96F4A] text-white shadow-md'
              : 'bg-[#FFFDF9]/85 text-[#6B4F3A] hover:bg-[#FFFDF9] hover:text-[#C96F4A]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
        <div>
          <div className="mb-1.5 flex items-center gap-2 text-xs text-[#6B4F3A]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.room}</span>
          </div>
          <h3 className="font-display text-base font-bold leading-snug text-[#2D2016] sm:text-lg">
            <button
              type="button"
              onClick={() => onOpenProduct(product.id)}
              className="cursor-pointer text-right transition-colors hover:text-[#C96F4A]"
            >
              {product.name}
            </button>
          </h3>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="font-display text-base font-extrabold text-[#C96F4A] tabular-nums sm:text-lg">
            {formatIQD(product.price)}
          </span>

          <button
            type="button"
            onClick={() => onAddToCart(product.id)}
            className="btn-3d btn-3d-cream h-10 px-3.5 text-xs font-bold whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5 text-[#C96F4A]" />
            <span>أضف للسلة</span>
          </button>
        </div>
      </div>
    </article>
  );
}
