import { mainCategoryValues, subCategoryValues } from '../apiConstants';
import type { Status } from './adminApiTypes';
import type { ReviewResponse } from './shopApiTypes';

export interface CurrencyResponse {
  data: Record<string, { value: number }>;
}

export interface StandardAddressIds {
  billingAddressId: string;
  shippingAddressId: string;
}
export interface DefaultResponse {
  createdAt: Date;
  message: string;
  success: boolean;
}

export interface BaseReviews {
  comment: string;
  rating: number;
}

export type OneSize = 'Onesize';

// Products
export type KidsShoesSizes =
  | '24'
  | '25'
  | '26'
  | '27'
  | '28'
  | '29'
  | '30'
  | '31'
  | '32'
  | '33'
  | '34'
  | OneSize;

export type MenShoesSizes =
  '40' | '41' | '42' | '43' | '44' | '45' | '46' | OneSize;

export type WomenShoesSizes =
  '36' | '37' | '38' | '39' | '40' | '41' | '42' | OneSize;

export type ClothingSizes = 'S' | 'M' | 'L' | 'XL';

export type Size =
  KidsShoesSizes | MenShoesSizes | WomenShoesSizes | ClothingSizes;

export type MainCategoryNames = (typeof mainCategoryValues)[number];

export type SubCategoryNames = (typeof subCategoryValues)[number];

export type SortOrder = 'asc' | 'desc';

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
}

export type BaseShopProduct = BaseProduct &
  DefaultResponse & {
    description: string;
    discountedPrice: number;
    images: string[];
    material: string;
    numReviews: number;
    productStatus: Status;
    rating: number;
    reviews: ReviewResponse[];
    subCategoryName: SubCategoryNames;
  };

export interface BaseProductParams {
  page?: string;
  productName?: string;
  productsPerPage?: number;
}

export interface ReviewRequest {
  comment: string;
  rating: number;
}

export interface BasePagination {
  page: number;
  pages: number;
  productCount: number;
}

export interface Summary {
  discountPrice: number;
  promoDiscount: number;
  remainingForFreeShipping: number;
  shippingPrice: number;
  subTotal: number;
  taxPrice: number;
  totalPrice: number;
}

export interface Discount {
  code: string;
  label: string;
  percent: number;
}
