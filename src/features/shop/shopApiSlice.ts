import apiSlice, { MethodsEnum, TagTypesEnum } from '../../app/api/apiSlice';
import type { SingleProductResponse } from '../../app/api/apiTypes/ProductApiTypes';
import type { DefaultResponse } from '../../app/api/apiTypes/sharedApiTypes';
import type {
  ProductMenuResponse,
  ReviewsRequest,
  SaleProductResponse,
  ShopAllProductsResponse,
  ShopProductsParams,
} from '../../app/api/apiTypes/shopApiTypes';
import { productUrl, subCategoryMenuUrl } from '../../app/endpoints';

export const shopApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ShopAllProductsResponse, ShopProductsParams>({
      query: (params) => {
        const query = new URLSearchParams(
          params as Record<string, string>,
        ).toString();
        return `${productUrl}?${query}`;
      },
      providesTags: [TagTypesEnum.Products],
      extraOptions: {
        skipErrorToast: true,
      },
    }),

    getSalesProductsById: builder.query<SaleProductResponse[], string>({
      query: (id) => `${productUrl}/sale/${id}`,
      providesTags: [TagTypesEnum.Products],
      extraOptions: {
        skipErrorToast: true,
      },
    }),
    getSingleProduct: builder.query<SingleProductResponse, string>({
      query: (id) => `${productUrl}/shop/${id}`,
      providesTags: [TagTypesEnum.Products],
      extraOptions: {
        skipErrorToast: true,
      },
    }),
    getShopMenu: builder.query<ProductMenuResponse[], string>({
      query: (params) => `${subCategoryMenuUrl}${params}`,
      providesTags: [TagTypesEnum.Products],
    }),
    getSaleMenu: builder.query<ProductMenuResponse[], void>({
      query: () => `${productUrl}/sale-menu`,
      providesTags: [TagTypesEnum.Products],
    }),
    postReviews: builder.mutation<DefaultResponse, ReviewsRequest>({
      query: ({ productId, reviews }) => ({
        url: `${productUrl}/${productId}/reviews`,
        method: MethodsEnum.Post,
        body: reviews,
      }),
      invalidatesTags: [TagTypesEnum.Products],
    }),
    checkReviewed: builder.query<{ reviewed: boolean }, string>({
      query: (productId) => `${productUrl}/${productId}/reviewed`,
      providesTags: [TagTypesEnum.Products],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetShopMenuQuery,
  useGetSaleMenuQuery,
  useGetSingleProductQuery,
  usePostReviewsMutation,
  useCheckReviewedQuery,
  useGetSalesProductsByIdQuery,
} = shopApiSlice;
