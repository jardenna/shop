import type { SortParams, Status } from './adminApiTypes';
import type { BaseProduct } from './ProductApiTypes';
import type { BasePagination, DefaultResponse, Size } from './sharedApiTypes';
import type { BaseSubCategory } from './subCategoryApiTypes';

export interface Product extends DefaultResponse, BaseProduct {
  discountedPrice: number;
  images: string[];
  material: string;
  productStatus: Status;
  quantity: number;
  scheduledDate: Date;
  subCategory: BaseSubCategory;
}

export interface ProductsParams extends SortParams {
  categoryName: string;
  maxDiscount: string;
  maxPrice: string;
  maxStock: string;
  minDiscount: string;
  minPrice: string;
  minStock: string;
  productName: string;
  productStatus: Status;
  subCategoryName: string;
  maxDiscountedPrice?: string;
  minDiscountedPrice?: string;
  page?: string;
  productsPerPage?: number;
}

export interface ProductRequest {
  brand: string;
  colors: string[];
  description: string;
  discount: number;
  images: string[];
  material: string;
  price: number;
  productName: string;
  productStatus: Status;
  quantity: number;
  sizes: Size[];
  subCategory: string;
  scheduledDate?: Date;
}

export interface UpdateProductRequest {
  id: string;
  product: ProductRequest;
}

export interface ProductsResponse extends BasePagination {
  products: Product[];
}
