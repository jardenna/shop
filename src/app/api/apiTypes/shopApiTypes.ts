import type { Address } from './addressApiTypes';
import type {
  BasePagination,
  BaseProduct,
  BaseProductParams,
  BaseReviews,
  BaseShopProductNew,
  DefaultResponse,
  MainCategoryNames,
  Size,
  SubCategoryNames,
} from './sharedApiTypes';

// New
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
// New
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
// New
export interface BaseShopProduct {
  brand: string;
  id: string;
  productName: string;
}

export interface BaseShopProductsParams {
  brand?: string[];
  colors?: string[];
  sizes?: string[];
}

export type ShopProductsParams = BaseProductParams &
  BaseShopProductsParams & {
    mainCategory?: string;
    maxPrice?: string;
    minPrice?: string;
    subCategoryId?: string;
  };

export interface ShopAllProductsResponse extends BasePagination {
  availableBrands: string[];
  availableSizes: Size[];
  products: BaseShopProductNew[];
  totalCount: number;
}

export interface ReviewResponse extends BaseReviews {
  createdAt: Date;
  id: string;
  name: string;
  user: string;
}

export interface ReviewsRequest {
  productId: string;
  reviews: BaseReviews;
}

export interface ProductMenuResponse {
  categoryId: string;
  label: string;
}

export interface ToggleFavoriteResponse {
  isFavorite: boolean;
}

export interface BaseProductFormData {
  categoryName: MainCategoryNames;
  colors: string[];
  countInStock: number;
  id: string;
  sizes: Size[];
  subCategoryName: SubCategoryNames;
}

// Profile
export type PreferredFashion =
  'mensFashion' | 'womensFashion' | 'kidsFashion' | 'noPreference';

export type MyAccountResponse = DefaultResponse &
  BaseProfile & {
    addresses: Address[];
    favorites: string[];
    id: string;
  };

export interface BaseProfile {
  email: string;
  preferredFashion: PreferredFashion;
  username: string;
  dateOfBirth?: string;
  phoneNo?: string;
}

export interface MyAccountRequest extends BaseProfile {
  addresses?: Address[];
}

export interface QtyResponse {
  totalQuantity: number;
}

export interface SaleProductResponse extends BaseProduct {
  categoryId: string;
}
