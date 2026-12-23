import { useMemo, useState, useRef, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { formatNaira } from '../utils/format';
import type { BrandName, ProductCategorySlug } from '../types';
import { PRODUCTS } from '../data/products';
import { BRANDS, CATEGORIES } from '../data/categories';
import { PageBanner } from '../components/common/PageBanner';
import { SafeImage } from '../components/common/SafeImage';
import { ProductCard } from '../components/products/ProductCard';

type SortKey = 'az' | 'price-asc' | 'price-desc' | 'rating' | 'sale';

const ITEMS_PER_PAGE = 12;

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') as ProductCategorySlug | null;
  const initialSale = searchParams.get('sale') === 'true';

  const [selectedCategory, setSelectedCategory] = useState<ProductCategorySlug | 'all'>(
    initialCat || 'all'
  );
  const [selectedBrand, setSelectedBrand] = useState<BrandName | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(300000);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('az');
  const [currentPage, setCurrentPage] = useState(1);
  const [onlySale, setOnlySale] = useState(initialSale);

  const [openCatFilter, setOpenCatFilter] = useState(true);
  const [openBrandFilter, setOpenBrandFilter] = useState(true);
  const [openPriceFilter, setOpenPriceFilter] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const catTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category') as ProductCategorySlug | null;
    const paramSale = searchParams.get('sale') === 'true';
    setSelectedCategory(paramCat || 'all');
    setOnlySale(paramSale);
    setCurrentPage(1);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      if (p.price > maxPrice) return false;
      if (onlySale && !p.onSale) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q) &&
        !p.categoryLabel.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...list].sort((a, b) => b.rating - a.rating);
      case 'sale':
        return [...list].sort((a, b) => (b.onSale ? 1 : 0) - (a.onSale ? 1 : 0));
      case 'az':
      default:
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
  }, [selectedCategory, selectedBrand, maxPrice, onlySale, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategorySelect = (slug: ProductCategorySlug | 'all') => {
    setSelectedCategory(slug);
    setOnlySale(false);
    setCurrentPage(1);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    next.delete('sale');
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setMaxPrice(300000);
    setSearchQuery('');
    setOnlySale(false);
    setSortBy('az');
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
  };

  const scrollCats = (dir: 'prev' | 'next') => {
    catTrackRef.current?.scrollBy({ left: dir === 'next' ? 220 : -220, behavior: 'smooth' });
  };

  const filterSidebarContent = (
    <div className="space-y-7">
      {/* Search inside catalog */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#777777] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
          placeholder="Search jewelry..."
          aria-label="Search jewelry"
          className="w-full h-11 pl-9 pr-3 border border-[#DCDCDC] text-sm placeholder:text-[#999999] focus:outline-none focus:border-[#111111]"
        />
      </div>

      {/* Categories */}
      <div className="border-t border-[#E5E5E5] pt-5">
        <button
          type="button"
          onClick={() => setOpenCatFilter((p) => !p)}
          className="w-full flex items-center justify-between font-serif text-[20px] font-normal text-[#111111] mb-4 cursor-pointer"
        >
          <span>Categories</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${openCatFilter ? '' : '-rotate-90'}`}
          />
        </button>
        {openCatFilter && (
          <ul className="space-y-3 text-[14px]">
            <li>
              <button
                type="button"
                onClick={() => handleCategorySelect('all')}
                className={`flex items-center gap-3 w-full text-left cursor-pointer ${
                  selectedCategory === 'all' ? 'text-[#111111] font-medium' : 'text-[#666666] hover:text-[#111111]'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedCategory === 'all' ? 'border-[#F264B6]' : 'border-[#BDBDBD]'
                  }`}
                >
                  {selectedCategory === 'all' && (
                    <span className="w-2 h-2 rounded-full bg-[#F264B6]" />
                  )}
                </span>
                <span>All Categories ({PRODUCTS.length})</span>
              </button>
            </li>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect(cat.slug)}
                    className={`flex items-center gap-3 w-full text-left cursor-pointer ${
                      active ? 'text-[#111111] font-medium' : 'text-[#666666] hover:text-[#111111]'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        active ? 'border-[#F264B6]' : 'border-[#BDBDBD]'
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-[#F264B6]" />}
                    </span>
                    <span className="tabular-nums">
                      {cat.name} ({cat.count})
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Brand */}
      <div className="border-t border-[#E5E5E5] pt-5">
        <button
          type="button"
          onClick={() => setOpenBrandFilter((p) => !p)}
          className="w-full flex items-center justify-between font-serif text-[20px] font-normal text-[#111111] mb-4 cursor-pointer"
        >
          <span>Brand</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${openBrandFilter ? '' : '-rotate-90'}`}
          />
        </button>
        {openBrandFilter && (
          <ul className="space-y-3 text-[14px]">
            <li>
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand('all');
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-3 w-full text-left cursor-pointer ${
                  selectedBrand === 'all' ? 'text-[#111111] font-medium' : 'text-[#666666] hover:text-[#111111]'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedBrand === 'all' ? 'border-[#F264B6]' : 'border-[#BDBDBD]'
                  }`}
                >
                  {selectedBrand === 'all' && (
                    <span className="w-2 h-2 rounded-full bg-[#F264B6]" />
                  )}
                </span>
                <span>All Brands</span>
              </button>
            </li>
            {BRANDS.map((brand) => {
              const active = selectedBrand === brand.name;
              return (
                <li key={brand.name}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBrand(brand.name);
                      setCurrentPage(1);
                    }}
                    className={`flex items-center gap-3 w-full text-left cursor-pointer ${
                      active ? 'text-[#111111] font-medium' : 'text-[#666666] hover:text-[#111111]'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        active ? 'border-[#F264B6]' : 'border-[#BDBDBD]'
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-[#F264B6]" />}
                    </span>
                    <span className="tabular-nums">
                      {brand.name} ({brand.count})
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Price Range */}
      <div className="border-t border-[#E5E5E5] pt-5">
        <button
          type="button"
          onClick={() => setOpenPriceFilter((p) => !p)}
          className="w-full flex items-center justify-between font-serif text-[20px] font-normal text-[#111111] mb-5 cursor-pointer"
        >
          <span>Price</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${openPriceFilter ? '' : '-rotate-90'}`}
          />
        </button>
        {openPriceFilter && (
          <div>
            <input
              type="range"
              min={15000}
              max={300000}
              step={5000}
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(Number(e.target.value));
                setCurrentPage(1);
              }}
              aria-label="Maximum price filter"
              className="solara-range w-full"
            />
            <p className="mt-4 text-[14px] text-[#666666] tabular-nums">
              Price :{' '}
              <span className="text-[#F264B6] font-medium">
                ₦0 - {formatNaira(maxPrice)}
              </span>
            </p>
          </div>
        )}
      </div>

      {(selectedCategory !== 'all' ||
        selectedBrand !== 'all' ||
        maxPrice < 300000 ||
        searchQuery ||
        onlySale) && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full h-10 border border-[#111111] text-xs font-semibold tracking-[0.06em] uppercase hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="pt-16 md:pt-[76px] bg-white">
      {/* Macro Blush Banner with Circular Category Carousel matching products-page_35f00158.png */}
      <PageBanner
        title="Products"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
      >
        <div className="relative max-w-[780px] mx-auto mt-10 flex items-center justify-center">
          <button
            type="button"
            onClick={() => scrollCats('prev')}
            aria-label="Scroll categories left"
            className="hidden sm:flex w-10 h-10 rounded-full bg-white shadow-md items-center justify-center text-[#111111] shrink-0 mr-4 hover:scale-105 transition-transform cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={catTrackRef}
            className="flex items-center gap-6 sm:gap-9 overflow-x-auto no-scrollbar py-2 px-2"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleCategorySelect(active ? 'all' : cat.slug)}
                  className="group flex flex-col items-center shrink-0 cursor-pointer"
                >
                  <div
                    className={`w-[82px] h-[82px] sm:w-[96px] sm:h-[96px] rounded-full overflow-hidden border-2 transition-all bg-white ${
                      active
                        ? 'border-[#111111] scale-105 shadow-md'
                        : 'border-white shadow-sm group-hover:border-[#F264B6]'
                    }`}
                  >
                    <SafeImage
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span
                    className={`mt-2.5 text-[14px] ${
                      active ? 'font-semibold text-[#111111] underline underline-offset-4' : 'text-[#222222]'
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollCats('next')}
            aria-label="Scroll categories right"
            className="hidden sm:flex w-10 h-10 rounded-full bg-white shadow-md items-center justify-center text-[#111111] shrink-0 ml-4 hover:scale-105 transition-transform cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </PageBanner>

      {/* 2-Column Editorial Promo Banners matching reference */}
      <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/products?category=bracelets"
            onClick={() => handleCategorySelect('bracelets')}
            className="group relative aspect-[16/9] overflow-hidden bg-[#6E5F4E] block"
          >
            <SafeImage
              src="/src/assets/images/promo_gold_medallion_1798040585082.jpg"
              alt="Curated For All Events"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h2 className="font-serif text-2xl sm:text-[32px] font-normal text-white">
                Curated For All Events
              </h2>
              <p className="mt-2 text-sm text-white/90">
                From Easy Look to Sophistication, We&apos;ve Got You
              </p>
              <span className="mt-6 px-7 h-10 border border-white text-white text-xs font-medium tracking-[0.08em] inline-flex items-center justify-center group-hover:bg-white group-hover:text-[#111111] transition-colors">
                VIEW ALL
              </span>
            </div>
          </Link>

          <Link
            to="/products?category=earrings"
            onClick={() => handleCategorySelect('earrings')}
            className="group relative aspect-[16/9] overflow-hidden bg-[#3A281D] block"
          >
            <SafeImage
              src="/src/assets/images/hero_gold_earrings_1798040578599.jpg"
              alt="The Perfect Look For You"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h2 className="font-serif text-2xl sm:text-[32px] font-normal text-white">
                The Perfect Look For You
              </h2>
              <p className="mt-2 text-sm text-white/90">
                Shop Our Collection For Your Dream Wardrobe
              </p>
              <span className="mt-6 px-7 h-10 border border-white text-white text-xs font-medium tracking-[0.08em] inline-flex items-center justify-center group-hover:bg-white group-hover:text-[#111111] transition-colors">
                VIEW ALL
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Main Filter Sidebar + Product Grid */}
      <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block">{filterSidebarContent}</aside>

          {/* Product Grid Area */}
          <div>
            {/* Top Bar: Mobile Filter Button + Count + Sort */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-2 border-b border-[#EFEFEF]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 h-10 px-4 border border-[#111111] text-xs font-semibold tracking-[0.06em] uppercase"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filter</span>
                </button>
                <p className="text-sm text-[#777777] tabular-nums">
                  You have viewed{' '}
                  <strong className="text-[#111111] font-medium">
                    {paginatedProducts.length}
                  </strong>{' '}
                  of{' '}
                  <strong className="text-[#111111] font-medium">
                    {filteredProducts.length}
                  </strong>{' '}
                  products
                </p>
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  aria-label="Sort products"
                  className="appearance-none h-10 pl-4 pr-9 border border-[#111111] bg-white text-[13px] font-medium text-[#111111] focus:outline-none cursor-pointer"
                >
                  <option value="az">Alphabetically, A-Z</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="sale">Hot Sale First</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {paginatedProducts.length === 0 ? (
              <div className="py-20 text-center">
                <h3 className="font-serif text-2xl font-normal text-[#111111]">
                  No pieces found
                </h3>
                <p className="mt-2 text-sm text-[#666666]">
                  Try adjusting your category, brand, or price range filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 px-7 h-11 bg-[#111111] text-white text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              /* STRICTLY 2 PRODUCTS PER ROW ON MOBILE (grid-cols-2), 4 ON DESKTOP */
              <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3.5 gap-y-8 sm:gap-x-5 sm:gap-y-10">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-14 flex items-center justify-center gap-3">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const page = idx + 1;
                  const active = page === currentPage;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 380, behavior: 'smooth' });
                      }}
                      className={`w-10 h-10 text-sm font-medium tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0A0A0A] text-white border border-[#0A0A0A]'
                          : 'bg-white text-[#111111] border border-[#DCDCDC] hover:border-[#111111]'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
                {currentPage < totalPages && (
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 380, behavior: 'smooth' });
                    }}
                    aria-label="Next page"
                    className="w-10 h-10 flex items-center justify-center border border-[#DCDCDC] hover:border-[#111111] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-[85] lg:hidden">
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="absolute inset-0 bg-black/50"
          />
          <aside className="absolute top-0 bottom-0 left-0 w-[86%] max-w-[340px] bg-white p-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E5E5E5]">
              <h2 className="font-serif text-xl font-normal">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="w-9 h-9 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterSidebarContent}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full h-12 bg-[#111111] text-white text-xs font-semibold tracking-[0.08em] uppercase"
            >
              Show {filteredProducts.length} Results
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}