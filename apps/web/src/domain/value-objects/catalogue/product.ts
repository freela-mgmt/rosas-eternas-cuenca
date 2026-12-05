export interface ProductImage {
  src: string;
  thumbnail: string;
  thumbnailWidth: number;
  width: number;
  height: number;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number | null;
  previousPrice: number | null;
  currency: 'USD' | null;
  categories: string[];
  images: ProductImage[];
  sourceUrl: string;
  code: string | null;
  availability: string | null;
}

export interface ProductCategory {
  id: string;
  name: string;
}

export type ProductSummary = Omit<Product, 'description' | 'images' | 'code' | 'availability'> & {
  image: ProductImage;
};
