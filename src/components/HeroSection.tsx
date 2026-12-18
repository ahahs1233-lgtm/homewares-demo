import { ArrowDownLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_IMAGES } from '../data/catalog';
import { FloatingObjects } from './FloatingObjects';

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreCatalog: () => void;
}

export function HeroSection({ onShopNow, onExploreCatalog }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="الواجهة الرئيسية لمتجر ديار"
      className="relative flex min-h-[86svh] w-full items-center justify-center overflow-hidden bg-[#2D2016]"
    >
      {/* 5 Exclusive Hero Slides with Ken Burns Motion */}
      {HERO_IMAGES.map((url, idx) => {
        const isActive = idx === activeSlide;
        return (
          <div
            key={url}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
              isActive ? 'z-0 opacity-100' : 'z-0 opacity-0'
            }`}
          >
            <img
              src={url}
              alt={`إلهام ديكور منزلي من ديار ${idx + 1}`}
              referrerPolicy="no-referrer"
              loading={idx === 0 ? 'eager' : 'lazy'}
              className={`h-full w-full object-cover ${
                isActive ? 'animate-ken-burns' : ''
              }`}
            />
          </div>
        );
      })}

      {/* Measured Contrast Scrim for WCAG AA Legibility */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-b from-[#2D2016]/60 via-[#2D2016]/45 to-[#2D2016]/78"
        aria-hidden="true"
      />

      {/* 3D Floating Ceramic & Homeware Sculptures */}
      <div className="absolute inset-0 z-20">
        <FloatingObjects />
      </div>

      {/* Centered Editorial Focal Anchor */}
      <div className="relative z-30 mx-auto flex max-w-3xl flex-col items-center px-6 py-16 text-center">
        <p className="mb-3 text-xs font-medium tracking-wide text-[#FAF3EA]/85 sm:text-sm">
          أدوات منزلية مختارة · توصيل لكل محافظات العراق
        </p>

        <h1 className="font-display text-6xl font-extrabold leading-[1.05] text-[#FFFDF9] drop-shadow-[0_6px_24px_rgba(0,0,0,0.35)] sm:text-7xl md:text-8xl">
          ديار
        </h1>

        <p className="mt-4 max-w-xl text-balance text-lg font-medium leading-relaxed text-[#FAF3EA] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-2xl">
          كل شي يحتاجه بيتك، بمكان واحد
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onShopNow}
            className="btn-3d btn-3d-terracotta px-8 py-4 text-base sm:text-lg"
          >
            <span>تسوق الآن</span>
            <ArrowDownLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onExploreCatalog}
            className="btn-3d btn-3d-cream px-6 py-4 text-sm sm:text-base"
          >
            تصفح كل القطع
          </button>
        </div>

        {/* Slide Indicators */}
        <div
          className="mt-12 flex items-center gap-2.5"
          role="tablist"
          aria-label="صور العرض الرئيسية"
        >
          {HERO_IMAGES.map((url, idx) => (
            <button
              key={url}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`عرض الصورة ${idx + 1}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                idx === activeSlide
                  ? 'w-8 bg-[#C8A055]'
                  : 'w-2.5 bg-[#FAF3EA]/45 hover:bg-[#FAF3EA]/80'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
