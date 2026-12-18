import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminDemoView } from './components/AdminDemoView';
import { BestsellersCarousel } from './components/BestsellersCarousel';
import { CartDrawer } from './components/CartDrawer';
import { CatalogView } from './components/CatalogView';
import { CategorySection } from './components/CategorySection';
import { FavoritesView } from './components/FavoritesView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { NewArrivalsMasonry } from './components/NewArrivalsMasonry';
import { ProductDetailView } from './components/ProductDetailView';
import { RoomsSection } from './components/RoomsSection';
import { SearchModal } from './components/SearchModal';
import { AppRoute, CartItem, CategoryName, Product, RoomName } from './types';
import {
  loadCart,
  loadFavorites,
  loadProducts,
  resetProductsToDefault,
  saveCart,
  saveFavorites,
  saveProducts,
} from './utils/storage';

function parsePathToRoute(pathname: string): AppRoute {
  if (pathname === '/admin') {
    return { page: 'admin' };
  }
  if (pathname === '/favorites') {
    return { page: 'favorites' };
  }
  if (pathname === '/catalog') {
    return { page: 'catalog' };
  }
  if (pathname.startsWith('/product/')) {
    const productId = decodeURIComponent(pathname.replace('/product/', ''));
    if (productId) {
      return { page: 'product', productId };
    }
  }
  return { page: 'home' };
}

function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'admin':
      return '/admin';
    case 'favorites':
      return '/favorites';
    case 'catalog':
      return '/catalog';
    case 'product':
      return `/product/${encodeURIComponent(route.productId)}`;
    case 'home':
    default:
      return '/';
  }
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => loadProducts());
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [route, setRoute] = useState<AppRoute>(() =>
    parsePathToRoute(window.location.pathname)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePathToRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Persist localStorage whenever state updates
  useEffect(() => {
    saveProducts(products);
  }, [products]);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetPath = routeToPath(nextRoute);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const handleToggleFavorite = useCallback((productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const handleAddToCart = useCallback(
    (productId: string, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { productId, quantity }];
      });
      const product = products.find((p) => p.id === productId);
      if (product) {
        showToast(`تمت إضافة «${product.name}» إلى السلة`);
      }
    },
    [products, showToast]
  );

  const handleUpdateCartQuantity = useCallback(
    (productId: string, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveCartItem = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleAddProduct = useCallback(
    (newProd: Omit<Product, 'id' | 'createdAt'>) => {
      const created: Product = {
        ...newProd,
        id: `custom-${Date.now()}`,
        createdAt: Date.now(),
        isCustom: true,
      };
      setProducts((prev) => [created, ...prev]);
    },
    []
  );

  const handleDeleteCustomProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((item) => item.productId !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
  }, []);

  const handleResetCatalog = useCallback(() => {
    const defaults = resetProductsToDefault();
    setProducts(defaults);
    showToast('تمت استعادة القائمة الافتراضية');
  }, [showToast]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const activeProduct =
    route.page === 'product'
      ? products.find((p) => p.id === route.productId)
      : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF3EA] text-[#2D2016]">
      <Header
        route={route}
        cartCount={totalCartCount}
        favoritesCount={favorites.length}
        onNavigate={navigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <div className="animate-page-enter">
            <HeroSection
              onShopNow={() => {
                document
                  .getElementById('categories-section')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              onExploreCatalog={() => navigate({ page: 'catalog' })}
            />

            <MarqueeStrip />

            <CategorySection
              products={products}
              onSelectCategory={(category: CategoryName) =>
                navigate({ page: 'catalog', category })
              }
            />

            <BestsellersCarousel
              products={products}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onOpenProduct={(id) => navigate({ page: 'product', productId: id })}
            />

            <NewArrivalsMasonry
              products={products}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onOpenProduct={(id) => navigate({ page: 'product', productId: id })}
              onViewAll={() => navigate({ page: 'catalog' })}
            />

            <RoomsSection
              products={products}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onOpenProduct={(id) => navigate({ page: 'product', productId: id })}
              onSelectRoom={(room: RoomName) =>
                navigate({ page: 'catalog', room })
              }
            />
          </div>
        )}

        {route.page === 'catalog' && (
          <CatalogView
            key={`${route.category ?? 'all'}-${route.room ?? 'all'}`}
            products={products}
            initialCategory={route.category}
            initialRoom={route.room}
            favorites={favorites}
            onBack={() => navigate({ page: 'home' })}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onOpenProduct={(id) => navigate({ page: 'product', productId: id })}
          />
        )}

        {route.page === 'product' && activeProduct && (
          <ProductDetailView
            key={activeProduct.id}
            product={activeProduct}
            allProducts={products}
            favorites={favorites}
            isFavorite={favorites.includes(activeProduct.id)}
            onBack={() => navigate({ page: 'home' })}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onOpenProduct={(id) => navigate({ page: 'product', productId: id })}
          />
        )}

        {route.page === 'product' && !activeProduct && (
          <div className="mx-auto max-w-lg px-6 py-24 text-center">
            <h1 className="font-display text-2xl font-extrabold text-[#2D2016]">
              المنتج غير موجود
            </h1>
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="btn-3d btn-3d-terracotta mt-6 px-6 py-3 text-sm"
            >
              العودة للرئيسية
            </button>
          </div>
        )}

        {route.page === 'favorites' && (
          <FavoritesView
            products={products}
            favorites={favorites}
            onBack={() => navigate({ page: 'home' })}
            onBrowseCatalog={() => navigate({ page: 'catalog' })}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onOpenProduct={(id) => navigate({ page: 'product', productId: id })}
          />
        )}

        {route.page === 'admin' && (
          <AdminDemoView
            products={products}
            onBack={() => navigate({ page: 'home' })}
            onAddProduct={handleAddProduct}
            onDeleteCustomProduct={handleDeleteCustomProduct}
            onResetCatalog={handleResetCatalog}
            onOpenProduct={(id) => navigate({ page: 'product', productId: id })}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectCategory={(category) => navigate({ page: 'catalog', category })}
        onSelectRoom={(room) => navigate({ page: 'catalog', room })}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        products={products}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <SearchModal
        isOpen={isSearchOpen}
        products={products}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(id) => navigate({ page: 'product', productId: id })}
      />

      {/* Non-blocking Quick Feedback Toast */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-[#2D2016] px-5 py-3 text-sm font-medium text-[#FAF3EA] shadow-xl"
        >
          <span className="whitespace-nowrap">{toastMsg}</span>
          <button
            type="button"
            onClick={() => {
              setToastMsg(null);
              setIsCartOpen(true);
            }}
            className="cursor-pointer font-bold text-[#C8A055] underline underline-offset-4 whitespace-nowrap"
          >
            عرض السلة
          </button>
        </div>
      )}
    </div>
  );
}
