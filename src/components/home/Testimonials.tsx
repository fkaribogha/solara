import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';
import { formatNaira } from '../../utils/format';
import { SafeImage } from '../common/SafeImage';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const maxIndex = Math.max(0, TESTIMONIALS.length - 2);

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  return (
    <section className="w-full bg-[#FDF2F7] py-16 sm:py-24">
      <div className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10">
        <h2 className="font-serif text-3xl sm:text-[36px] font-normal text-center text-[#111111] mb-10 sm:mb-12">
          Happy Customers
        </h2>

        {/* Desktop Carousel with Hover-Revealed Arrows */}
        <div className="hidden md:block relative group/testimonials">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -mx-3.5"
              style={{ transform: `translateX(-${index * 50}%)` }}
            >
              {TESTIMONIALS.map((item) => (
                <div key={item.id} className="w-1/2 shrink-0 px-3.5">
                  <article className="bg-white p-8 lg:p-10 h-full flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex-1 min-w-0">
                        {/* Pink Stars */}
                        <div className="flex items-center gap-1.5 mb-6" aria-label={`${item.rating} out of 5 stars`}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-5 h-5 ${
                                star <= item.rating
                                  ? 'fill-[#F264B6] text-[#F264B6]'
                                  : 'fill-[#CCCCCC] text-[#CCCCCC]'
                              }`}
                            />
                          ))}
                        </div>

                        <h3 className="font-serif text-[22px] font-normal text-[#111111]">
                          {item.headline}
                        </h3>
                        <p className="mt-2.5 text-[15px] text-[#555555] leading-relaxed">
                          {item.quote}
                        </p>

                        <div className="mt-7">
                          <p className="text-[15px] font-semibold text-[#111111]">
                            {item.customerName}
                          </p>
                          <p className="text-[13px] text-[#777777] mt-0.5">
                            {item.customerRole}
                          </p>
                        </div>
                      </div>

                      <div className="w-[152px] h-[196px] shrink-0 overflow-hidden bg-[#F5F5F5]">
                        <SafeImage
                          src={item.customerImage}
                          alt={item.customerName}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#DCDCDC] flex items-center gap-4">
                      <Link
                        to={`/product/${item.productSlug}`}
                        className="w-20 h-20 bg-[#F2F2F2] shrink-0 overflow-hidden"
                      >
                        <SafeImage
                          src={item.productImage}
                          alt={item.productName}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/product/${item.productSlug}`}
                          className="text-[16px] font-semibold text-[#111111] hover:underline block truncate"
                        >
                          {item.productName}
                        </Link>
                        <div className="mt-1 flex items-center gap-2.5 text-[14px] tabular-nums">
                          <span className="text-[#999999] line-through">
                            {formatNaira(item.originalPrice)}
                          </span>
                          <span className="text-[#111111] font-medium">
                            {formatNaira(item.salePrice)}
                          </span>
                        </div>
                      </div>
                      <Link
                        to={`/product/${item.productSlug}`}
                        aria-label={`View ${item.productName}`}
                        className="w-11 h-11 rounded-full border border-[#111111] flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors shrink-0"
                      >
                        <ArrowUpRight className="w-5 h-5" strokeWidth={1.8} />
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Hover-Revealed Desktop Navigation Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonials"
            className="absolute -left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-[#DCDCDC] shadow-lg flex items-center justify-center text-[#111111] opacity-0 group-hover/testimonials:opacity-100 hover:bg-[#111111] hover:text-white transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonials"
            className="absolute -right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-[#DCDCDC] shadow-lg flex items-center justify-center text-[#111111] opacity-0 group-hover/testimonials:opacity-100 hover:bg-[#111111] hover:text-white transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Swipeable Horizontal Testimonial Slider */}
        <div
          ref={trackRef}
          className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2"
        >
          {TESTIMONIALS.map((item) => (
            <article
              key={`mob-${item.id}`}
              className="w-[86vw] max-w-[340px] shrink-0 snap-start bg-white p-6 flex flex-col justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= item.rating
                            ? 'fill-[#F264B6] text-[#F264B6]'
                            : 'fill-[#CCCCCC] text-[#CCCCCC]'
                        }`}
                      />
                    ))}
                  </div>
                  <h3 className="font-serif text-lg font-normal text-[#111111]">
                    {item.headline}
                  </h3>
                  <p className="mt-2 text-xs text-[#555555] leading-relaxed">
                    {item.quote}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[#111111]">
                    {item.customerName}
                  </p>
                  <p className="text-xs text-[#777777]">{item.customerRole}</p>
                </div>
                <div className="w-20 h-24 shrink-0 overflow-hidden bg-[#F5F5F5]">
                  <SafeImage
                    src={item.customerImage}
                    alt={item.customerName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E5E5E5] flex items-center gap-3">
                <img
                  src={item.productImage}
                  alt={item.productName}
                  className="w-12 h-12 object-cover bg-[#F2F2F2] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#111111] truncate">
                    {item.productName}
                  </p>
                  <p className="text-xs tabular-nums text-[#555555]">
                    {formatNaira(item.salePrice)}
                  </p>
                </div>
                <Link
                  to={`/product/${item.productSlug}`}
                  aria-label={`View ${item.productName}`}
                  className="w-9 h-9 rounded-full border border-[#111111] flex items-center justify-center shrink-0"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
