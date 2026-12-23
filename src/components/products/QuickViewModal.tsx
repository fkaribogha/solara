import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Heart, CheckCircle2 } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatNaira } from '../../utils/format';
import { QuantitySelector } from '../common/QuantitySelector';
import { SafeImage } from '../common/SafeImage';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, showToast } = useUI();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [imgIdx, setImgIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (quickViewProduct) {
      setImgIdx(0);
      setQuantity(1);
      const firstVar = quickViewProduct.variants[0];
      setSelectedVariant(firstVar ? `${firstVar.label}: ${firstVar.options[0]}` : undefined);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeQuickView]);

  const gallery = quickViewProduct
    ? quickViewProduct.gallery.length > 0
      ? quickViewProduct.gallery
      : [quickViewProduct.image]
    : [];

  const handlePrev = () => {
    setImgIdx((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setImgIdx((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const handleAddToCart = () => {
    if (!quickViewProduct) return;
    addToCart(quickViewProduct, quantity, selectedVariant, true);
    showToast(`${quickViewProduct.name} added to bag.`, 'success');
    closeQuickView();
  };

  const handleWishlist = () => {
    if (!quickViewProduct) return;
    const added = toggleWishlist(quickViewProduct.id);
    showToast(
      added
        ? `${quickViewProduct.name} saved to wishlist.`
        : `${quickViewProduct.name} removed from wishlist.`,
      added ? 'success' : 'info'
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || gallery.length <= 1) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 45) handleNext();
    else if (diff < -45) handlePrev();
    setTouchStartX(null);
  };

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${quickViewProduct.name}`}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
          />

          {/* Modal matching qucik-view-page_871df870.png — scrolls smoothly as one unit on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[1040px] max-h-[90dvh] md:max-h-[88vh] bg-white shadow-2xl overflow-y-auto md:overflow-hidden flex flex-col md:grid md:grid-cols-2 overscroll-contain"
          >
            {/* Close Button — sticky on mobile so it stays accessible while scrolling */}
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="sticky md:absolute top-2.5 right-2.5 ml-auto -mb-[46px] md:mb-0 z-30 mr-2.5 md:mr-0 mt-2.5 md:mt-0 w-9 h-9 bg-white/95 hover:bg-white border border-[#E5E5E5] shadow-sm flex items-center justify-center text-[#111111] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Image Gallery */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative w-full h-[270px] sm:h-[340px] md:h-auto md:min-h-[540px] bg-[#F5F2F0] shrink-0 overflow-hidden select-none"
            >
              <SafeImage
                src={gallery[imgIdx] || quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 text-[#111111] shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 text-[#111111] shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/25 backdrop-blur-xs px-2.5 py-1.5 rounded-full">
                    {gallery.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setImgIdx(idx)}
                        aria-label={`View image ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === imgIdx ? 'w-5 bg-white' : 'w-1.5 bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Right Product Info */}
            <div className="p-5 sm:p-8 md:p-12 pb-8 md:pb-12 flex flex-col justify-start md:overflow-y-auto md:max-h-[88vh]">
              <div className="md:my-auto">
              <h2 className="font-sans text-[22px] sm:text-[26px] md:text-[28px] font-semibold text-[#111111] tracking-tight leading-snug pr-6 md:pr-0">
                {quickViewProduct.name}
              </h2>
              <p className="mt-1.5 text-sm text-[#777777]">
                By <span className="text-[#111111] font-medium">{quickViewProduct.brand}</span>
              </p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-[19px] sm:text-[20px] font-medium text-[#111111] tabular-nums">
                  {formatNaira(quickViewProduct.price)}
                </span>
                {quickViewProduct.compareAtPrice && (
                  <span className="text-sm text-[#999999] line-through tabular-nums">
                    {formatNaira(quickViewProduct.compareAtPrice)}
                  </span>
                )}
              </div>

              <hr className="my-5 border-[#D8D8D8]" />

              <div className="flex items-center gap-2 text-sm text-emerald-700 font-medium mb-4">
                <CheckCircle2 className="w-4 h-4 animate-check-beep shrink-0" strokeWidth={2} />
                <span>In stock</span>
              </div>

              {/* Variants */}
              {quickViewProduct.variants[0] && (
                <div className="mb-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                    {quickViewProduct.variants[0].label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.variants[0].options.map((opt) => {
                      const val = `${quickViewProduct.variants[0].label}: ${opt}`;
                      const active = selectedVariant === val;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedVariant(val)}
                          className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#111111] bg-[#111111] text-white'
                              : 'border-[#DCDCDC] bg-white text-[#111111] hover:border-[#111111]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <p className="text-sm text-[#666666] leading-relaxed mb-5">
                {quickViewProduct.shortDescription}
              </p>

              {/* Quantity + Wishlist + Add to Cart — wraps cleanly on narrow mobile screens */}
              <div className="flex flex-wrap sm:flex-nowrap items-stretch gap-2.5">
                <QuantitySelector
                  value={quantity}
                  onChange={setQuantity}
                  className="shrink-0"
                />
                <button
                  type="button"
                  onClick={handleWishlist}
                  aria-label="Toggle wishlist"
                  className={`w-12 h-12 border flex items-center justify-center transition-colors cursor-pointer shrink-0 sm:order-3 ${
                    isWishlisted(quickViewProduct.id)
                      ? 'border-[#F264B6] text-[#F264B6] bg-[#FDF2F7]'
                      : 'border-[#D4D4D4] text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <Heart
                    className="w-5 h-5"
                    fill={isWishlisted(quickViewProduct.id) ? 'currentColor' : 'none'}
                  />
                </button>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full sm:w-auto sm:flex-1 h-12 bg-[#0A0A0A] text-white text-sm font-semibold whitespace-nowrap hover:bg-[#262626] transition-colors cursor-pointer sm:order-2"
                >
                  Add To Cart
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-[#EFEFEF]">
                <Link
                  to={`/product/${quickViewProduct.slug}`}
                  onClick={closeQuickView}
                  className="inline-block py-1 text-sm font-medium text-[#111111] underline underline-offset-4 hover:text-[#F264B6] transition-colors"
                >
                  View Full Details
                </Link>
              </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}