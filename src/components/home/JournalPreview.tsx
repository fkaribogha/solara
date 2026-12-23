import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blogPosts';
import { SafeImage } from '../common/SafeImage';

export function JournalPreview() {
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, BLOG_POSTS.length - 3);

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  return (
    <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
      <h2 className="font-serif text-3xl sm:text-[36px] font-normal text-center text-[#111111] mb-10 sm:mb-12">
        From The Journal
      </h2>

      {/* Desktop 3-col slider with hover-revealed navigation arrows */}
      <div className="hidden md:block relative group/journal">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -mx-3.5"
            style={{ transform: `translateX(-${index * 33.3333}%)` }}
          >
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="w-1/3 shrink-0 px-3.5 text-center">
                <Link to={`/blog?article=${post.slug}`} className="group block">
                  <div className="aspect-[16/10] bg-[#F2F2F2] overflow-hidden">
                    <SafeImage
                      src={post.thumbnail}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-[20px] font-normal text-[#111111] leading-snug max-w-[300px] mx-auto group-hover:underline">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] text-[#777777]">{post.date}</p>
                </Link>
              </article>
            ))}
          </div>
        </div>

        {BLOG_POSTS.length > 3 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous journal articles"
              className="absolute -left-5 top-[36%] -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-[#DCDCDC] shadow-lg flex items-center justify-center text-[#111111] opacity-0 group-hover/journal:opacity-100 hover:bg-[#111111] hover:text-white transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next journal articles"
              className="absolute -right-5 top-[36%] -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-[#DCDCDC] shadow-lg flex items-center justify-center text-[#111111] opacity-0 group-hover/journal:opacity-100 hover:bg-[#111111] hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Mobile horizontal slider */}
      <div className="md:hidden flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2">
        {BLOG_POSTS.slice(0, 4).map((post) => (
          <article key={`mob-${post.id}`} className="w-[80vw] max-w-[320px] shrink-0 snap-start text-center">
            <Link to={`/blog?article=${post.slug}`} className="block">
              <div className="aspect-[16/10] bg-[#F2F2F2] overflow-hidden">
                <SafeImage
                  src={post.thumbnail}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="mt-4 font-serif text-lg font-normal text-[#111111] leading-snug">
                {post.title}
              </h3>
              <p className="mt-2 text-xs text-[#777777]">{post.date}</p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}