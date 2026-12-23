import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HERO_SLIDES } from '../../data/products';
import { SafeImage } from '../common/SafeImage';

const SLIDE_DURATION_MS = 6000;
const RING_RADIUS = 30;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressKey, setProgressKey] = useState(0);

  const goToSlide = useCallback((idx: number) => {
    setActiveIndex(idx);
    setProgressKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      setProgressKey((k) => k + 1);
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, progressKey]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section className="relative w-full pt-16 md:pt-0 bg-white">
      {/* Desktop Full-Bleed Hero & Mobile Stacked Top Photo */}
      <div className="relative w-full h-[360px] sm:h-[440px] md:h-[680px] lg:h-[740px] overflow-hidden bg-[#E854A8]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0.25, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <SafeImage
              src={activeSlide.image}
              alt={activeSlide.title}
              className="w-full h-full object-cover object-center"
            />
            {/* Measured gradient scrim for crisp legibility on desktop */}
            <div
              className={`hidden md:block absolute inset-0 ${
                activeSlide.theme === 'pink'
                  ? 'bg-gradient-to-r from-[#58163A]/55 via-[#58163A]/20 to-transparent'
                  : 'bg-gradient-to-r from-black/70 via-black/30 to-transparent'
              }`}
            />
            <div className="hidden md:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/35 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Desktop Overlaid Copy & Circular Progress Indicators */}
        <div className="hidden md:flex relative z-10 max-w-[1366px] mx-auto h-full px-10 flex-col justify-center">
          <div className="max-w-[540px] pt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${activeSlide.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="font-serif text-[46px] lg:text-[56px] leading-[1.12] font-normal text-white tracking-tight">
                  {activeSlide.title}
                </h1>
                <p className="mt-5 text-[18px] text-white/95 font-normal">
                  {activeSlide.subtitle}
                </p>
                <Link
                  to={activeSlide.ctaLink}
                  className="mt-8 inline-flex items-center justify-center px-8 h-[50px] border border-white text-white text-[13px] font-medium tracking-[0.08em] hover:bg-white hover:text-[#111111] transition-colors"
                >
                  {activeSlide.ctaLabel}
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3 Circular Image Indicators (bottom right) */}
          <div className="absolute right-10 bottom-10 flex items-center gap-6">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                  className="relative w-[72px] h-[72px] rounded-full flex items-center justify-center cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {/* Circular Image Thumbnail */}
                  <div className="w-[56px] h-[56px] rounded-full overflow-hidden border border-white/40 bg-black">
                    <SafeImage
                      src={slide.thumbnail}
                      alt={slide.title}
                      className={`w-full h-full object-cover transition-transform duration-300 ${
                        isActive ? 'scale-105' : 'group-hover:scale-110'
                      }`}
                    />
                  </div>

                  {/* Active White Center Overlay with Slide Number + Animated Progress Ring */}
                  {isActive && (
                    <>
                      <div className="absolute w-[44px] h-[44px] rounded-full bg-white text-[#111111] flex items-center justify-center text-[15px] font-bold tabular-nums shadow-sm">
                        {slide.number}
                      </div>
                      <svg
                        key={`ring-${progressKey}`}
                        className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                        viewBox="0 0 72 72"
                      >
                        <circle
                          cx="36"
                          cy="36"
                          r={RING_RADIUS}
                          fill="none"
                          stroke="rgba(255,255,255,0.35)"
                          strokeWidth="2.5"
                        />
                        <motion.circle
                          cx="36"
                          cy="36"
                          r={RING_RADIUS}
                          fill="none"
                          stroke="#111111"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray={RING_CIRCUMFERENCE}
                          initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                          animate={{ strokeDashoffset: 0 }}
                          transition={{
                            duration: SLIDE_DURATION_MS / 1000,
                            ease: 'linear',
                          }}
                        />
                      </svg>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Content Area Below Image — matches solara-mobile-ui_be585e79.png */}
      <div className="md:hidden px-5 pt-8 pb-10 text-center bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={`mob-copy-${activeSlide.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="font-serif text-[32px] leading-[1.2] font-normal text-[#111111]">
              {activeSlide.title}
            </h1>
            <p className="mt-3 text-[16px] text-[#333333]">
              {activeSlide.subtitle}
            </p>
            <Link
              to={activeSlide.ctaLink}
              className="mt-7 inline-flex items-center justify-center px-9 h-12 border border-[#111111] text-[#111111] text-[13px] font-medium tracking-[0.06em] hover:bg-[#111111] hover:text-white transition-colors"
            >
              {activeSlide.ctaLabel}
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Mobile 3 Circular Image Indicators */}
        <div className="mt-9 flex items-center justify-center gap-6">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`mob-${slide.id}`}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Select slide ${idx + 1}`}
                className="relative w-[68px] h-[68px] rounded-full flex items-center justify-center cursor-pointer"
              >
                <div className="w-[54px] h-[54px] rounded-full overflow-hidden border border-[#E5E5E5] bg-black">
                  <SafeImage
                    src={slide.thumbnail}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {isActive && (
                  <>
                    <div className="absolute w-[42px] h-[42px] rounded-full bg-white text-[#111111] flex items-center justify-center text-[14px] font-bold tabular-nums shadow-sm">
                      {slide.number}
                    </div>
                    <svg
                      key={`mob-ring-${progressKey}`}
                      className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                      viewBox="0 0 72 72"
                    >
                      <circle
                        cx="36"
                        cy="36"
                        r={RING_RADIUS}
                        fill="none"
                        stroke="#E5E5E5"
                        strokeWidth="2.5"
                      />
                      <motion.circle
                        cx="36"
                        cy="36"
                        r={RING_RADIUS}
                        fill="none"
                        stroke="#111111"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={RING_CIRCUMFERENCE}
                        initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{
                          duration: SLIDE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                      />
                    </svg>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}