import type { SortParams, Status } from './adminApiTypes';
import type {
  BasePagination,
  DefaultResponse,
  MainCategoryNames,
  Size,
  SubCategoryNames,
} from './sharedApiTypes';
import type { BaseSubCategory } from './subCategoryApiTypes';

// New
export interface Product extends DefaultResponse {
  allowedSizes: Size[];
  brand: string;
  categoryName: MainCategoryNames;
  colors: string[];
  countInStock: number;
  description: string;
  discount: number;
  discountedPrice: number;
  id: string;
  images: string[];
  material: string;
  price: number;
  productName: string;
  productStatus: Status;
  quantity: number;
  sizes: Size[];
  subCategory: BaseSubCategory;
  subCategoryName: SubCategoryNames;
  scheduledDate?: Date;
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
