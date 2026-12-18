import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Product } from '../types';
import { formatIQD } from '../utils/storage';
import { ResilientImage } from './ResilientImage';

interface SearchModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (id: string) => void;
}

export function SearchModal({
  isOpen,
  products,
  onClose,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 8);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.room.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [products, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#2D2016]/55 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="البحث في متجر ديار"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-[26px] border border-[#6B4F3A]/15 bg-[#FAF3EA] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[#6B4F3A]/12 bg-[#FFFDF9] px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#C96F4A]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن أطباق، كوب، شمعة، قدور، مفارش..."
            className="w-full bg-transparent text-base text-[#2D2016] placeholder-[#6B4F3A]/55 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق البحث"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#6B4F3A] hover:bg-[#F3E8D9]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#6B4F3A]">
              لم نعثر على نتائج مطابقة لـ «{query}»
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(product.id);
                    onClose();
                  }}
                  className="flex cursor-pointer items-center gap-3.5 rounded-2xl border border-[#6B4F3A]/10 bg-[#FFFDF9] p-3 text-right transition-all hover:-translate-y-0.5 hover:border-[#C96F4A]/40 hover:shadow-md"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#EFE6DA]">
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-bold text-[#2D2016]">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6B4F3A]">
                      {product.category}
                    </p>
                    <p className="mt-1 text-xs font-extrabold text-[#C96F4A] tabular-nums">
                      {formatIQD(product.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
