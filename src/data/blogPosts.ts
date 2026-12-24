import type { BlogPost } from "../types";

export const BLOG_CATEGORIES = [
  'Bridal Jewelry',
  'Diamonds',
  'Pearls',
  'Storage Tips',
  'Earrings',
  'Uncategorized',
];

export const ARTICLE_TAGS = [
  'Online Shop',
  'Luxurious',
  'Lifestyles',
  'High Fashion',
  'Gift Tips',
  'Travel Stories',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'solara-free-engagement-guide',
    title: 'Solara Free Engagement Guide',
    category: 'Bridal Jewelry',
    date: 'December 22 2026',
    shortDate: 'DEC 22, 2026',
    excerpt:
      'Choosing a ring that mirrors a lifetime of devotion starts with clarity on cut, proportion, and precious metal tones that flatter every hand.',
    content: [
      'Selecting an engagement ring is one of the most personal milestones in fine jewelry. Whether you are drawn to a romantic heart-cut solitaire haloed in pavé or a sleek oval diamond resting on warm yellow gold, the harmony between stone proportion and band profile shapes how the piece lives on the hand every day.',
      'Start by observing the wearer’s existing wardrobe. Do they reach for crisp rhodium silver and platinum tones, or the sun-drenched warmth of 18K gold vermeil? Next, prioritize cut brilliance above carat weight alone — a masterfully faceted stone gathers ambient light even in intimate candlelit rooms.',
      'At our Lekki Phase 1 atelier, every Solara engagement guide consultation includes ring-size fitting, stone comparison under natural daylight, and bespoke engraving options delivered in our signature blush keepsake box.',
    ],
    image: '/assets/solara/blog_main_1.jpg',
    thumbnail: '/assets/solara/journal_home_1.jpg',
    author: 'Solara Editorial',
    readTime: '5 min read',
    tags: ['Luxurious', 'Gift Tips', 'High Fashion'],
  },
  {
    id: 'blog-2',
    slug: 'the-ultimate-wedding-jewelry-gift-guide',
    title: 'The Ultimate Wedding Jewelry Gift Guide',
    category: 'Diamonds',
    date: 'December 20  2026',
    shortDate: 'DEC 20, 2026',
    excerpt:
      'From heirloom bow pendants to luminous layered chains, discover thoughtfully matched gifts for brides, bridesmaids, and cherished wedding guests.',
    content: [
      'Wedding season calls for pieces that honor the ceremony while remaining effortless to wear long after the celebration ends. Delicate diamond-cut chains, pearl drop earrings, and engraved gold medallions make lasting keepsakes for every member of the bridal party.',
      'When gifting for a bride, consider how the neckline of her gown interacts with jewelry. Strapless and sweetheart silhouettes shine beside ornate collar necklaces or cascading drops, while high lace necklines pair gracefully with sculptural stud earrings and shimmering tennis bracelets.',
      'Every Solara wedding order arrives wrapped in linen tissue with handwritten gift notes and a lifetime care guide so every sparkle endures across decades.',
    ],
    image: '/assets/solara/blog_main_2.jpg',
    thumbnail: '/assets/solara/journal_home_2.jpg',
    author: 'Kemi Adebayo',
    readTime: '6 min read',
    tags: ['Online Shop', 'Gift Tips', 'Lifestyles'],
  },
  {
    id: 'blog-3',
    slug: 'how-to-style-statement-gold-hoops',
    title: 'How To Start An Online Jewelry Business',
    category: 'Earrings',
    date: 'December 23  2026',
    shortDate: 'DEC 23, 2026',
    excerpt:
      'Inside the craft of curating cohesive fine jewelry collections, natural macro photography, and building trust with discerning modern collectors.',
    content: [
      'Modern luxury shoppers look beyond sparkle alone — they seek provenance, transparent craftsmanship, and honest imagery showing exactly how a piece catches natural light against real skin tones.',
      'Begin with a disciplined capsule collection across core silhouettes: everyday huggie hoops, a signature chain necklace, stackable vermeil rings, and one unmistakable statement heirloom. Photograph every piece both cleanly on neutral stone and styled in natural movement.',
      'Finally, elevate the unboxing ritual. Soft suede pouches, tarnish-resistant care cards, and responsive concierge support turn first-time gift buyers into lifelong collectors.',
    ],
    image: '/assets/solara/blog_main_3.jpg',
    thumbnail: '/assets/solara/journal_home_3.jpg',
    author: 'Fkay Aribogha',
    readTime: '7 min read',
    tags: ['Lifestyles', 'Online Shop', 'Travel Stories'],
  },
  {
    id: 'blog-4',
    slug: 'caring-for-freshwater-pearls',
    title: 'Timeless Care Rituals for Freshwater Pearls',
    category: 'Pearls',
    date: 'December 23  2026',
    shortDate: 'DEC 23, 2026',
    excerpt:
      'Keep your layered pearl strands radiant for generations with simple last-on, first-off dressing rituals and soft silk storage habits.',
    content: [
      'Freshwater pearls are organic treasures whose soft nacre luster responds beautifully to gentle care. Apply fragrance, skincare, and hair mists before clasping your pearl strands, and wipe them lightly with a damp microfiber cloth after wearing.',
      'Store pearls flat inside a breathable fabric pouch rather than hanging them, which prevents silk thread stretching over time and keeps neighboring gemstones from scratching the delicate surface.',
    ],
    image: '/assets/solara/blog_rel_1.jpg',
    thumbnail: '/assets/solara/blog_rel_1.jpg',
    author: 'Solara Atelier',
    readTime: '4 min read',
    tags: ['Luxurious', 'Gift Tips'],
  },
  {
    id: 'blog-5',
    slug: 'organizing-your-travel-jewelry-case',
    title: 'Art of Packing Fine Jewelry for Destination Trips',
    category: 'Storage Tips',
    date: 'December 23  2026',
    shortDate: 'DEC 23, 2026',
    excerpt:
      'Tangle-free chain tricks, compact suede rolls, and curated capsule pairings that keep your favorite gold pieces gleaming on the road.',
    content: [
      'Traveling with fine jewelry never has to mean untangling fine box chains before dinner. Fasten clasps before sliding each necklace into individual velvet pockets, and reserve a dedicated ring bar for heirlooms so stones never brush against adjacent bands.',
      'Always keep your precious jewelry inside your carry-on bag rather than checked luggage, bringing along a single polishing cloth to refresh gold brilliance right before evening occasions.',
    ],
    image: '/assets/solara/blog_rel_2.jpg',
    thumbnail: '/assets/solara/blog_rel_2.jpg',
    author: 'Adaeze Okonkwo',
    readTime: '4 min read',
    tags: ['Travel Stories', 'High Fashion'],
  },
  {
    id: 'blog-6',
    slug: 'layering-gold-chains-with-confidence',
    title: 'Effortless Layering: Balancing Length and Texture',
    category: 'Bridal Jewelry',
    date: 'December 24  2026',
    shortDate: 'DEC 24, 2026',
    excerpt:
      'Master the art of combining paperclip links, pearl chokers, and coin medallions for dimensional elegance from morning to midnight.',
    content: [
      'The secret to harmonious necklace layering lies in varying both chain weight and drop length by at least two inches. Pair a sleek collarbone choker at 15 inches with a delicate bezel strand at 17 inches and finish with an heirloom medallion at 20 inches.',
      'Don’t hesitate to mix luminous sterling silver with warm 18K gold vermeil — a single two-tone bracelet or mixed-metal ring effortlessly anchors the entire look.',
    ],
    image: '/assets/solara/blog_rel_3.jpg',
    thumbnail: '/assets/solara/blog_rel_3.jpg',
    author: 'Solara Editorial',
    readTime: '5 min read',
    tags: ['High Fashion', 'Lifestyles'],
  },
];