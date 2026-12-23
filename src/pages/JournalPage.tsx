import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ArrowLeft, Clock, User } from 'lucide-react';
import type { BlogPost } from '../types';
import { ARTICLE_TAGS, BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogPosts';
import { PageBanner } from '../components/common/PageBanner';
import { SafeImage } from '../components/common/SafeImage';

export function JournalPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const articleSlugParam = searchParams.get('article');

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (articleSlugParam) {
      const found = BLOG_POSTS.find((p) => p.slug === articleSlugParam);
      if (found) setReadingPost(found);
    } else {
      setReadingPost(null);
    }
  }, [articleSlugParam]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      if (activeCategory !== 'All' && post.category !== activeCategory) return false;
      if (activeTag && !post.tags.includes(activeTag)) return false;
      if (
        q &&
        !post.title.toLowerCase().includes(q) &&
        !post.excerpt.toLowerCase().includes(q) &&
        !post.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, activeTag, searchQuery]);

  const openArticle = (post: BlogPost) => {
    setReadingPost(post);
    setSearchParams({ article: post.slug });
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const closeArticle = () => {
    setReadingPost(null);
    setSearchParams({});
  };

  const relatedArticles = BLOG_POSTS.slice(3, 6);

  return (
    <div className="pt-16 md:pt-[76px] bg-white">
      {/* Banner matching blog-page_7964571a.png */}
      <PageBanner title="Blogs">
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-[14px]">
          {BLOG_CATEGORIES.slice(0, 5).map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(active ? 'All' : cat);
                  setActiveTag(null);
                  closeArticle();
                }}
                className={`pb-1 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#111111] font-medium border-b border-[#111111]'
                    : 'text-[#444444] hover:text-[#111111]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </PageBanner>

      {/* Main 2-Column Editorial Layout */}
      <section className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_310px] gap-12 lg:gap-16 items-start">
          {/* Left Main Content / Reading View */}
          <div>
            {readingPost ? (
              <article>
                <button
                  type="button"
                  onClick={closeArticle}
                  className="inline-flex items-center gap-2 text-sm text-[#555555] hover:text-[#111111] mb-6 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to all stories</span>
                </button>

                <div className="relative aspect-[16/10] bg-[#F2F2F2] overflow-hidden mb-8">
                  <SafeImage
                    src={readingPost.image}
                    alt={readingPost.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-5 left-5 bg-white px-4 py-2 text-[12px] font-medium tracking-[0.06em] text-[#111111] shadow-sm">
                    {readingPost.shortDate}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#666666] mb-3">
                  <span>{readingPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {readingPost.author}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {readingPost.readTime}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-[38px] font-normal text-[#111111] leading-tight mb-6">
                  {readingPost.title}
                </h2>

                <div className="space-y-5 text-[16px] text-[#333333] leading-[1.8] max-w-[74ch]">
                  {readingPost.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="mt-10 pt-6 border-t border-[#EFEFEF] flex flex-wrap gap-2">
                  {readingPost.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setActiveTag(tag);
                        closeArticle();
                      }}
                      className="px-4 py-2 border border-[#DCDCDC] text-xs text-[#444444] hover:border-[#111111] cursor-pointer"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </article>
            ) : filteredPosts.length === 0 ? (
              <div className="py-16 text-center border border-[#EFEFEF]">
                <h2 className="font-serif text-2xl font-normal text-[#111111]">
                  No articles found
                </h2>
                <p className="mt-2 text-sm text-[#666666]">
                  Try clearing your category filter or searching another keyword.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setActiveTag(null);
                    setSearchQuery('');
                  }}
                  className="mt-6 px-7 h-11 bg-[#111111] text-white text-xs font-semibold tracking-[0.06em] uppercase cursor-pointer"
                >
                  View All Stories
                </button>
              </div>
            ) : (
              <div className="space-y-14">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="group">
                    <button
                      type="button"
                      onClick={() => openArticle(post)}
                      className="block w-full text-left relative aspect-[16/11] bg-[#F2F2F2] overflow-hidden cursor-pointer"
                    >
                      <SafeImage
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-5 left-5 bg-white px-5 py-2.5 text-[12px] font-medium tracking-[0.06em] text-[#111111] shadow-sm">
                        {post.shortDate}
                      </span>
                    </button>

                    <div className="pt-5">
                      <p className="text-[13px] text-[#555555]">{post.category}</p>
                      <h2 className="mt-2 font-serif text-2xl sm:text-[34px] font-normal text-[#111111] leading-snug">
                        <button
                          type="button"
                          onClick={() => openArticle(post)}
                          className="text-left hover:underline cursor-pointer"
                        >
                          {post.title}
                        </button>
                      </h2>
                      <p className="mt-3 text-[15px] text-[#666666] leading-relaxed max-w-[680px]">
                        {post.excerpt}
                      </p>
                      <button
                        type="button"
                        onClick={() => openArticle(post)}
                        className="mt-6 px-10 h-12 bg-[#0A0A0A] text-white text-[14px] font-medium hover:bg-[#2a2a2a] transition-colors cursor-pointer"
                      >
                        Read More
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar matching blog-page_7964571a.png */}
          <aside className="space-y-10">
            {/* Search */}
            <div>
              <h3 className="font-serif text-[22px] font-normal text-[#111111] mb-4">
                Search
              </h3>
              <div className="relative">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (readingPost) closeArticle();
                  }}
                  placeholder="Search..."
                  aria-label="Search journal articles"
                  className="w-full h-12 pl-4 pr-11 border border-[#999999] text-sm placeholder:text-[#888888] focus:outline-none focus:border-[#111111]"
                />
                <Search className="w-4 h-4 text-[#111111] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <hr className="border-[#E5E5E5]" />

            {/* Categories */}
            <div>
              <h3 className="font-serif text-[22px] font-normal text-[#111111] mb-4">
                Categories
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      setActiveTag(null);
                      closeArticle();
                    }}
                    className={`cursor-pointer ${
                      activeCategory === 'All' && !activeTag
                        ? 'text-[#111111] font-medium underline underline-offset-4'
                        : 'text-[#777777] hover:text-[#111111]'
                    }`}
                  >
                    All Stories
                  </button>
                </li>
                {BLOG_CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat);
                        setActiveTag(null);
                        closeArticle();
                      }}
                      className={`cursor-pointer ${
                        activeCategory === cat
                          ? 'text-[#111111] font-medium underline underline-offset-4'
                          : 'text-[#777777] hover:text-[#111111]'
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Articles */}
            <div>
              <h3 className="font-serif text-[22px] font-normal text-[#111111] mb-5">
                Related Articles
              </h3>
              <ul className="space-y-5">
                {relatedArticles.map((post) => (
                  <li key={post.id}>
                    <button
                      type="button"
                      onClick={() => openArticle(post)}
                      className="group flex items-start gap-4 text-left cursor-pointer w-full"
                    >
                      <div className="w-[88px] h-[108px] bg-[#F2F2F2] shrink-0 overflow-hidden">
                        <SafeImage
                          src={post.thumbnail}
                          alt={post.title}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 pt-1">
                        <p className="text-[11px] tracking-[0.04em] text-[#888888] mb-1.5">
                          {post.shortDate}
                        </p>
                        <p className="text-[14px] text-[#111111] leading-snug group-hover:underline">
                          {post.title}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Articles Tags */}
            <div>
              <h3 className="font-serif text-[22px] font-normal text-[#111111] mb-5">
                Articles Tags
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {ARTICLE_TAGS.map((tag) => {
                  const active = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setActiveTag(active ? null : tag);
                        setActiveCategory('All');
                        closeArticle();
                      }}
                      className={`px-4 py-2 text-[13px] border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-[#CCCCCC] text-[#555555] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}