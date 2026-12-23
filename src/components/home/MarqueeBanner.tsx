const MARQUEE_PHRASES = [
  'Jeweler Craft',
  'Your Sparkle Forever',
  'Timeless Solara',
  'Crafted for Radiance',
];

function FourPointSparkle() {
  return (
    <svg
      className="w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 shrink-0 text-[#F264B6]"
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M32 2C34 20 44 30 62 32C44 34 34 44 32 62C30 44 20 34 2 32C20 30 30 20 32 2Z" />
    </svg>
  );
}

export function MarqueeBanner() {
  return (
    <section
      aria-label="Brand statement marquee"
      className="w-full py-10 sm:py-14 md:py-16 overflow-hidden border-y border-[#F3ECEF] bg-white"
    >
      <div className="animate-marquee-slow items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {MARQUEE_PHRASES.map((phrase, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
                <FourPointSparkle />
                <span className="font-serif text-4xl sm:text-5xl md:text-[62px] font-normal text-[#111111] whitespace-nowrap tracking-tight">
                  {phrase}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}