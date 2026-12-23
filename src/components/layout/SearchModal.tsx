import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { CATEGORIES } from '../../data/categories';
import { useUI } from '../../context/UIContext';
import { formatNaira } from '../../utils/format';
import { SafeImage } from '../common/SafeImage';

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-[85]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-white w-full border-b border-[#E5E5E5] shadow-2xl"
          >
            <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
              <div className="flex items-center gap-4 border-b border-[#111111] pb-3">
                <Search className="w-5 h-5 text-[#111111] shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search rings, necklaces, bracelets, earrings..."
                  className="flex-1 text-base sm:text-lg bg-transparent focus:outline-none placeholder:text-[#999999]"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="w-9 h-9 flex items-center justify-center hover:bg-[#F4F4F4] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#666666]">
                <span className="font-semibold text-[#111111] uppercase tracking-wider">
                  Popular:
                </span>
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/products?category=${c.slug}`}
                    onClick={closeSearch}
                    className="underline underline-offset-4 hover:text-[#F264B6] transition-colors"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>

              <div className="mt-6">
                {results.length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#666666]">
                    No jewelry matched "{query}". Try another term like "Gold" or "Vermeil".
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={closeSearch}
                        className="group block"
                      >
                        <div className="aspect-square bg-[#F4F4F4] overflow-hidden mb-2">
                          <SafeImage
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <p className="text-xs font-medium text-[#111111] line-clamp-1 group-hover:underline">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#666666] tabular-nums mt-0.5">
                          {formatNaira(product.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}