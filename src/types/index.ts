export interface ProductMaterialImage {
  material: string;
  image: string;
  width?: number;
  height?: number;
}

export interface Product {
  id: string;
  categoryName: string;
  categoryId: string;
  name: string;
  dimensions: string;
  type: string;
  materials: string[];
  images: ProductMaterialImage[];
  description: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  products: Product[];
}
