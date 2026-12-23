import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useUI } from '../context/UIContext';
import { PRODUCTS } from '../data/products';
import { PageBanner } from '../components/common/PageBanner';
import { SafeImage } from '../components/common/SafeImage';
import { formatNaira } from '../utils/format';


export function WishlistPage() {
  const { productIds, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useUI();

  const savedProducts = productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean) as typeof PRODUCTS;

  const handleAddToCart = (product: (typeof PRODUCTS)[number]) => {
    addToCart(product, 1, undefined, true);
    showToast(`${product.name} added to bag.`, 'success');
  };

  const handleRemove = (product: (typeof PRODUCTS)[number]) => {
    removeFromWishlist(product.id);
    showToast(`${product.name} removed from wishlist.`, 'info');
  };

  return (
    <div className="pt-16 md:pt-[76px] bg-white min-h-[75vh]">
      {/* Macro Blush Banner matching wishlist-page_d3c3e331.png */}
      <PageBanner
        title="Wishlist"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]}
      />

      <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        {savedProducts.length === 0 ? (
          <div className="py-16 text-center max-w-md mx-auto">
            <Heart className="w-12 h-12 text-[#D4D4D4] mx-auto mb-5" strokeWidth={1.2} />
            <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#111111]">
              Your wishlist is empty
            </h2>
            <p className="mt-3 text-sm text-[#666666] leading-relaxed">
              Save your favorite Solara rings, earrings, bracelets, and necklaces to revisit them whenever inspiration strikes.
            </p>
            <Link
              to="/products"
              className="mt-8 inline-flex items-center justify-center px-9 h-12 bg-[#0A0A0A] text-white text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#2a2a2a] transition-colors"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between pb-5 mb-8 border-b border-[#EFEFEF]">
              <p className="text-sm text-[#666666] tabular-nums">
                {savedProducts.length} saved {savedProducts.length === 1 ? 'piece' : 'pieces'}
              </p>
              <Link
                to="/products"
                className="text-sm text-[#111111] underline underline-offset-4 hover:text-[#F264B6] transition-colors"
              >
                Continue Shopping
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
              {savedProducts.map((product) => (
                <article key={product.id} className="group flex flex-col">
                  <div className="relative aspect-[4/4.2] bg-[#F2F2F2] overflow-hidden">
                    <Link to={`/product/${product.slug}`} className="block w-full h-full">
                      <SafeImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleRemove(product)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="absolute top-2.5 right-2.5 w-9 h-9 bg-white/95 border border-[#E5E5E5] flex items-center justify-center text-[#555555] hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="pt-3.5 flex flex-col flex-1">
                    <p className="text-[11px] uppercase tracking-wider text-[#888888]">
                      {product.brand}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="mt-1 text-[15px] font-semibold text-[#111111] hover:underline line-clamp-1"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-[14px] text-[#333333] tabular-nums">
                      {formatNaira(product.price)}
                    </p>

                    <div className="mt-4 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="w-full h-10 bg-[#0A0A0A] text-white text-xs font-semibold tracking-[0.06em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#2a2a2a] transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                      <Link
                        to={`/product/${product.slug}`}
                        className="w-full h-10 border border-[#DCDCDC] text-[#111111] text-xs font-medium inline-flex items-center justify-center hover:border-[#111111] transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}