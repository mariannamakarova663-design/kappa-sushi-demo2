export interface Category {
  id: number;
  name: string;
  slug: string;
  sortOrder: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  descr: string;
  image: string;
  categoryId: number;
  isPopular: boolean;
}

export interface ProductWithCategory extends Product {
  categoryName: string;
  categorySlug: string;
}

export interface CartItem {
  product: ProductWithCategory;
  qty: number;
}
