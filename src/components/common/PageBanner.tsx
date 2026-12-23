import { Link } from 'react-router-dom';
import { SafeImage } from './SafeImage';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageBannerProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
  className?: string;
}

export function PageBanner({
  title,
  breadcrumbs,
  children,
  className = '',
}: PageBannerProps) {
  return (
    <section
      className={`relative w-full overflow-hidden border-b border-[#F2E9ED] ${className}`}
    >
      <SafeImage
        src="/src/assets/images/banner_macro_blush_1798040583332.jpg"
        alt={`${title} banner`}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-white/45" />
      <div className="relative z-10 max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#111111] tracking-tight">
          {title}
        </h1>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mt-3 flex items-center justify-center gap-2.5 text-sm text-[#444444]"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-2.5">
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="underline underline-offset-4 hover:text-[#111111] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#111111]">{crumb.label}</span>
                )}
                {idx < breadcrumbs.length - 1 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" aria-hidden="true" />
                )}
              </span>
            ))}
          </nav>
        )}
        {children}
      </div>
    </section>
  );
}