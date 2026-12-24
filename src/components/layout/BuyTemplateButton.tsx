import { BUY_TEMPLATE_URL } from '../../utils/format';

export function BuyTemplateButton() {
  return (
    <a
      href={BUY_TEMPLATE_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Buy this template for ₦350,000"
      className="group fixed right-0 bottom-20 md:bottom-auto md:top-[58%] md:-translate-y-1/2 z-[45] flex flex-col items-start gap-0.5 pl-4 pr-3.5 py-2.5 md:pl-5 md:pr-5 md:py-3 rounded-l-full bg-black/80 hover:bg-black/95 backdrop-blur-md border border-r-0 border-white/20 text-white shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-all duration-300 hover:pr-6"
    >
      <div className="flex items-center gap-2">
        {/* WhatsApp Green Circle Icon matching reference */}
        <span className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#25D366] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
          <svg
            className="w-4 h-4 md:w-[18px] md:h-[18px] fill-white"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.2-4.96-4.39-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.14.46.12.63-.07.17-.19.72-.85.91-1.14.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.36z" />
          </svg>
        </span>
        <span className="flex flex-col leading-[1.05] text-[10px] md:text-[11px] font-bold tracking-[0.06em] uppercase">
          <span>BUY THIS</span>
          <span>TEMPLATE</span>
        </span>
      </div>
      <span className="pl-2 md:pl-3 text-[14px] md:text-[16px] font-medium tracking-[0.14em] tabular-nums text-white/95">
        ₦350,000
      </span>
    </a>
  );
}