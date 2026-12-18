import { Info, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { CartItem, Product } from '../types';
import { formatIQD } from '../utils/storage';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  cart,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [demoNoticeVisible, setDemoNoticeVisible] = useState(false);

  if (!isOpen) return null;

  const itemsWithDetails = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is { productId: string; quantity: number; product: Product } =>
      Boolean(entry)
    );

  const totalAmount = itemsWithDetails.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setDemoNoticeVisible(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2D2016]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="سلة المشتريات"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col bg-[#FAF3EA] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#6B4F3A]/12 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C96F4A]" />
            <h2 className="font-display text-xl font-extrabold text-[#2D2016]">
              سلة المشتريات
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setDemoNoticeVisible(false);
              onClose();
            }}
            aria-label="إغلاق السلة"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#6B4F3A]/15 bg-[#FFFDF9] text-[#2D2016] hover:text-[#C96F4A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {itemsWithDetails.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3E8D9] text-[#6B4F3A]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="font-display text-lg font-bold text-[#2D2016]">
                السلة فارغة حالياً
              </p>
              <p className="mt-1.5 text-sm text-[#6B4F3A]">
                أضف القطع التي تناسب بيتك لتظهر هنا.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {itemsWithDetails.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 rounded-2xl border border-[#6B4F3A]/10 bg-[#FFFDF9] p-3.5 shadow-sm"
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#EFE6DA]">
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#2D2016]">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-bold text-[#C96F4A] tabular-nums">
                          {formatIQD(product.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`حذف ${product.name}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#6B4F3A]/70 transition-colors hover:bg-[#F5E2D8] hover:text-[#C96F4A]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-xl border border-[#6B4F3A]/15 bg-[#FAF3EA] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label="إنقاص الكمية"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#2D2016] hover:bg-[#E9DAC6]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-sm font-bold text-[#2D2016] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label="زيادة الكمية"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#2D2016] hover:bg-[#E9DAC6]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-extrabold text-[#2D2016] tabular-nums">
                        {formatIQD(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer & Demo Notice */}
        {itemsWithDetails.length > 0 && (
          <div className="border-t border-[#6B4F3A]/12 bg-[#FFFDF9] p-5">
            {demoNoticeVisible && (
              <div
                role="status"
                className="mb-4 flex items-start gap-3 rounded-2xl border border-[#C96F4A]/30 bg-[#F5E2D8]/65 p-4 text-[#2D2016]"
              >
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C96F4A]" />
                <div>
                  <p className="font-display text-base font-extrabold text-[#2D2016]">
                    هذا نموذج تجريبي
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B4F3A]">
                    جميع المنتجات والسلة محفوظة محلياً داخل متصفحك فقط للعرض، ولا يتم إرسال أي طلبات أو بيانات دفع.
                  </p>
                </div>
              </div>
            )}

            <div className="mb-4 flex items-center justify-between text-base">
              <span className="font-medium text-[#6B4F3A]">المجموع الكلي</span>
              <span className="font-display text-xl font-extrabold text-[#2D2016] tabular-nums">
                {formatIQD(totalAmount)}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleCheckout}
                className="btn-3d btn-3d-terracotta h-12 flex-1 text-base"
              >
                إتمام الطلب
              </button>
              <button
                type="button"
                onClick={() => {
                  setDemoNoticeVisible(false);
                  onClearCart();
                }}
                aria-label="إفراغ السلة"
                className="btn-3d btn-3d-cream h-12 px-4 text-xs"
              >
                إفراغ
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
