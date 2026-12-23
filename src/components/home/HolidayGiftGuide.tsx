import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useUI } from '../../context/UIContext';
import { formatNaira } from '../../utils/format';
import { SafeImage } from '../common/SafeImage';

const GIFT_GUIDE_CONFIG = [
  { slug: 'aurora-gold-necklace', lifestyle: '/assets/solara/hgg_model_1.jpg' },
  { slug: 'victoria-statement', lifestyle: '/assets/solara/hgg_model_2.jpg' },
  { slug: 'golden-charm-bracelet', lifestyle: '/assets/solara/hgg_model_3.jpg' },
  { slug: 'bella-gold-bracelet', lifestyle: '/assets/solara/hgg_model_4.jpg' },
];

export function HolidayGiftGuide() {
  const { openQuickView } = useUI();

  const items = GIFT_GUIDE_CONFIG.map((cfg) => ({
    ...cfg,
    product: PRODUCTS.find((p) => p.slug === cfg.slug)!,
  })).filter((x) => Boolean(x.product));

  return (
    <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
      <h2 className="font-serif text-3xl sm:text-[36px] font-normal text-center text-[#111111] mb-10 sm:mb-12">
        The Holiday Gift Guide
      </h2>

      {/* Desktop 4-col grid / Mobile horizontal swipeable slider */}
      <div className="flex md:grid md:grid-cols-4 gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
        {items.map(({ product, lifestyle }) => (
          <article
            key={product.id}
            className="w-[74vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-start flex flex-col"
          >
            {/* Tall Editorial Lifestyle Image */}
            <Link
              to={`/product/${product.slug}`}
              className="group block aspect-[3/4.1] bg-[#EFEFEF] overflow-hidden"
            >
              <SafeImage
                src={lifestyle}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            {/* Bottom Strip with Thumbnail + Name + Price + Black Quick View Button */}
            <div className="pt-3 flex items-center gap-3">
              <Link
                to={`/product/${product.slug}`}
                className="w-16 h-16 sm:w-[70px] sm:h-[70px] bg-[#F2F2F2] shrink-0 overflow-hidden"
              >
                <SafeImage
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </Link>

              <div className="flex-1 min-w-0">
                <Link
                  to={`/product/${product.slug}`}
                  className="block text-[14px] font-semibold text-[#111111] leading-snug line-clamp-2 hover:underline"
                >
                  {product.name}
                </Link>
                <p className="mt-1 text-[13px] text-[#555555] tabular-nums">
                  {formatNaira(product.price)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openQuickView(product)}
                aria-label={`Quick view ${product.name}`}
                title="Quick View"
                className="w-10 h-10 bg-[#0A0A0A] text-white flex items-center justify-center shrink-0 hover:bg-[#333333] transition-colors cursor-pointer"
              >
                <Search className="w-[17px] h-[17px]" strokeWidth={1.9} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}