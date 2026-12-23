import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  Package,
  Gem,
  RotateCcw,
  MessageCircle,
} from 'lucide-react';
import { STORE_ADDRESS, STORE_EMAIL, STORE_PHONE } from '../utils/format';
import { useUI } from '../context/UIContext';
import { SafeImage } from '../components/common/SafeImage';

export function ContactPage() {
  const { showToast } = useUI();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim() || !form.email.includes('@')) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please specify a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please share at least a short message (10+ characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({ fullName: '', email: '', subject: '', message: '' });
    showToast('Your message has been received by our concierge.', 'success');
  };

  return (
    <div className="pt-16 md:pt-[76px] bg-white">
      {/* A. Editorial Contact Hero */}
      <section className="relative overflow-hidden bg-[#FDF2F7] border-b border-[#F2E2EA]">
        <div className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F264B6] mb-4">
              Solara Concierge
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-normal text-[#111111] leading-[1.12]">
              WE&apos;RE HERE FOR YOU
            </h1>
            <p className="mt-5 text-[16px] text-[#555555] leading-relaxed max-w-[500px]">
              Whether you are choosing an engagement solitaire, inquiring about bespoke sizing, or tracking an upcoming celebration gift, our Lekki atelier team is delighted to assist.
            </p>
          </div>
          <div className="aspect-[16/10] bg-[#EAEAEA] overflow-hidden shadow-lg">
            <SafeImage
              src="/src/assets/images/banner_curated_looks_1798040581058.jpg"
              alt="Solara fine jewelry concierge"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* B. Contact Info + C. Editorial Contact Form */}
      <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 lg:gap-16 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-2xl sm:text-[30px] font-normal text-[#111111]">
                Visit or Reach Us
              </h2>
              <p className="mt-2.5 text-sm text-[#666666] leading-relaxed">
                Private styling appointments are available Monday through Saturday at our flagship showroom.
              </p>
            </div>

            <div className="space-y-6 border-t border-[#E5E5E5] pt-7 text-sm">
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 bg-[#FDF2F7] text-[#111111] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-semibold text-[#111111]">Email Address</p>
                  <a
                    href={`mailto:${STORE_EMAIL}`}
                    className="mt-1 block text-[#555555] hover:underline"
                  >
                    {STORE_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 bg-[#FDF2F7] text-[#111111] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-semibold text-[#111111]">Phone Number</p>
                  <p className="mt-1 text-[#555555] tabular-nums">{STORE_PHONE}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 bg-[#FDF2F7] text-[#111111] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-semibold text-[#111111]">Store Address</p>
                  <p className="mt-1 text-[#555555]">{STORE_ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 bg-[#FDF2F7] text-[#111111] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-semibold text-[#111111]">Business Hours</p>
                  <p className="mt-1 text-[#555555]">Mon – Sat: 9:30 AM – 7:00 PM WAT</p>
                  <p className="text-[#777777] text-xs mt-0.5">Sun: By Private Appointment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border border-[#E5E5E5] p-6 sm:p-10 lg:p-12 bg-white">
            <h2 className="font-serif text-2xl sm:text-[30px] font-normal text-[#111111] mb-2">
              Send a Private Inquiry
            </h2>
            <p className="text-sm text-[#666666] mb-8">
              We respond to every message within one business day.
            </p>

            {submitted ? (
              <div className="py-12 text-center bg-[#FDF2F7] px-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="font-serif text-2xl font-normal text-[#111111]">
                  Thank You for Reaching Out
                </h3>
                <p className="mt-2.5 text-sm text-[#555555] max-w-md mx-auto">
                  Your message has been delivered to our Lekki concierge team. A jewelry specialist will reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 px-8 h-11 border border-[#111111] text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Adaeze Okafor"
                      className={`w-full h-12 px-4 border text-sm focus:outline-none focus:border-[#111111] ${
                        errors.fullName ? 'border-red-500' : 'border-[#D4D4D4]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={`w-full h-12 px-4 border text-sm focus:outline-none focus:border-[#111111] ${
                        errors.email ? 'border-red-500' : 'border-[#D4D4D4]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Order inquiry, sizing guidance, or bridal consultation"
                    className={`w-full h-12 px-4 border text-sm focus:outline-none focus:border-[#111111] ${
                      errors.subject ? 'border-red-500' : 'border-[#D4D4D4]'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us how we may assist you..."
                    className={`w-full p-4 border text-sm focus:outline-none focus:border-[#111111] resize-none ${
                      errors.message ? 'border-red-500' : 'border-[#D4D4D4]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="px-10 h-12 bg-[#0A0A0A] text-white text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#2a2a2a] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* D. Customer Support Information */}
      <section className="border-t border-[#EFEFEF] bg-[#FAFAFA] py-16">
        <div className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <Package className="w-6 h-6 text-[#111111] mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-lg font-normal text-[#111111]">
                Orders &amp; Deliveries
              </h3>
              <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                Same-day Lagos dispatch before 2 PM and insured nationwide courier shipping in 2–4 business days.
              </p>
            </div>
            <div>
              <Gem className="w-6 h-6 text-[#111111] mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-lg font-normal text-[#111111]">
                Product Enquiries
              </h3>
              <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                Request ring-size guidance, stone comparisons, gift wrapping, or bespoke engravings on signature pieces.
              </p>
            </div>
            <div>
              <RotateCcw className="w-6 h-6 text-[#111111] mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-lg font-normal text-[#111111]">
                Returns &amp; Exchanges
              </h3>
              <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                Unworn jewelry may be exchanged or returned within 14 days inside the original Solara keepsake box.
              </p>
            </div>
            <div>
              <MessageCircle className="w-6 h-6 text-[#111111] mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-lg font-normal text-[#111111]">
                General Support
              </h3>
              <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                Reach our team via email, phone, or WhatsApp concierge for real-time assistance with your order.
              </p>
            </div>
          </div>

          {/* E. Continue Shopping CTA */}
          <div className="mt-14 pt-10 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-serif text-2xl font-normal text-[#111111]">
              Ready to discover your next heirloom?
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-3 px-9 h-12 bg-[#0A0A0A] text-white text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#2a2a2a] transition-colors shrink-0"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}