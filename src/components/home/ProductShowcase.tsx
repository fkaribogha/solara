import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../products/ProductCard';

type FilterTab = 'top-rating' | 'best-sellers' | 'featured';

const TABS: { key: FilterTab; label: string }[] = [
  { key: 'top-rating', label: 'TOP RATING' },
  { key: 'best-sellers', label: 'BEST SELLERS' },
  { key: 'featured', label: 'FEATURED PRODUCTS' },
];

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState<FilterTab>('top-rating');
  const [pageIdx, setPageIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((p) => p.collections.includes(activeTab));
    return list.length >= 4 ? list : PRODUCTS.slice(0, 8);
  }, [activeTab]);

  const maxSlides = Math.max(0, filteredProducts.length - 4);
  const totalDots = Math.min(4, Math.max(1, maxSlides + 1));

  const scrollDesktop = (direction: 'prev' | 'next') => {
    const nextIdx =
      direction === 'next'
        ? pageIdx >= maxSlides
          ? 0
          : pageIdx + 1
        : pageIdx <= 0
          ? maxSlides
          : pageIdx - 1;
    setPageIdx(nextIdx);
  };

  const scrollMobile = (direction: 'prev' | 'next') => {
    if (!trackRef.current) return;
    const delta = direction === 'next' ? 280 : -280;
    trackRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const handleTabChange = (tab: FilterTab) => {
    setActiveTab(tab);
    setPageIdx(0);
    if (trackRef.current) trackRef.current.scrollTo({ left: 0 });
  };

  return (
    <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
      {/* Centered Tabs matching homepage reference */}
      <div className="flex items-center justify-center flex-wrap gap-y-2 mb-10 sm:mb-12">
        {TABS.map((tab, idx) => {
          const active = tab.key === activeTab;
          return (
            <div key={tab.key} className="inline-flex items-center">
              {idx > 0 && (
                <span className="h-5 w-px bg-[#D8D8D8] mx-3 sm:mx-5" aria-hidden="true" />
              )}
              <button
                type="button"
                onClick={() => handleTabChange(tab.key)}
                className={`px-4 sm:px-6 py-2.5 text-[12px] sm:text-[13px] font-serif font-medium tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#E3E3E3] text-[#111111]'
                    : 'bg-transparent text-[#222222] hover:bg-[#F5F5F5]'
                }`}
              >
                {tab.label}
              </button>
            </div>
          );
        })}
      </div>

      {/* Desktop Carousel (navigation arrows appear on hover over the product section) */}
      <div className="hidden md:block relative group/showcase">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -mx-3"
            style={{
              transform: `translateX(-${pageIdx * 25}%)`,
            }}
          >
            {filteredProducts.map((product) => (
              <div key={product.id} className="w-1/4 shrink-0 px-3">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Hover-Revealed Slider Arrows */}
        {filteredProducts.length > 4 && (
          <>
            <button
              type="button"
              onClick={() => scrollDesktop('prev')}
              aria-label="Previous products"
              className="absolute -left-3 lg:-left-5 top-[38%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-[#DCDCDC] shadow-lg flex items-center justify-center text-[#111111] opacity-0 group-hover/showcase:opacity-100 hover:bg-[#111111] hover:text-white transition-all duration-250 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollDesktop('next')}
              aria-label="Next products"
              className="absolute -right-3 lg:-right-5 top-[38%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-[#DCDCDC] shadow-lg flex items-center justify-center text-[#111111] opacity-0 group-hover/showcase:opacity-100 hover:bg-[#111111] hover:text-white transition-all duration-250 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Thin Horizontal Line Pagination Bars matching homepage reference */}
        <div className="mt-10 flex items-center justify-center gap-5">
          {Array.from({ length: totalDots }).map((_, idx) => {
            const active =
              idx === Math.min(totalDots - 1, Math.round((pageIdx / Math.max(1, maxSlides)) * (totalDots - 1)));
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setPageIdx(Math.min(maxSlides, idx))}
                aria-label={`View product slide ${idx + 1}`}
                className={`h-[3px] w-16 sm:w-20 transition-colors cursor-pointer ${
                  active ? 'bg-[#111111]' : 'bg-[#D8D8D8] hover:bg-[#AAAAAA]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Mobile Horizontally Scrollable Product Slider */}
      <div className="md:hidden relative">
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-4 px-4"
        >
          {filteredProducts.map((product) => (
            <div key={product.id} className="w-[68vw] max-w-[260px] shrink-0 snap-start">
              <ProductCard product={product} showMobileQtyCart />
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollMobile('prev')}
            aria-label="Scroll left"
            className="w-9 h-9 rounded-full border border-[#DCDCDC] flex items-center justify-center text-[#111111]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollMobile('next')}
            aria-label="Scroll right"
            className="w-9 h-9 rounded-full border border-[#DCDCDC] flex items-center justify-center text-[#111111]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}