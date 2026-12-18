import { ArrowRight, CheckCircle2, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CATEGORIES, ROOMS } from '../data/catalog';
import { CategoryName, Product, RoomName } from '../types';
import { formatIQD } from '../utils/storage';
import { ResilientImage } from './ResilientImage';

interface AdminDemoViewProps {
  products: Product[];
  onBack: () => void;
  onAddProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  onDeleteCustomProduct: (id: string) => void;
  onResetCatalog: () => void;
  onOpenProduct: (id: string) => void;
}

export function AdminDemoView({
  products,
  onBack,
  onAddProduct,
  onDeleteCustomProduct,
  onResetCatalog,
  onOpenProduct,
}: AdminDemoViewProps) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState<CategoryName>('ديكور وشموع');
  const [room, setRoom] = useState<RoomName>('صالة');
  const [description, setDescription] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const customProducts = products.filter((p) => p.isCustom);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const numericPrice = Number(price);
    const trimmedImage = image.trim();

    if (!trimmedName) {
      setErrorMsg('يرجى كتابة اسم المنتج.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setErrorMsg('يرجى إدخال سعر صحيح بالدينار العراقي.');
      return;
    }
    if (!trimmedImage || (!trimmedImage.startsWith('http://') && !trimmedImage.startsWith('https://'))) {
      setErrorMsg('يرجى إدخال رابط صورة صحيح يبدأ بـ https://');
      return;
    }

    onAddProduct({
      name: trimmedName,
      price: Math.round(numericPrice),
      image: trimmedImage,
      category,
      room,
      material: 'قطعة مضافة محلياً',
      description:
        description.trim() ||
        'قطعة منزلية أُضيفت محلياً في المتصفح ضمن العرض التجريبي لمتجر ديار.',
      isCustom: true,
    });

    setName('');
    setPrice('');
    setImage('');
    setDescription('');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="animate-page-enter mx-auto max-w-[1160px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#6B4F3A] transition-colors hover:text-[#C96F4A]"
      >
        <ArrowRight className="h-4 w-4" />
        <span>العودة للمتجر</span>
      </button>

      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#6B4F3A]/12 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1 text-xs font-medium text-[#C96F4A] sm:text-sm">
            نموذج عرض تجريبي محلي · بدون تسجيل دخول
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#2D2016] sm:text-4xl">
            الإدارة التجريبية للمنتجات
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B4F3A]">
            أضف منتجاً جديداً ليظهر فوراً داخل المتجر وفي قسم «وصل حديثاً». جميع الإضافات تُحفظ داخل متصفحك فقط عبر localStorage ولا تُرسل إلى أي سيرفر.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetCatalog}
          className="btn-3d btn-3d-cream self-start px-4 py-2.5 text-xs sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>استعادة القائمة الافتراضية</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form Column */}
        <form
          onSubmit={handleSubmit}
          className="rounded-[26px] border border-[#6B4F3A]/12 bg-[#FFFDF9] p-6 shadow-warm-card sm:p-8 lg:col-span-7"
        >
          <h2 className="mb-6 font-display text-xl font-extrabold text-[#2D2016]">
            إضافة منتج جديد
          </h2>

          {errorMsg && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-[#C96F4A]/40 bg-[#F5E2D8] px-4 py-3 text-sm font-medium text-[#96492A]"
            >
              {errorMsg}
            </div>
          )}

          {savedNotice && (
            <div
              role="status"
              className="mb-5 flex items-center gap-2.5 rounded-xl border border-[#7D8C6F]/40 bg-[#E9EDE3] px-4 py-3 text-sm font-bold text-[#44513A]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>تمت إضافة المنتج وحفظه محلياً في المتصفح بنجاح.</span>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label
                htmlFor="admin-name"
                className="mb-1.5 block text-sm font-bold text-[#2D2016]"
              >
                اسم المنتج
              </label>
              <input
                id="admin-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: مزهرية فخار يدوية دافئة"
                className="w-full rounded-xl border border-[#6B4F3A]/18 bg-[#FAF3EA] px-4 py-3 text-sm text-[#2D2016] placeholder-[#6B4F3A]/50 focus:border-[#C96F4A] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="admin-price"
                  className="mb-1.5 block text-sm font-bold text-[#2D2016]"
                >
                  السعر (دينار عراقي)
                </label>
                <input
                  id="admin-price"
                  type="number"
                  min={500}
                  step={500}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="16500"
                  className="w-full rounded-xl border border-[#6B4F3A]/18 bg-[#FAF3EA] px-4 py-3 text-sm text-[#2D2016] tabular-nums placeholder-[#6B4F3A]/50 focus:border-[#C96F4A] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-category"
                  className="mb-1.5 block text-sm font-bold text-[#2D2016]"
                >
                  القسم
                </label>
                <select
                  id="admin-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryName)}
                  className="w-full rounded-xl border border-[#6B4F3A]/18 bg-[#FAF3EA] px-4 py-3 text-sm text-[#2D2016] focus:border-[#C96F4A] focus:bg-[#FFFDF9] focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="admin-room"
                  className="mb-1.5 block text-sm font-bold text-[#2D2016]"
                >
                  الغرفة
                </label>
                <select
                  id="admin-room"
                  value={room}
                  onChange={(e) => setRoom(e.target.value as RoomName)}
                  className="w-full rounded-xl border border-[#6B4F3A]/18 bg-[#FAF3EA] px-4 py-3 text-sm text-[#2D2016] focus:border-[#C96F4A] focus:bg-[#FFFDF9] focus:outline-none"
                >
                  {ROOMS.map((r) => (
                    <option key={r.name} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="admin-image"
                  className="mb-1.5 block text-sm font-bold text-[#2D2016]"
                >
                  رابط الصورة (URL)
                </label>
                <input
                  id="admin-image"
                  type="url"
                  dir="ltr"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-[#6B4F3A]/18 bg-[#FAF3EA] px-4 py-3 text-left text-sm text-[#2D2016] placeholder-[#6B4F3A]/50 focus:border-[#C96F4A] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-desc"
                className="mb-1.5 block text-sm font-bold text-[#2D2016]"
              >
                وصف قصير (اختياري)
              </label>
              <textarea
                id="admin-desc"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="وصف موجز للقطعة ومميزاتها..."
                className="w-full rounded-xl border border-[#6B4F3A]/18 bg-[#FAF3EA] px-4 py-3 text-sm text-[#2D2016] placeholder-[#6B4F3A]/50 focus:border-[#C96F4A] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="btn-3d btn-3d-terracotta mt-2 h-12 w-full text-base"
            >
              <Plus className="h-5 w-5" />
              <span>إضافة المنتج محلياً</span>
            </button>
          </div>
        </form>

        {/* Live Card Preview & Custom Items */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-[26px] border border-[#6B4F3A]/12 bg-[#FFFDF9] p-6 shadow-warm-card">
            <h2 className="mb-4 font-display text-lg font-extrabold text-[#2D2016]">
              معاينة البطاقة
            </h2>
            <div className="overflow-hidden rounded-[20px] border border-[#6B4F3A]/10 bg-[#FAF3EA]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE6DA]">
                <ResilientImage
                  src={image.trim()}
                  alt={name.trim() || 'معاينة صورة المنتج'}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-[#6B4F3A]">
                  {category} · {room}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#2D2016]">
                  {name.trim() || 'اسم المنتج الجديد'}
                </p>
                <p className="mt-2 font-display text-base font-extrabold text-[#C96F4A] tabular-nums">
                  {Number(price) > 0 ? formatIQD(Number(price)) : '0 د.ع'}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[26px] border border-[#6B4F3A]/12 bg-[#FFFDF9] p-6 shadow-warm-card">
            <h2 className="mb-3 font-display text-lg font-extrabold text-[#2D2016]">
              المنتجات المضافة محلياً ({customProducts.length})
            </h2>
            {customProducts.length === 0 ? (
              <p className="text-sm text-[#6B4F3A]">
                لم تقم بإضافة منتجات جديدة بعد. استخدم النموذج لإضافة أول منتج تجريبي.
              </p>
            ) : (
              <ul className="space-y-3">
                {customProducts.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#6B4F3A]/10 bg-[#FAF3EA] p-3"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProduct(item.id)}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-right"
                    >
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#EFE6DA]">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-bold text-[#2D2016]">
                          {item.name}
                        </p>
                        <p className="text-xs font-bold text-[#C96F4A] tabular-nums">
                          {formatIQD(item.price)}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteCustomProduct(item.id)}
                      aria-label={`حذف ${item.name}`}
                      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#6B4F3A] hover:bg-[#F5E2D8] hover:text-[#C96F4A]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
