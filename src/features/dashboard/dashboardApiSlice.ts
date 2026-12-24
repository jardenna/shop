import apiSlice, { TagTypesEnum } from '../../app/api/apiSlice';
import type {
  PeriodKpiResponse,
  ProductAlertResponse,
  SalesStatsResponse,
  TotalKpiResponse,
} from '../../app/api/apiTypes/dashboardApiTypes';
import {
  adminPeriodKpiUrl,
  adminProductAlertUrl,
  adminSalesStatsUrl,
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
  }),
});

export const {
  useGetTotalKpiQuery,
  useGetPeriodKpiQuery,
  useGetSalesStatsQuery,
  useGetProductAlertsQuery,
} = dashboardApiSlice;
