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
  description: string;
  discount: number;
  id: string;
  image: string;
  price: number;
  productName: string;
  sizes: Size[];
  subCategoryName: SubCategoryNames;
}

export interface SingleProductResponse extends BaseProduct {
  images: string[];
  material: string;
  numReviews: number;
  rating: number;
  reviews: ReviewResponse[];
}
