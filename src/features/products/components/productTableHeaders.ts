import type { Product } from '../../../app/api/apiTypes/adminProductApiTypes';
import type { Column } from '../../../components/sortTable/SortTable';

export const tableHeaders: Column<Product>[] = [
  {
    key: 'productName',
    label: 'name',
    tableFilterType: 'text',
  },
  {
    key: 'categoryName',
    label: 'category',
    tableFilterType: 'radio',
  },
  {
    key: 'subCategoryName',
    label: 'subCategory',
    tableFilterType: 'radio',
  },
  {
    key: 'countInStock',
    label: 'countInStock',
    tableFilterType: 'number',
  },
  { key: 'price', label: 'price', tableFilterType: 'number' },
  {
    key: 'discount',
    label: 'discount',
    tableFilterType: 'number',
  },
  {
    key: 'discountedPrice',
    label: 'totalPriceTableHeader',
    tableFilterType: 'number',
  },
  {
    key: 'productStatus',
    label: 'status',
    tableFilterType: 'radio',
  },
  {
    key: 'id',
    label: 'productActions',
    cellIsEmpty: true,
  },
];
