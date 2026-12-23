import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Zap, Minus, Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';
import { formatNaira } from '../../utils/format';
import { SafeImage } from '../common/SafeImage';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  showMobileQtyCart?: boolean;
  alwaysShowIconsOnDesktop?: boolean;
}

export function ProductCard({
  product,
  showMobileQtyCart = false,
  alwaysShowIconsOnDesktop = false,
}: ProductCardProps) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { openQuickView, showToast } = useUI();
  const [mobileQty, setMobileQty] = useState(1);

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent, qty = 1) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, qty, undefined, true);
    showToast(`${product.name} added to bag.`, 'success');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? `${product.name} saved to wishlist.`
        : `${product.name} removed from wishlist.`,
      added ? 'success' : 'info'
    );
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  return (
    <article className="group flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-[4/4.2] bg-[#F2F2F2] overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          {/* Default Product Image */}
          <SafeImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className="w-full h-full object-cover transition-all duration-500 ease-out group-hover:opacity-0 group-hover:scale-105"
          />
          {/* Hover Model Image (Desktop swap) */}
          <SafeImage
            src={product.hoverImage || product.image}
            alt={`${product.name} worn by model`}
            fallbackTitle={product.name}
            className="absolute inset-0 w-full h-full object-cover object-top opacity-0 scale-105 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100 hidden md:block"
          />
        </Link>

        {/* Mobile Top-Right Always-Visible Action Icons (Heart + Search) */}
        <div className="md:hidden absolute top-2 right-2 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${product.name}`}
            className="w-8 h-8 bg-white/95 text-[#111111] shadow-sm flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`w-8 h-8 bg-white/95 shadow-sm flex items-center justify-center active:scale-95 transition-transform cursor-pointer ${
              wishlisted ? 'text-[#F264B6]' : 'text-[#111111]'
            }`}
          >
            <Heart
              className="w-3.5 h-3.5"
              strokeWidth={1.8}
              fill={wishlisted ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        {/* Desktop Hover-Revealed Action Icon Strip */}
        <div
          className={`hidden md:flex absolute left-0 right-0 z-10 items-center justify-center gap-2 transition-all duration-300 ease-out ${
            product.onSale ? 'bottom-10' : 'bottom-3.5'
          } ${
            alwaysShowIconsOnDesktop
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-2.5 group-hover:opacity-100 group-hover:translate-y-0'
          }`}
        >
          <button
            type="button"
            onClick={(e) => handleAddToCart(e, 1)}
            aria-label={`Add ${product.name} to cart`}
            title="Add to Cart"
            className="w-10 h-10 bg-white text-[#111111] shadow-md flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.7} />
          </button>
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            title={wishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}
            className={`w-10 h-10 bg-white shadow-md flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer ${
              wishlisted ? 'text-[#F264B6]' : 'text-[#111111]'
            }`}
          >
            <Heart
              className="w-[17px] h-[17px]"
              strokeWidth={1.7}
              fill={wishlisted ? 'currentColor' : 'none'}
            />
          </button>
          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${product.name}`}
            title="Quick View"
            className="w-10 h-10 bg-white text-[#111111] shadow-md flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
          >
            <Search className="w-[17px] h-[17px]" strokeWidth={1.7} />
          </button>
        </div>

        {/* Continuous Black Hot Sale Marquee Strip */}
        {product.onSale && (
          <div className="absolute bottom-0 left-0 right-0 bg-[#0A0A0A] text-white h-7 flex items-center overflow-hidden pointer-events-none">
            <div className="animate-marquee-fast flex items-center gap-4 text-[10px] font-bold tracking-[0.06em] whitespace-nowrap">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="inline-flex items-center gap-1.5">
                  <Zap className="w-3 h-3 fill-white text-white shrink-0" />
                  <span>{product.saleLabel || 'HOT SALE 20% OFF'}.</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="pt-3.5 flex flex-col flex-1">
        <Link
          to={`/product/${product.slug}`}
          className="text-[14px] sm:text-[15px] font-semibold text-[#111111] hover:underline leading-snug line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="mt-1 flex items-center gap-2">
          <span className="text-[14px] sm:text-[15px] font-normal text-[#333333] tabular-nums">
            {formatNaira(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-[#999999] line-through tabular-nums">
              {formatNaira(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Mobile Qty + Cart Controls (for Homepage Product Showcase mobile slider) */}
        {showMobileQtyCart && (
          <div className="md:hidden mt-3 flex items-center gap-2">
            <div className="inline-flex items-center border border-[#DCDCDC] bg-white h-9 flex-1">
              <button
                type="button"
                onClick={() => setMobileQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-full flex items-center justify-center text-[#111111] cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="flex-1 text-center text-xs font-semibold tabular-nums">
                {mobileQty}
              </span>
              <button
                type="button"
                onClick={() => setMobileQty((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
                className="w-8 h-full flex items-center justify-center text-[#111111] cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
            <button
              type="button"
              onClick={(e) => handleAddToCart(e, mobileQty)}
              aria-label={`Add ${mobileQty} ${product.name} to cart`}
              className="w-10 h-9 bg-[#111111] text-white flex items-center justify-center shrink-0 active:scale-95 transition-transform cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}