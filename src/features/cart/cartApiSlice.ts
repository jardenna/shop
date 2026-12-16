import apiSlice, { MethodsEnum, TagTypesEnum } from '../../app/api/apiSlice';
import type {
  AddToCartRequest,
  BaseOrder,
  CartListResponse,
  GuestCartResponse,
  UpdateCartQtyRequest,
  UpdateCartRequest,
} from '../../app/api/apiTypes/cartApiTypes';
import type { DefaultResponse } from '../../app/api/apiTypes/sharedApiTypes';
import type { QtyResponse } from '../../app/api/apiTypes/shopApiTypes';
import {
  cartUrl,
  guestCartUrl,
  promoCodeurl,
  qtyCartUrl,
} from '../../app/endpoints';

export const cartApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    addToCart: builder.mutation<CartListResponse, AddToCartRequest>({
      query: (cartItem) => ({
        url: cartUrl,
        method: MethodsEnum.Post,
        body: {
          cartItems: Array.isArray(cartItem) ? cartItem : [cartItem],
        },
      }),
      invalidatesTags: [TagTypesEnum.Carts],
    }),
    replaceCartItem: builder.mutation<CartListResponse, UpdateCartRequest>({
      query: ({ cartItemId, cartItem }) => ({
        url: `${cartUrl}/${cartItemId}`,
        method: MethodsEnum.Patch,
        body: cartItem,
      }),
      invalidatesTags: [TagTypesEnum.Carts],
    }),
    deleteCartItem: builder.mutation<DefaultResponse, string>({
      query: (cartItemId) => ({
        url: `${cartUrl}/${cartItemId}`,
        method: MethodsEnum.Delete,
      }),
      invalidatesTags: [TagTypesEnum.Carts],
    }),
    deleteCart: builder.mutation<DefaultResponse, void>({
      query: () => ({
        url: cartUrl,
        method: MethodsEnum.Delete,
      }),
      invalidatesTags: [TagTypesEnum.Carts],
    }),
    getCart: builder.query<CartListResponse, void>({
      query: () => cartUrl,
      providesTags: [TagTypesEnum.Carts],
    }),
    getGuestCart: builder.query<GuestCartResponse, BaseOrder[]>({
      query: (body) => ({
        url: guestCartUrl,
        method: MethodsEnum.Post,
        body,
      }),
      providesTags: [TagTypesEnum.Carts],
    }),
    updateQty: builder.mutation<DefaultResponse, UpdateCartQtyRequest>({
      query: ({ cartItemId, qty }) => ({
        url: `${cartUrl}/${cartItemId}/quantity`,
        method: MethodsEnum.Patch,
        body: { qty },
      }),
      invalidatesTags: [TagTypesEnum.Carts],
    }),
    applyPromoCode: builder.mutation<CartListResponse, string>({
      query: (promoCode) => ({
        url: promoCodeurl,
        method: MethodsEnum.Patch,
        body: { promoCode },
      }),
      invalidatesTags: [TagTypesEnum.Carts],
    }),
    getTotalQty: builder.query<QtyResponse, void>({
      query: () => qtyCartUrl,
      providesTags: [TagTypesEnum.Carts],
    }),
  }),
});

export const {
  useAddToCartMutation,
  useGetCartQuery,
  useReplaceCartItemMutation,
  useGetGuestCartQuery,
  useDeleteCartItemMutation,
  useUpdateQtyMutation,
  useApplyPromoCodeMutation,
  useDeleteCartMutation,
  useGetTotalQtyQuery,
} = cartApiSlice;
