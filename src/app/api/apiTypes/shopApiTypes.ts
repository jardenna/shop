import type { Address } from './addressApiTypes';
import type {
  BasePagination,
  BaseProduct,
  BaseProductParams,
  BaseReviews,
  BaseShopProduct,
  DefaultResponse,
  MainCategoryNames,
  Size,
} from './sharedApiTypes';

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
  products: BaseShopProduct[];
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
  sizes: Size[];
  countInStock?: number;
}

export interface ProductFormData extends BaseProductFormData {
  countInStock: number;
  id: string;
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
  dateOfBirth: string;
  email: string;
  phoneNo: string;
  preferredFashion: PreferredFashion;
  username: string;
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
