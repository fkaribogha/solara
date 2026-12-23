import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Search,
  User,
  Heart,
  ShoppingBag,
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';

export function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { totalItems, openDrawer } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { openSearch, openMobileMenu } = useUI();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsProductsOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsProductsOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  // Desktop homepage header starts transparent with white text over the hero, solid white on scroll or inner pages
  const desktopTransparent = isHome && !scrolled && !isProductsOpen;

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        desktopTransparent
          ? 'bg-white md:bg-transparent text-[#111111] md:text-white border-b border-[#EFEFEF] md:border-transparent'
          : 'bg-white/95 backdrop-blur-md text-[#111111] border-b border-[#EAEAEA]'
      }`}
    >
      <div className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-[76px] flex items-center justify-between">
        {/* Mobile Hamburger (left) matching solara-mobile-ui reference */}
        <button
          type="button"
          onClick={openMobileMenu}
          aria-label="Open navigation menu"
          className="md:hidden w-10 h-10 -ml-2 flex flex-col items-start justify-center gap-[5px] cursor-pointer text-[#111111]"
        >
          <span className="block w-6 h-[1.8px] bg-current rounded-full" />
          <span className="block w-5 h-[1.8px] bg-current rounded-full" />
          <span className="block w-3.5 h-[1.8px] bg-current rounded-full" />
        </button>

        {/* Brand Wordmark */}
        <Link
          to="/"
          className="font-brand text-[28px] md:text-[32px] leading-none tracking-tight whitespace-nowrap shrink-0 select-none"
          aria-label="Solara Home"
        >
          Solara
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 lg:gap-10 text-[13px] font-semibold tracking-[0.06em]"
        >
          <Link
            to="/"
            className={`whitespace-nowrap shrink-0 py-1 transition-opacity hover:opacity-75 ${
              isActive('/') ? 'underline underline-offset-[6px] decoration-[1.5px]' : ''
            }`}
          >
            HOME
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setIsProductsOpen(true)}
            onMouseLeave={() => setIsProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsProductsOpen((prev) => !prev)}
              aria-expanded={isProductsOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-opacity hover:opacity-75 cursor-pointer ${
                isActive('/products') || isActive('/product/')
                  ? 'underline underline-offset-[6px] decoration-[1.5px]'
                  : ''
              }`}
            >
              <span>PRODUCTS</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isProductsOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
              />
            </button>

            <AnimatePresence>
              {isProductsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[560px]"
                >
                  <div className="bg-white text-[#111111] border border-[#E5E5E5] shadow-xl p-6">
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EFEFEF]">
                      <span className="font-serif text-base font-normal">Shop by Category</span>
                      <Link
                        to="/products"
                        onClick={() => setIsProductsOpen(false)}
                        className="text-xs font-medium underline underline-offset-4 hover:text-[#F264B6] transition-colors"
                      >
                        View All Products
                      </Link>
                    </div>
                    <div className="grid grid-cols-5 gap-3">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          to={`/products?category=${cat.slug}`}
                          onClick={() => setIsProductsOpen(false)}
                          className="group flex flex-col items-center text-center"
                        >
                          <div className="w-16 h-16 rounded-full overflow-hidden border border-[#EAEAEA] mb-2 bg-[#FAF6F8]">
                            <img
                              src={cat.image}
                              alt={cat.name}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          <span className="text-xs font-medium text-[#111111] group-hover:text-[#F264B6] transition-colors">
                            {cat.name}
                          </span>
                          <span className="text-[11px] text-[#888888] tabular-nums">
                            {cat.count} pieces
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/contact"
            className={`whitespace-nowrap shrink-0 py-1 transition-opacity hover:opacity-75 ${
              isActive('/contact') ? 'underline underline-offset-[6px] decoration-[1.5px]' : ''
            }`}
          >
            CONTACT
          </Link>

          <Link
            to="/blog"
            className={`whitespace-nowrap shrink-0 py-1 transition-opacity hover:opacity-75 ${
              isActive('/blog') ? 'underline underline-offset-[6px] decoration-[1.5px]' : ''
            }`}
          >
            BLOG
          </Link>
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search products"
            className="w-9 h-9 flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer"
          >
            <Search className="w-[20px] h-[20px]" strokeWidth={1.7} />
          </button>

          <Link
            to="/account"
            aria-label="My Account"
            className="hidden md:flex w-9 h-9 items-center justify-center hover:opacity-70 transition-opacity"
          >
            <User className="w-[20px] h-[20px]" strokeWidth={1.7} />
          </Link>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} items)`}
            className="hidden md:flex relative w-9 h-9 items-center justify-center hover:opacity-70 transition-opacity"
          >
            <Heart className="w-[20px] h-[20px]" strokeWidth={1.7} />
            <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#111111] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {wishlistCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Shopping bag (${totalItems} items)`}
            className="relative w-9 h-9 flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer"
          >
            <ShoppingBag className="w-[20px] h-[20px]" strokeWidth={1.7} />
            <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#111111] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {totalItems}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}