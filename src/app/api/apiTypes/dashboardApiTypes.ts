import type { ChipStatus } from '../../../components/chips/chipsUtils';
import type { ChartData } from '../../../shared/types';
import type { GoalKeys } from './adminGoalsApiTypes';

type TotalKpiKey = 'totalCustomers' | 'totalRevenue' | 'totalOrders';

export interface TotalKpiResponse {
  chartData: ChartData[];
  description: string;
  key: TotalKpiKey;
  label: string;
  total: number;
}

export interface PeriodKpiResponse {
  changePercentage: number;
  currentPeriod: {
    endDate: Date;
    startDate: Date;
  };
  description: string;
  goal: number;
  key: GoalKeys;
  label: string;
  previousPeriod: {
    endDate: Date;
    startDate: Date;
  };
  previousValue: number;
  value: number;
}

export interface SalesStatsResponse {
  date: string;
  orders: number;
  revenue: number;
}

export interface ProductAlertResponse {
  inactive: number;
  lowStock: number;
  outOfStock: number;
  published: number;
  scheduled: number;
}

export interface TopSellingProductResponse {
  countInStock: number;
  image: string;
  productId: string;
  productName: string;
  unitsSold: number;
}

export interface NewestProductsResponse {
  createdAt: string;
  id: string;
  images: string[];
  price: number;
  productName: string;
}

export interface NewestOrdersResponse {
  createdAt: string;
  id: string;
  status: ChipStatus;
  subTotal: number;
  username: string;
}
export interface CancelledOrdersResponse {
  createdAt: string;
  id: string;
  subTotal: number;
  username: string;
}

export interface OrderActionResponse {
  pendingShipmentOrders: PendingShipmentOrders[];
  unprocessedOrders: UnprocessedOrders[];
}

export interface PendingShipmentOrders {
  amount: number;
  deadline: string;
  id: string;
  priority: string;
  startedAt: string;
  status: string;
  username: string;
}

export interface UnprocessedOrders {
  amount: number;
  deadline: string;
  id: string;
  priority: string;
  startedAt: string;
  status: string;
  username: string;
}
