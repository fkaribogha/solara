export type ProductCategorySlug = 'bracelets' | 'charms' | 'earrings' | 'necklaces' | 'rings';

export type BrandName = 'Tiffany' | 'Foundre' | 'Mejuri' | 'Ippolita' | 'Baublebar';

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: BrandName;
  category: ProductCategorySlug;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  onSale?: boolean;
  saleLabel?: string;
  rating: number;
  reviewCount: number;
  viewingCount: number;
  soldLast15h: number;
  inStock: boolean;
  collections: ('top-rating' | 'best-sellers' | 'featured' | 'holiday-gift')[];
  image: string;
  hoverImage: string;
  gallery: string[];
  description: string;
  shortDescription: string;
  variants: {
    label: string;
    options: string[];
  }[];
  specs: {
    material: string;
    finish: string;
    weight: string;
    origin: string;
  };
  sku: string;
}

export interface CategoryItem {
  slug: ProductCategorySlug;
  name: string;
  count: number;
  image: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  rating: number;
  headline: string;
  quote: string;
  customerName: string;
  customerRole: string;
  customerImage: string;
  productId: string;
  productSlug: string;
  productName: string;
  productImage: string;
  originalPrice: number;
  salePrice: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  shortDate: string;
  excerpt: string;
  content: string[];
  image: string;
  thumbnail: string;
  author: string;
  readTime: string;
  tags: string[];
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  quantity: number;
  selectedVariant?: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  shippedDate: string;
  total: number;
  status: 'Delivered' | 'Out For Delivery' | 'Processing' | 'Cancelled';
  items: {
    productId: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
  }[];
}