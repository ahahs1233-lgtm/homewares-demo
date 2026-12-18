import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORIES, ROOMS } from '../data/catalog';
import { CategoryName, Product, RoomName } from '../types';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  products: Product[];
  initialCategory?: CategoryName;
  initialRoom?: RoomName;
  favorites: string[];
  onBack: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
  onOpenProduct: (id: string) => void;
}

export function CatalogView({
  products,
  initialCategory,
  initialRoom,
  favorites,
  onBack,
  onToggleFavorite,
  onAddToCart,
  onOpenProduct,
}: CatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryName | 'الكل'>(
    initialCategory ?? 'الكل'
  );
  const [selectedRoom, setSelectedRoom] = useState<RoomName | 'الكل'>(
    initialRoom ?? 'الكل'
  );
  const [sortOrder, setSortOrder] = useState<'default' | 'asc' | 'desc'>('default');

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const catOk = selectedCategory === 'الكل' || p.category === selectedCategory;
      const roomOk = selectedRoom === 'الكل' || p.room === selectedRoom;
      return catOk && roomOk;
    });

    if (sortOrder === 'asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, selectedRoom, sortOrder]);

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

      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#6B4F3A]/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#2D2016] sm:text-4xl">
            {selectedCategory !== 'الكل'
              ? selectedCategory
              : selectedRoom !== 'الكل'
              ? `قطع ${selectedRoom}`
              : 'كل منتجات ديار'}
          </h1>
          <p className="mt-2 text-sm text-[#6B4F3A] tabular-nums">
            عرض {filtered.length} قطعة منزلية
          </p>
        </div>

        {/* Sort Control */}
        <div className="flex items-center gap-2">
          <label htmlFor="catalog-sort" className="text-xs font-medium text-[#6B4F3A]">
            الترتيب:
          </label>
          <select
            id="catalog-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'default' | 'asc' | 'desc')}
            className="rounded-xl border border-[#6B4F3A]/15 bg-[#FFFDF9] px-3 py-2 text-sm font-medium text-[#2D2016] focus:border-[#C96F4A] focus:outline-none"
          >
            <option value="default">المختارة</option>
            <option value="asc">الأقل سعراً</option>
            <option value="desc">الأعلى سعراً</option>
          </select>
        </div>
      </div>

      {/* Category & Room Interactive Filter Controls */}
      <div className="mb-8 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('الكل')}
            className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
              selectedCategory === 'الكل'
                ? 'bg-[#C96F4A] text-white'
                : 'bg-[#F3E8D9] text-[#6B4F3A] hover:bg-[#E9DAC6]'
            }`}
          >
            كل الأقسام
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setSelectedCategory(cat.name)}
              className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
                selectedCategory === cat.name
                  ? 'bg-[#C96F4A] text-white'
                  : 'bg-[#F3E8D9] text-[#6B4F3A] hover:bg-[#E9DAC6]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="ml-1 text-xs font-medium text-[#6B4F3A]">الغرفة:</span>
          <button
            type="button"
            onClick={() => setSelectedRoom('الكل')}
            className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
              selectedRoom === 'الكل'
                ? 'bg-[#6B4F3A] text-white'
                : 'border border-[#6B4F3A]/15 bg-[#FFFDF9] text-[#6B4F3A] hover:bg-[#F3E8D9]'
            }`}
          >
            الكل
          </button>
          {ROOMS.map((room) => (
            <button
              key={room.name}
              type="button"
              onClick={() => setSelectedRoom(room.name)}
              className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                selectedRoom === room.name
                  ? 'bg-[#6B4F3A] text-white'
                  : 'border border-[#6B4F3A]/15 bg-[#FFFDF9] text-[#6B4F3A] hover:bg-[#F3E8D9]'
              }`}
            >
              {room.name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[26px] border border-[#6B4F3A]/12 bg-[#FFFDF9] p-12 text-center">
          <p className="font-display text-xl font-bold text-[#2D2016]">
            لا توجد قطع تطابق هذا التصنيف حالياً
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('الكل');
              setSelectedRoom('الكل');
            }}
            className="btn-3d btn-3d-terracotta mt-5 px-6 py-3 text-sm"
          >
            عرض جميع المنتجات
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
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
