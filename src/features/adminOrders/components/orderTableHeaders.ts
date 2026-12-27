import type { Order } from '../../../app/api/apiTypes/adminOrderApiTypes';
import type { Column } from '../../../components/sortTable/SortTable';

export const tableHeaders: Column<Order>[] = [
  {
    key: 'orderId',
    label: 'order',
    tableFilterType: 'text',
  },
  {
    key: 'createdAt',
    label: 'date',
    tableFilterType: 'date',
  },
  {
    key: 'customer',
    label: 'customer',
    tableFilterType: 'text',
  },
  {
    key: 'totalPrice',
    label: 'totalPrice',
    tableFilterType: 'number',
  },
  {
    key: 'paymentMethod',
    label: 'paymentMethod',
    tableFilterType: 'radio',
  },
  {
    key: 'paymentStatus',
    label: 'paymentStatus',
    tableFilterType: 'radio',
  },
  {
    key: 'deliveryStatus',
    label: 'delivery',
    tableFilterType: 'radio',
  },
  {
    key: 'id',
    label: 'orderActions',
    cellIsEmpty: true,
  },
];
