import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  Flame,
  CheckCircle2,
  Heart,
  HelpCircle,
  Share2,
  Truck,
  ChevronLeft,
  ChevronRight,
  Star,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUI } from '../context/UIContext';
import { PRODUCTS, TOP_RATED_SIDEBAR_IDS } from '../data/products';
import { SafeImage } from '../components/common/SafeImage';
import { formatNaira } from '../utils/format';
import { QuantitySelector } from '../components/common/QuantitySelector';
import { ProductCard } from '../components/products/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useUI();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0],
    [slug]
  );

  const [quantity, setQuantity] = useState(1);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'review'>('description');
  const [mobileSlide, setMobileSlide] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [infoModal, setInfoModal] = useState<'question' | 'delivery' | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setQuantity(1);
    setMobileSlide(0);
    setAgreedTerms(false);
    const defaults: Record<string, string> = {};
    product.variants.forEach((v) => {
      if (v.options[0]) defaults[v.label] = v.options[0];
    });
    setSelectedOptions(defaults);
  }, [product]);

  const topRateProducts = useMemo(
    () =>
      TOP_RATED_SIDEBAR_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
        Boolean
      ) as typeof PRODUCTS,
    []
  );

  const relatedProducts = useMemo(
    () => PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4),
    [product.id]
  );

  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const wishlisted = isWishlisted(product.id);

  const selectedVariantLabel = Object.entries(selectedOptions)
    .map(([k, v]) => `${k}: ${v}`)
    .join(' / ');

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariantLabel || undefined, true);
    showToast(`${product.name} added to bag.`, 'success');
  };

  const handleBuyNow = () => {
    if (!agreedTerms) {
      showToast('Please agree with the terms and conditions first.', 'info');
      return;
    }
    addToCart(product, quantity, selectedVariantLabel || undefined, true);
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? `${product.name} saved to wishlist.`
        : `${product.name} removed from wishlist.`,
      added ? 'success' : 'info'
    );
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, url });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Product link copied to clipboard.', 'success');
    } catch {
      showToast('Unable to copy link automatically.', 'info');
    }
  };

  return (
    <div className="pt-16 md:pt-[76px] bg-white">
      {/* Breadcrumbs */}
      <div className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-6 border-b border-[#EFEFEF] md:border-b-0">
        <nav className="flex items-center gap-2.5 text-sm text-[#555555]" aria-label="Breadcrumb">
          <Link to="/" className="underline underline-offset-4 hover:text-[#111111]">
            Home
          </Link>
          <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
          <Link to="/products" className="underline underline-offset-4 hover:text-[#111111]">
            Products
          </Link>
          <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
          <span className="text-[#111111] truncate">{product.name}</span>
        </nav>
      </div>

      {/* Main 3-Column Sticky Layout matching product-detail-page_479a1237.png */}
      <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr_360px] xl:grid-cols-[220px_1fr_390px] gap-8 lg:gap-9 items-start">
          {/* LEFT COLUMN (Desktop): Sticky Top Rate Products */}
          <aside className="hidden lg:block lg:sticky lg:top-[100px] lg:self-start">
            <h2 className="font-serif text-[20px] font-normal text-[#111111] mb-5">
              Top Rate Products
            </h2>
            <ul className="space-y-4">
              {topRateProducts.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/product/${item.slug}`}
                    className="group flex items-start gap-3"
                  >
                    <div className="w-[74px] h-[74px] bg-[#F2F2F2] shrink-0 overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 pt-0.5">
                      <p className="text-[13px] font-medium text-[#111111] leading-snug group-hover:underline">
                        {item.name}
                      </p>
                      <p className="mt-1 text-[13px] text-[#555555] tabular-nums">
                        {formatNaira(item.price)}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          {/* CENTER COLUMN: Stacked Desktop Gallery / Mobile Horizontal Slider */}
          <div>
            {/* Mobile Horizontal Slider with Visible Prev/Next Buttons */}
            <div className="lg:hidden relative bg-[#F4F4F4] aspect-square overflow-hidden">
              <SafeImage
                src={gallery[mobileSlide] || product.image}
                alt={`${product.name} view ${mobileSlide + 1}`}
                className="w-full h-full object-cover"
              />
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSlide((prev) => (prev === 0 ? gallery.length - 1 : prev - 1))
                    }
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 shadow-md flex items-center justify-center text-[#111111]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSlide((prev) => (prev === gallery.length - 1 ? 0 : prev + 1))
                    }
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 shadow-md flex items-center justify-center text-[#111111]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/25 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
                    {gallery.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setMobileSlide(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === mobileSlide ? 'w-5 bg-white' : 'w-1.5 bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Mobile Thumbnail Strip */}
            <div className="lg:hidden mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMobileSlide(idx)}
                  className={`w-16 h-16 shrink-0 overflow-hidden border ${
                    idx === mobileSlide ? 'border-[#111111]' : 'border-[#E5E5E5]'
                  }`}
                >
                  <SafeImage src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Desktop Tall Stacked Gallery — creates natural sticky scrolling for left & right panels */}
            <div className="hidden lg:flex flex-col gap-3">
              {/* Primary Hero Photo */}
              <div className="aspect-[4/4.2] bg-[#EAEAEA] overflow-hidden">
                <SafeImage
                  src={gallery[0]}
                  alt={`${product.name} primary view`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 2-Column Multi-Angle Grid */}
              {gallery.length > 1 && (
                <div className="grid grid-cols-2 gap-3">
                  {gallery.slice(1, 7).map((img, idx) => (
                    <div key={idx} className="aspect-[4/3] bg-[#F2F2F2] overflow-hidden">
                      <SafeImage
                        src={img}
                        alt={`${product.name} angle ${idx + 2}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Final Close-Up Feature Shot */}
              {gallery[7] && (
                <div className="aspect-[4/3.6] bg-[#F6F6F6] overflow-hidden">
                  <SafeImage
                    src={gallery[7]}
                    alt={`${product.name} close-up macro`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Product Information & Purchase Panel */}
          <div className="lg:sticky lg:top-[100px] lg:self-start mt-6 lg:mt-0">
            <h1 className="font-serif text-[28px] sm:text-[32px] font-normal text-[#111111] leading-tight">
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-[20px] font-medium text-[#111111] tabular-nums">
                {formatNaira(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-[#999999] line-through tabular-nums">
                  {formatNaira(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="mt-5 text-[14px] text-[#666666] leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Specific Animated Status Icons (Eye Blinking, Fire Pulsing, Green Check Beeping) */}
            <div className="mt-6 space-y-3 text-[14px]">
              <div className="flex items-center gap-2.5 text-[#222222]">
                <Eye
                  className="w-5 h-5 text-[#111111] animate-eye-blink shrink-0"
                  strokeWidth={2}
                />
                <span>
                  <strong className="tabular-nums">{product.viewingCount}</strong> people are
                  viewing this right now
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-[#E53935]">
                <Flame
                  className="w-5 h-5 text-[#FF5722] fill-[#FF7043]/40 animate-fire-pulse shrink-0"
                  strokeWidth={2}
                />
                <span className="font-medium tabular-nums">
                  {product.soldLast15h} sold in last 15 hours
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-emerald-700 font-medium">
                <CheckCircle2
                  className="w-5 h-5 text-emerald-600 animate-check-beep shrink-0"
                  strokeWidth={2}
                />
                <span>{product.inStock ? 'In stock' : 'Made to order'}</span>
              </div>
            </div>

            {/* Variants */}
            {product.variants.map((variant) => (
              <div key={variant.label} className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                  {variant.label}:{' '}
                  <span className="text-[#111111]">{selectedOptions[variant.label]}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {variant.options.map((opt) => {
                    const active = selectedOptions[variant.label] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setSelectedOptions((prev) => ({ ...prev, [variant.label]: opt }))
                        }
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
            ))}

            {/* Qty + Add To Cart + Wishlist Heart */}
            <div className="mt-6 flex items-stretch gap-2.5">
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 h-12 bg-[#0A0A0A] text-white text-[14px] font-semibold hover:bg-[#2a2a2a] transition-colors cursor-pointer"
              >
                Add To Cart
              </button>
              <button
                type="button"
                onClick={handleWishlist}
                aria-label="Add to wishlist"
                className={`w-12 h-12 border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  wishlisted
                    ? 'border-[#F264B6] bg-[#FDF2F7] text-[#F264B6]'
                    : 'border-[#D4D4D4] text-[#111111] hover:border-[#111111]'
                }`}
              >
                <Heart className="w-5 h-5" fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Terms & Buy It Now */}
            <label className="mt-4 flex items-center gap-2.5 text-[13px] text-[#666666] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreedTerms}
                onChange={(e) => setAgreedTerms(e.target.checked)}
                className="w-4 h-4 accent-[#111111] cursor-pointer"
              />
              <span>
                I agree with the{' '}
                <Link
                  to="/contact"
                  className="text-[#111111] underline underline-offset-4 hover:text-[#F264B6]"
                >
                  terms and conditions
                </Link>
              </span>
            </label>

            <button
              type="button"
              onClick={handleBuyNow}
              className="mt-4 w-full h-12 border border-[#111111] bg-white text-[#111111] text-[14px] font-semibold hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              Buy It Now
            </button>

            {/* Ask Question / Share / Delivery & Return */}
            <div className="mt-6 pt-5 border-t border-[#EFEFEF] grid grid-cols-2 gap-y-3.5 text-[13px] text-[#333333]">
              <button
                type="button"
                onClick={() => setInfoModal('question')}
                className="inline-flex items-center gap-2 hover:text-[#F264B6] transition-colors cursor-pointer text-left"
              >
                <HelpCircle className="w-4 h-4" strokeWidth={1.7} />
                <span>Ask Question</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 hover:text-[#F264B6] transition-colors cursor-pointer text-left"
              >
                <Share2 className="w-4 h-4" strokeWidth={1.7} />
                <span>Share</span>
              </button>

              <button
                type="button"
                onClick={() => setInfoModal('delivery')}
                className="inline-flex items-center gap-2 hover:text-[#F264B6] transition-colors cursor-pointer text-left col-span-2"
              >
                <Truck className="w-4 h-4" strokeWidth={1.7} />
                <span>Delivery &amp; Return</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Description & Review Tabs */}
      <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-14">
        <div className="flex items-center gap-8 border-b border-[#DCDCDC]">
          <button
            type="button"
            onClick={() => setActiveTab('description')}
            className={`pb-3.5 font-serif text-[18px] transition-colors border-b-2 -mb-px cursor-pointer ${
              activeTab === 'description'
                ? 'border-[#111111] text-[#111111]'
                : 'border-transparent text-[#777777] hover:text-[#111111]'
            }`}
          >
            Description
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('review')}
            className={`pb-3.5 font-serif text-[18px] transition-colors border-b-2 -mb-px cursor-pointer ${
              activeTab === 'review'
                ? 'border-[#111111] text-[#111111]'
                : 'border-transparent text-[#777777] hover:text-[#111111]'
            }`}
          >
            Review ({product.reviewCount})
          </button>
        </div>

        <div className="pt-8 max-w-[920px] text-[15px] text-[#444444] leading-relaxed">
          {activeTab === 'description' ? (
            <div className="space-y-6">
              <p>{product.description}</p>
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-[#EFEFEF] text-sm">
                <div>
                  <dt className="text-[#888888] text-xs uppercase tracking-wider">Material</dt>
                  <dd className="mt-1 font-medium text-[#111111]">{product.specs.material}</dd>
                </div>
                <div>
                  <dt className="text-[#888888] text-xs uppercase tracking-wider">Finish</dt>
                  <dd className="mt-1 font-medium text-[#111111]">{product.specs.finish}</dd>
                </div>
                <div>
                  <dt className="text-[#888888] text-xs uppercase tracking-wider">Weight</dt>
                  <dd className="mt-1 font-medium text-[#111111] tabular-nums">
                    {product.specs.weight}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#888888] text-xs uppercase tracking-wider">Origin</dt>
                  <dd className="mt-1 font-medium text-[#111111]">{product.specs.origin}</dd>
                </div>
              </dl>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#EFEFEF]">
                <span className="text-3xl font-semibold text-[#111111] tabular-nums">
                  {product.rating.toFixed(1)}
                </span>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="w-4 h-4 fill-[#F264B6] text-[#F264B6]"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#777777] mt-0.5 tabular-nums">
                    Based on {product.reviewCount} verified buyer reviews
                  </p>
                </div>
              </div>
              <div className="space-y-5">
                <div className="pb-5 border-b border-[#EFEFEF]">
                  <p className="font-semibold text-[#111111] text-sm">Adaeze O. — Verified Buyer</p>
                  <p className="mt-1.5 text-sm text-[#555555]">
                    Even more luminous in person. The clasp feels substantial and the Solara
                    keepsake box made gifting effortless.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#111111] text-sm">Ngozi K. — Verified Buyer</p>
                  <p className="mt-1.5 text-sm text-[#555555]">
                    Delivered to Victoria Island within four hours. True craftsmanship and zero
                    skin irritation after wearing all week.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-341.5 mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <h2 className="font-serif text-3xl sm:text-[36px] font-normal text-center text-[#111111] mb-10">
          Related Products
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} alwaysShowIconsOnDesktop />
          ))}
        </div>
      </section>

      {/* Ask Question / Delivery & Return Modal */}
      {infoModal && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div
            onClick={() => setInfoModal(null)}
            className="absolute inset-0 bg-black/50"
          />
          <div className="relative bg-white max-w-md w-full p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setInfoModal(null)}
              aria-label="Close"
              className="absolute top-4 right-4 text-[#777777] hover:text-[#111111] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            {infoModal === 'delivery' ? (
              <div>
                <h3 className="font-serif text-2xl font-normal text-[#111111] mb-4">
                  Delivery &amp; Returns
                </h3>
                <ul className="space-y-3 text-sm text-[#555555] leading-relaxed">
                  <li>Same-day courier delivery across Lagos for orders placed before 2:00 PM.</li>
                  <li>Nationwide insured shipping takes 2–4 business days.</li>
                  <li>Unworn pieces may be returned or exchanged within 14 days in original packaging.</li>
                </ul>
              </div>
            ) : (
              <div>
                <h3 className="font-serif text-2xl font-normal text-[#111111] mb-3">
                  Ask About {product.name}
                </h3>
                <p className="text-sm text-[#666666] mb-5">
                  Our Lekki atelier stylists are happy to help with sizing, gifting notes, or bespoke orders.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInfoModal(null);
                    navigate('/contact');
                  }}
                  className="w-full h-11 bg-[#111111] text-white text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer"
                >
                  Contact Concierge
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}