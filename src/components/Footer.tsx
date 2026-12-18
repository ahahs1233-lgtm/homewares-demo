import { CATEGORIES, ROOMS } from '../data/catalog';
import { AppRoute, CategoryName, RoomName } from '../types';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onSelectCategory: (cat: CategoryName) => void;
  onSelectRoom: (room: RoomName) => void;
}

export function Footer({
  onNavigate,
  onSelectCategory,
  onSelectRoom,
}: FooterProps) {
  return (
    <footer className="border-t border-[#6B4F3A]/15 bg-[#2D2016] text-[#FAF3EA]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h2 className="font-display text-3xl font-extrabold text-[#FFFDF9]">
              ديار
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF3EA]/75">
              متجر أدوات منزلية عراقي يجمع دفء الفخار وبساطة التصميم العصري. كل شي يحتاجه بيتك، بمكان واحد.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-base font-bold text-[#C8A055]">
              الأقسام
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF3EA]/80">
              {CATEGORIES.map((cat) => (
                <li key={cat.name}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.name)}
                    className="cursor-pointer transition-colors hover:text-[#C96F4A]"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Rooms */}
          <div>
            <h3 className="font-display text-base font-bold text-[#C8A055]">
              حسب الغرفة
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF3EA]/80">
              {ROOMS.map((room) => (
                <li key={room.name}>
                  <button
                    type="button"
                    onClick={() => onSelectRoom(room.name)}
                    className="cursor-pointer transition-colors hover:text-[#C96F4A]"
                  >
                    {room.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Links */}
          <div>
            <h3 className="font-display text-base font-bold text-[#C8A055]">
              التجربة المحلية
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF3EA]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'catalog' })}
                  className="cursor-pointer transition-colors hover:text-[#C96F4A]"
                >
                  تصفح كل المنتجات
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'favorites' })}
                  className="cursor-pointer transition-colors hover:text-[#C96F4A]"
                >
                  قائمة المفضلة
                </button>
              </li>
              <li>
                <a
                  href="/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'admin' });
                  }}
                  className="transition-colors hover:text-[#C96F4A]"
                >
                  الإدارة التجريبية (/admin)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#FAF3EA]/12 pt-6 text-xs text-[#FAF3EA]/65 sm:flex-row sm:items-center">
          <p>ديار — تطبيق تجريبي للعرض فقط (جميع البيانات محفوظة محلياً في المتصفح)</p>
          <p>بغداد · أربيل · البصرة · جميع المحافظات</p>
        </div>
      </div>
    </footer>
  );
}
