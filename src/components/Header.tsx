import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { AppRoute } from '../types';

interface HeaderProps {
  route: AppRoute;
  cartCount: number;
  favoritesCount: number;
  onNavigate: (route: AppRoute) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
}

export function Header({
  route,
  cartCount,
  favoritesCount,
  onNavigate,
  onOpenSearch,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (target: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (route.page !== 'home') {
      onNavigate({ page: 'home' });
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#6B4F3A]/10 bg-[#FAF3EA]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick({ page: 'home' });
          }}
          className="font-display text-2xl font-extrabold tracking-tight text-[#2D2016] whitespace-nowrap shrink-0"
        >
          ديار
        </a>

        {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-7 text-sm font-medium text-[#6B4F3A] md:flex"
        >
          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'home' })}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#C96F4A] ${
              route.page === 'home'
                ? 'font-bold text-[#2D2016] underline decoration-[#C96F4A] decoration-2 underline-offset-8'
                : ''
            }`}
          >
            الرئيسية
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('categories-section')}
            className="cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#C96F4A]"
          >
            الأقسام
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('rooms-section')}
            className="cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#C96F4A]"
          >
            الغرف
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'favorites' })}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#C96F4A] ${
              route.page === 'favorites'
                ? 'font-bold text-[#2D2016] underline decoration-[#C96F4A] decoration-2 underline-offset-8'
                : ''
            }`}
          >
            المفضلة{favoritesCount > 0 ? ` (${favoritesCount})` : ''}
          </button>
          <a
            href="/admin"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick({ page: 'admin' });
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#C96F4A] ${
              route.page === 'admin'
                ? 'font-bold text-[#2D2016] underline decoration-[#C96F4A] decoration-2 underline-offset-8'
                : ''
            }`}
          >
            الإدارة
          </a>
        </nav>

        {/* Zone 3: Primary Action Zone */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="بحث عن منتجات"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#6B4F3A]/15 bg-[#FFFDF9] text-[#2D2016] transition-colors hover:border-[#C96F4A]/50 hover:text-[#C96F4A]"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'favorites' })}
            aria-label="المفضلة"
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#6B4F3A]/15 bg-[#FFFDF9] text-[#2D2016] transition-colors hover:border-[#C96F4A]/50 hover:text-[#C96F4A] md:hidden"
          >
            <Heart className="h-4 w-4" />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -left-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#7D8C6F] px-1 text-[10px] font-bold text-white tabular-nums">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="btn-3d btn-3d-terracotta h-10 px-4 text-xs sm:text-sm whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>السلة</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="قائمة التنقل"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#6B4F3A]/15 bg-[#FFFDF9] text-[#2D2016] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#6B4F3A]/10 bg-[#FAF3EA] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2 text-base font-medium text-[#2D2016]">
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'home' })}
              className="rounded-xl px-3 py-2.5 text-right hover:bg-[#F3E8D9]"
            >
              الرئيسية
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('categories-section')}
              className="rounded-xl px-3 py-2.5 text-right hover:bg-[#F3E8D9]"
            >
              الأقسام
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('rooms-section')}
              className="rounded-xl px-3 py-2.5 text-right hover:bg-[#F3E8D9]"
            >
              تسوق حسب الغرفة
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'catalog' })}
              className="rounded-xl px-3 py-2.5 text-right hover:bg-[#F3E8D9]"
            >
              كل المنتجات
            </button>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick({ page: 'admin' });
              }}
              className="rounded-xl px-3 py-2.5 text-right text-[#C96F4A] hover:bg-[#F3E8D9]"
            >
              صفحة الإدارة التجريبية
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
