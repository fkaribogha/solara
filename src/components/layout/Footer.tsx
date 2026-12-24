import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUI } from '../../context/UIContext';
import { STORE_ADDRESS, STORE_EMAIL } from '../../utils/format';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useUI();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      showToast('Please enter a valid email address.', 'info');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to Solara. You are now subscribed.', 'success');
  };

  return (
    <footer
      id="solara-footer"
      className="bg-white border-t border-[#E5E5E5] text-[#111111] mt-16 md:mt-24"
    >
      {/* Top Bar: Wordmark + Social Icons */}
      <div className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-[#E5E5E5]">
        <Link
          to="/"
          className="font-brand text-[30px] leading-none text-[#111111]"
        >
          Solara
        </Link>

        <div className="flex items-center gap-4">
          {/* Facebook */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Solara on Facebook"
            className="w-10 h-10 rounded-full border border-[#DCDCDC] flex items-center justify-center hover:border-[#111111] transition-colors"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
            </svg>
          </a>
          {/* X */}
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Solara on X"
            className="w-10 h-10 rounded-full border border-[#DCDCDC] flex items-center justify-center hover:border-[#111111] transition-colors"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.2 2.25h3.3l-7.2 8.23L22.75 21.75h-6.64l-5.2-6.8-5.95 6.8H1.65l7.7-8.8L1.25 2.25h6.8l4.7 6.2 5.45-6.2zm-1.16 17.52h1.83L7.05 4.13H5.09l11.95 15.64z" />
            </svg>
          </a>
          {/* WhatsApp */}
          <a
            href="https://wa.me/2348094567821"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Solara on WhatsApp"
            className="w-10 h-10 rounded-full border border-[#DCDCDC] flex items-center justify-center hover:border-[#111111] transition-colors"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.2-4.96-4.39-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.14.46.12.63-.07.17-.19.72-.85.91-1.14.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.36z" />
            </svg>
          </a>
          {/* TikTok */}
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Solara on TikTok"
            className="w-10 h-10 rounded-full border border-[#DCDCDC] flex items-center justify-center hover:border-[#111111] transition-colors"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Main 3-Column Footer Grid */}
      <div className="max-w-[1366px] mx-auto grid grid-cols-1 md:grid-cols-3 border-b border-[#E5E5E5]">
        {/* Business Contact */}
        <div className="px-6 sm:px-10 py-10 md:py-14 md:border-r border-b md:border-b-0 border-[#E5E5E5]">
          <h3 className="font-serif text-[19px] font-normal text-[#111111] mb-5">
            Business Contact
          </h3>
          <div className="space-y-4 text-[14px] text-[#333333] leading-relaxed">
            <p>{STORE_ADDRESS}</p>
            <p className="tabular-nums">(234) 809 456 7821</p>
            <p>
              <a
                href={`mailto:${STORE_EMAIL}`}
                className="hover:underline underline-offset-4"
              >
                {STORE_EMAIL}
              </a>
            </p>
            <div className="pt-4">
              <Link
                to="/contact"
                className="inline-block text-[14px] underline underline-offset-8 decoration-[#111111] hover:text-[#F264B6] hover:decoration-[#F264B6] transition-colors"
              >
                Get direction
              </Link>
            </div>
          </div>
        </div>

        {/* Subscribe Newsletter */}
        <div className="px-6 sm:px-10 py-10 md:py-14 md:border-r border-b md:border-b-0 border-[#E5E5E5] flex flex-col items-center text-center justify-center">
          <h3 className="font-serif text-[19px] font-normal text-[#111111] mb-4">
            Subscribe Newsletter
          </h3>
          <p className="text-[14px] text-[#666666] max-w-[260px] leading-relaxed mb-7">
            Register to read the latest news, offers and events of Solara
          </p>
          <form onSubmit={handleSubscribe} className="w-full max-w-[330px] flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              aria-label="Email Address"
              className="flex-1 min-w-0 h-12 px-4 border border-[#D4D4D4] border-r-0 text-[13px] placeholder:text-[#888888] focus:outline-none focus:border-[#111111]"
            />
            <button
              type="submit"
              className="h-12 px-5 bg-[#0A0A0A] text-white text-[12px] font-semibold tracking-[0.06em] hover:bg-[#2a2a2a] transition-colors shrink-0 cursor-pointer"
            >
              SUBSCRIBE
            </button>
          </form>
          {subscribed && (
            <p className="mt-3 text-xs text-emerald-700 font-medium">
              Thank you for joining the Solara circle.
            </p>
          )}
        </div>

        {/* Information & Company */}
        <div className="px-6 sm:px-10 py-10 md:py-14 grid grid-cols-2 gap-8">
          <div>
            <h3 className="font-serif text-[19px] font-normal text-[#111111] mb-5">
              Information
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#666666]">
              <li>
                <Link to="/account" className="hover:text-[#111111] transition-colors">
                  Account
                </Link>
              </li>
              <li>
                <Link to="/account?tab=orders" className="hover:text-[#111111] transition-colors">
                  Order History
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#111111] transition-colors">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/products?sale=true" className="hover:text-[#111111] transition-colors">
                  Specials
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-[19px] font-normal text-[#111111] mb-5">
              Company
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#666666]">
              <li>
                <Link to="/contact" className="hover:text-[#111111] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#111111] transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#111111] transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright + Payment Badges */}
      <div className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#666666]">
        <p className="text-center sm:text-left">
          © 2026 Designed and Created by{' '}
          <Link
            to="/contact"
            className="font-semibold text-[#111111] underline underline-offset-4"
          >
            Fkay Aribogha
          </Link>
          . All rights reserved
        </p>

        <div className="flex items-center gap-4 shrink-0" aria-label="Accepted payment methods">
          {/* Mastercard mark */}
          <span className="inline-flex items-center" title="Mastercard">
            <span className="w-5 h-5 rounded-full bg-[#EB001B]" />
            <span className="w-5 h-5 rounded-full bg-[#F79E1B] -ml-2 opacity-90" />
          </span>
          {/* VISA wordmark */}
          <span className="font-sans font-extrabold italic text-[17px] tracking-tight text-[#1434CB]">
            VISA
          </span>
          {/* Paystack mark */}
          <span className="inline-flex items-center gap-1.5" title="Paystack">
            <span className="inline-flex flex-col gap-[2px]">
              <span className="w-3.5 h-[2.5px] bg-[#0BA4DB] rounded-full" />
              <span className="w-3.5 h-[2.5px] bg-[#0BA4DB] rounded-full" />
              <span className="w-2.5 h-[2.5px] bg-[#0BA4DB] rounded-full" />
            </span>
            <span className="font-sans font-bold text-[15px] tracking-tight text-[#011B33]">
              paystack
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}