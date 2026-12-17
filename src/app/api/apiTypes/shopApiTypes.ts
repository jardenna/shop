import type { Address } from './addressApiTypes';
import type {
  BasePagination,
  BaseProduct,
  BaseProductParams,
  BaseReviews,
  DefaultResponse,
  MainCategoryNames,
  Size,
  SubCategoryNames,
} from './sharedApiTypes';

export interface SingleProductResponse extends BaseProduct {
  images: string[];
  material: string;
  numReviews: number;
  rating: number;
  reviews: ReviewResponse[];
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
  products: BaseProduct[];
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
