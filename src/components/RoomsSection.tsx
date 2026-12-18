import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { ROOMS } from '../data/catalog';
import { Product, RoomName } from '../types';
import { ProductCard } from './ProductCard';
import { ScrollReveal } from './ScrollReveal';

interface RoomsSectionProps {
  products: Product[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onSelectRoom: (room: RoomName) => void;
}

export function RoomsSection({
  products,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onOpenProduct,
  onSelectRoom,
}: RoomsSectionProps) {
  const [activeRoom, setActiveRoom] = useState<RoomName>('مطبخ');

  const currentRoom = ROOMS.find((r) => r.name === activeRoom) || ROOMS[0];
  const roomProducts = currentRoom.spotlightProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <section
      id="rooms-section"
      className="border-t border-[#6B4F3A]/10 bg-[#F3E8D9]/50 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 text-xs font-medium text-[#C96F4A] sm:text-sm">
                تنسيقات جاهزة لكل ركن
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#2D2016] sm:text-4xl">
                تسوق حسب الغرفة
              </h2>
            </div>

            {/* Interactive Room Switcher Tabs */}
            <div
              role="tablist"
              aria-label="اختيار الغرفة"
              className="inline-flex w-full items-center gap-1.5 rounded-2xl border border-[#6B4F3A]/12 bg-[#FAF3EA] p-1.5 sm:w-auto"
            >
              {ROOMS.map((room) => {
                const isActive = room.name === activeRoom;
                return (
                  <button
                    key={room.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRoom(room.name)}
                    className={`flex-1 cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold whitespace-nowrap transition-all duration-200 sm:flex-initial ${
                      isActive
                        ? 'bg-[#6B4F3A] text-[#FFFDF9] shadow-sm'
                        : 'text-[#6B4F3A] hover:bg-[#F3E8D9] hover:text-[#2D2016]'
                    }`}
                  >
                    {room.name}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Active Room Story Banner + 4 Curated Products */}
        <div
          key={currentRoom.name}
          className="animate-page-enter rounded-[28px] border border-[#6B4F3A]/10 bg-[#FAF3EA] p-5 sm:p-8"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#6B4F3A]/10 pb-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-[#2D2016]">
                {currentRoom.name} · {currentRoom.title}
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#6B4F3A] sm:text-base">
                {currentRoom.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectRoom(currentRoom.name)}
              className="btn-3d btn-3d-walnut shrink-0 self-start px-5 py-2.5 text-xs sm:self-auto sm:text-sm"
            >
              <span>كل قطع {currentRoom.name}</span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {roomProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onOpenProduct={onOpenProduct}
                aspectClass="aspect-[4/5]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
