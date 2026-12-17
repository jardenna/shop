import type {
  MainCategoryNames,
  Size,
  SubCategoryNames,
} from './sharedApiTypes';
import type { ReviewResponse } from './shopApiTypes';

export interface BaseProduct {
  allowedSizes: Size[];
  brand: string;
  categoryName: MainCategoryNames;
  colors: string[];
  countInStock: number;
  discount: number;
  id: string;
  image: string;
  price: number;
  productName: string;
  sizes: Size[];
  subCategoryName: SubCategoryNames;
}

export interface BaseShopProductNew1 {
  allowedSizes: Size[];
  colors: string[];
  description: string;
  discount: number;
  price: number;
  sizes: Size[];
}

export interface ProductApi {
  allowedSizes: Size[];
  brand: string;
  categoryName: MainCategoryNames;
  colors: string[];
  countInStock: number;
  description: string;
  discount: number;
  id: string;
  images: string[];
  material: string;
  numReviews: number;
  price: number;
  productName: string;
  rating: number;
  reviews: ReviewResponse[];
  sizes: Size[];
  subCategoryName: SubCategoryNames;
}

export interface BaseShopProductCard {
  allowedSizes: Size[];
  brand: string;
  categoryName: MainCategoryNames;
  colors: string[];
  countInStock: number;
  description: string;
  discount: number;
  id: string;
  image: string;
  price: number;
  productName: string;
  sizes: Size[];
  subCategoryName: SubCategoryNames;
}

export interface BaseShopProduct {
  brand: string;
  id: string;
  productName: string;
}
