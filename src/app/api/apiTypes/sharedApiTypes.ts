import { mainCategoryValues, subCategoryValues } from '../apiConstants';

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
  subCategoryName: SubCategoryNames;
}

// New
export interface BaseShopProductNew {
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
