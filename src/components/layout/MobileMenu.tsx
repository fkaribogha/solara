import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronDown, ArrowRight, Heart, User, ShoppingBag } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useUI } from '../../context/UIContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

export function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu } = useUI();
  const { count: wishlistCount } = useWishlist();
  const { totalItems, openDrawer } = useCart();
  const [catsOpen, setCatsOpen] = useState(true);
  const location = useLocation();

  useEffect(() => {
    closeMobileMenu();
  }, [location.pathname, location.search, closeMobileMenu]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[80] md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeMobileMenu}
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-0 bottom-0 left-0 w-[86%] max-w-[340px] bg-white flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 h-16 border-b border-[#EFEFEF]">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className="font-brand text-[28px] leading-none text-[#111111]"
              >
                Solara
              </Link>
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                className="w-10 h-10 -mr-2 flex items-center justify-center text-[#111111] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.7} />
              </button>
            </div>

            {/* Scrollable Nav */}
            <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-1">
              <Link
                to="/"
                className="flex items-center justify-between py-3.5 text-[15px] font-medium tracking-wide border-b border-[#F3F3F3] text-[#111111]"
              >
                <span>HOME</span>
                <ArrowRight className="w-4 h-4 text-[#999999]" />
              </Link>

              <div className="border-b border-[#F3F3F3]">
                <button
                  type="button"
                  onClick={() => setCatsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between py-3.5 text-[15px] font-medium tracking-wide text-[#111111] cursor-pointer"
                >
                  <span>PRODUCTS</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#666666] transition-transform duration-200 ${
                      catsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {catsOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden pb-3"
                    >
                      <Link
                        to="/products"
                        className="block py-2 pl-2 text-sm font-medium text-[#111111] underline underline-offset-4"
                      >
                        Shop All Jewelry
                      </Link>
                      <div className="grid grid-cols-1 gap-1 mt-1">
                        {CATEGORIES.map((cat) => (
                          <Link
                            key={cat.slug}
                            to={`/products?category=${cat.slug}`}
                            className="flex items-center gap-3 py-2 pl-2 text-sm text-[#444444] hover:text-[#111111]"
                          >
                            <img
                              src={cat.image}
                              alt={cat.name}
                              className="w-8 h-8 rounded-full object-cover border border-[#EFEFEF]"
                            />
                            <span className="flex-1">{cat.name}</span>
                            <span className="text-xs text-[#999999] tabular-nums">
                              {cat.count}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/blog"
                className="flex items-center justify-between py-3.5 text-[15px] font-medium tracking-wide border-b border-[#F3F3F3] text-[#111111]"
              >
                <span>BLOG & JOURNAL</span>
                <ArrowRight className="w-4 h-4 text-[#999999]" />
              </Link>

              <Link
                to="/contact"
                className="flex items-center justify-between py-3.5 text-[15px] font-medium tracking-wide border-b border-[#F3F3F3] text-[#111111]"
              >
                <span>CONTACT US</span>
                <ArrowRight className="w-4 h-4 text-[#999999]" />
              </Link>

              <div className="pt-6 space-y-2.5">
                <Link
                  to="/account"
                  className="flex items-center gap-3 py-2.5 text-sm text-[#333333]"
                >
                  <User className="w-4 h-4" strokeWidth={1.7} />
                  <span>My Account</span>
                </Link>
                <Link
                  to="/wishlist"
                  className="flex items-center justify-between py-2.5 text-sm text-[#333333]"
                >
                  <span className="flex items-center gap-3">
                    <Heart className="w-4 h-4" strokeWidth={1.7} />
                    <span>Wishlist</span>
                  </span>
                  <span className="text-xs font-semibold tabular-nums">{wishlistCount}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    openDrawer();
                  }}
                  className="w-full flex items-center justify-between py-2.5 text-sm text-[#333333] cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <ShoppingBag className="w-4 h-4" strokeWidth={1.7} />
                    <span>Shopping Bag</span>
                  </span>
                  <span className="text-xs font-semibold tabular-nums">{totalItems}</span>
                </button>
              </div>
            </nav>

            {/* Footer note */}
            <div className="p-5 bg-[#FDF2F7] border-t border-[#F3E2EC] text-xs text-[#555555]">
              <p className="font-medium text-[#111111]">Solara Flagship Atelier</p>
              <p className="mt-0.5">24 Admiralty Way, Lekki Phase 1, Lagos</p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}