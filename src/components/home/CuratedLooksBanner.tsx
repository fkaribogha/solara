import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { formatNaira } from '../../utils/format';
import { SafeImage } from '../common/SafeImage';

export function CuratedLooksBanner() {
  const { addToCart } = useCart();
  const { showToast } = useUI();

  const featured = PRODUCTS.find((p) => p.slug === 'ornate-gemstone') || PRODUCTS[0];

  const handleAdd = () => {
    addToCart(featured, 1, undefined, true);
    showToast(`${featured.name} added to bag.`, 'success');
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#C2B5A7]">
      <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        <SafeImage
          src="/src/assets/images/banner_curated_looks_1798040581058.jpg"
          alt="Model wearing Ornate Gemstone statement necklace"
          className="absolute inset-0 w-full h-full object-cover object-right md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />

        <div className="relative z-10 max-w-[1366px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-14">
          <div className="max-w-[440px]">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-normal text-white leading-tight">
              Curated Looks For You
            </h2>
            <p className="mt-2.5 text-[15px] text-white/90">
              Explore styles to elevate your outfit
            </p>
            <Link
              to="/products?category=necklaces"
              className="mt-5 inline-block text-[14px] text-white underline underline-offset-4 hover:text-[#FDF2F7] transition-colors"
            >
              See All
            </Link>

            {/* Floating White Featured Product Card */}
            <div className="mt-8 bg-white p-3.5 sm:p-4 flex items-center gap-4 shadow-xl max-w-[400px]">
              <Link
                to={`/product/${featured.slug}`}
                className="w-[108px] h-[112px] sm:w-[136px] sm:h-[136px] bg-[#E5E5E5] shrink-0 overflow-hidden"
              >
                <SafeImage
                  src={featured.image}
                  alt={featured.name}
                  className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-300"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link
                  to={`/product/${featured.slug}`}
                  className="block text-[16px] sm:text-[18px] font-medium text-[#111111] leading-snug hover:underline"
                >
                  {featured.name}
                </Link>
                <p className="mt-1.5 text-[15px] text-[#333333] tabular-nums">
                  {formatNaira(featured.price)}
                </p>
                <button
                  type="button"
                  onClick={handleAdd}
                  className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111111] hover:text-[#F264B6] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={2} />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
