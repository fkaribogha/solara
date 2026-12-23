import { Link } from 'react-router-dom';
import { HeroSlider } from '../components/home/HeroSlider';
import { PROMO_QUAD } from '../data/products';
import { SafeImage } from '../components/common/SafeImage';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { MarqueeBanner } from '../components/home/MarqueeBanner';
import { CuratedLooksBanner } from '../components/home/CuratedLooksBanner';
import { HolidayGiftGuide } from '../components/home/HolidayGiftGuide';
import { Testimonials } from '../components/home/Testimonials';
import { JournalPreview } from '../components/home/JournalPreview';


export function HomePage() {
  return (
    <div className="bg-white">
      {/* A. Automatic Hero Image Slider with 3 circular indicators */}
      <HeroSlider />

      {/* 4-Card Vertical Promo Grid matching homepage reference */}
      <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PROMO_QUAD.map((card) => (
            <Link
              key={card.id}
              to={card.href}
              className="group relative aspect-[3/4.6] overflow-hidden bg-[#1a1a1a] block"
            >
              <SafeImage
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8 text-center flex flex-col items-center">
                <h2 className="font-serif text-lg sm:text-[23px] font-normal text-white leading-snug">
                  {card.title}
                </h2>
                <span className="mt-3 sm:mt-4 inline-flex items-center justify-center px-5 sm:px-7 h-9 sm:h-10 border border-white text-white text-[11px] sm:text-[12px] font-medium tracking-[0.06em] group-hover:bg-white group-hover:text-[#111111] transition-colors">
                  {card.ctaLabel}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* B. Product Showcase — Top Rating / Best Sellers / Featured Products */}
      <ProductShowcase />

      {/* C. Continuous Editorial Marquee Banner */}
      <MarqueeBanner />

      {/* D. Curated Looks For You Editorial Banner */}
      <CuratedLooksBanner />

      {/* E. The Holiday Gift Guide */}
      <HolidayGiftGuide />

      {/* F. Happy Customers */}
      <Testimonials />

      {/* G. From The Journal */}
      <JournalPreview />
    </div>
  );
}