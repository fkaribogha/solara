import type { CategoryItem } from "../types";

export const CATEGORIES: CategoryItem[] = [
  {
    slug: 'bracelets',
    name: 'Bracelets',
    count: 16,
    image: '/assets/solara/hgg_model_4.jpg',
    description: 'Sculpted bangles, tennis chains, and everyday cuffs in warm gold and sterling silver.',
  },
  {
    slug: 'charms',
    name: 'Charms',
    count: 20,
    image: '/assets/solara/hgg_thumb_3.jpg',
    description: 'Intricate keepsake charms and layered pendants crafted to mark cherished moments.',
  },
  {
    slug: 'earrings',
    name: 'Earrings',
    count: 30,
    image: '/src/assets/images/hero_gold_earrings_1798040578599.jpg',
    description: 'Luminous pearl drops, diamond hoops, and hammered statement silhouettes.',
  },
  {
    slug: 'necklaces',
    name: 'Necklaces',
    count: 20,
    image: '/assets/solara/hgg_model_1.jpg',
    description: 'Layered chains, statement collars, and solitaire pendants designed for effortless poise.',
  },
  {
    slug: 'rings',
    name: 'Rings',
    count: 30,
    image: '/assets/solara/ring_pdp_main.jpg',
    description: 'Heirloom diamond solitaires, pavé bands, and sculptural cocktail rings.',
  },
];

export const BRANDS = [
  { name: 'Tiffany' as const, count: 8 },
  { name: 'Foundre' as const, count: 20 },
  { name: 'Mejuri' as const, count: 30 },
  { name: 'Ippolita' as const, count: 40 },
  { name: 'Baublebar' as const, count: 10 },
];