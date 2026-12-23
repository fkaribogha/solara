import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, User, Heart } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';

export function MobileBottomNav() {
  const location = useLocation();
  const { count: wishlistCount } = useWishlist();
  const [hideForFooter, setHideForFooter] = useState(false);

  useEffect(() => {
    const footerEl = document.getElementById('solara-footer');
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideForFooter(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.04,
      }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F2F2F2]/95 backdrop-blur-md border-t border-[#E0E0E0] transition-transform duration-300 ease-out ${
        hideForFooter ? 'translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-4 h-[60px]">
        <Link
          to="/"
          className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold tracking-[0.04em] transition-colors ${
            isActive('/') ? 'text-[#111111]' : 'text-[#555555]'
          }`}
        >
          <Home className="w-[20px] h-[20px]" strokeWidth={isActive('/') ? 2.1 : 1.6} />
          <span>HOME</span>
        </Link>

        <Link
          to="/products"
          className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold tracking-[0.04em] transition-colors ${
            isActive('/products') || isActive('/product/') ? 'text-[#111111]' : 'text-[#555555]'
          }`}
        >
          <LayoutGrid
            className="w-[20px] h-[20px]"
            strokeWidth={isActive('/products') || isActive('/product/') ? 2.1 : 1.6}
          />
          <span>PRODUCTS</span>
        </Link>

        <Link
          to="/account"
          className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold tracking-[0.04em] transition-colors ${
            isActive('/account') ? 'text-[#111111]' : 'text-[#555555]'
          }`}
        >
          <User className="w-[20px] h-[20px]" strokeWidth={isActive('/account') ? 2.1 : 1.6} />
          <span>ACCOUNT</span>
        </Link>

        <Link
          to="/wishlist"
          className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold tracking-[0.04em] transition-colors ${
            isActive('/wishlist') ? 'text-[#111111]' : 'text-[#555555]'
          }`}
        >
          <span className="relative inline-flex">
            <Heart
              className="w-[20px] h-[20px]"
              strokeWidth={isActive('/wishlist') ? 2.1 : 1.6}
            />
            <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#111111] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
              {wishlistCount}
            </span>
          </span>
          <span>WISHLIST</span>
        </Link>
      </div>
    </nav>
  );
}