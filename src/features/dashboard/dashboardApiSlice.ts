import apiSlice, { TagTypesEnum } from '../../app/api/apiSlice';
import type {
  CancelledOrdersResponse,
  NewestOrdersResponse,
  NewestProductsResponse,
  OrderActionResponse,
  PeriodKpiResponse,
  ProductAlertResponse,
  SalesStatsResponse,
  TopSellingProductResponse,
  TotalKpiResponse,
} from '../../app/api/apiTypes/dashboardApiTypes';
import {
  adminCancelledOrdersUrl,
  adminNewOrdersUrl,
  adminNewProductsUrl,
  adminOrdersActionUrl,
  adminPeriodKpiUrl,
  adminProductAlertUrl,
  adminSalesStatsUrl,
  adminTopSellingUrl,
  adminTotalsKpiUrl,
} from '../../app/endpoints';

export const dashboardApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTotalKpi: builder.query<TotalKpiResponse[], void>({
      query: () => adminTotalsKpiUrl,
    }),
    getPeriodKpi: builder.query<PeriodKpiResponse[], string>({
      query: (id) => `${adminPeriodKpiUrl}/${id}`,
      providesTags: [TagTypesEnum.Goals],
    }),
    getSalesStats: builder.query<SalesStatsResponse[], string>({
      query: (id) => `${adminSalesStatsUrl}/${id}`,
    }),
    getProductAlerts: builder.query<ProductAlertResponse, void>({
      query: () => adminProductAlertUrl,
    }),
    getTopSellingProducts: builder.query<TopSellingProductResponse[], void>({
      query: () => adminTopSellingUrl,
    }),
    getNewestProducts: builder.query<NewestProductsResponse[], void>({
      query: () => adminNewProductsUrl,
    }),
    getNewestOrders: builder.query<NewestOrdersResponse[], void>({
      query: () => adminNewOrdersUrl,
    }),
    getcancelledOrders: builder.query<CancelledOrdersResponse[], void>({
      query: () => adminCancelledOrdersUrl,
    }),
    getOrderActions: builder.query<OrderActionResponse[], void>({
      query: () => adminOrdersActionUrl,
    }),
  }),
});

export const {
  useGetTotalKpiQuery,
  useGetPeriodKpiQuery,
  useGetSalesStatsQuery,
  useGetProductAlertsQuery,
  useGetTopSellingProductsQuery,
  useGetNewestProductsQuery,
  useGetNewestOrdersQuery,
  useGetcancelledOrdersQuery,
  useGetOrderActionsQuery,
} = dashboardApiSlice;
