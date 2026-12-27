import type { Product } from '../../../app/api/apiTypes/adminProductApiTypes';
import type { Column } from '../../../components/sortTable/SortTable';

export const tableHeaders: Column<Product>[] = [
  {
    key: 'productName',
    label: 'name',
    name: 'productName',
    tableFilterType: 'text',
  },
  {
    key: 'categoryName',
    label: 'category',
    name: 'categoryName',
    tableFilterType: 'radio',
  },
  {
    key: 'subCategoryName',
    label: 'subCategory',
    name: 'subCategoryName',
    tableFilterType: 'radio',
  },
  {
    key: 'countInStock',
    label: 'countInStock',
    name: 'countInStock',
    tableFilterType: 'number',
  },
  { key: 'price', label: 'price', name: 'price', tableFilterType: 'number' },
  {
    key: 'discount',
    label: 'discount',
    name: 'discount',
    tableFilterType: 'number',
  },
  {
    key: 'discountedPrice',
    label: 'totalPriceTableHeader',
    name: 'discountedPrice',
    tableFilterType: 'number',
  },
  {
    key: 'productStatus',
    label: 'status',
    name: 'productStatus',
    tableFilterType: 'radio',
  },
];
