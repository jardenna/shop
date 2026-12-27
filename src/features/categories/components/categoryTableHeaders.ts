import type { Category } from '../../../app/api/apiTypes/categoryApiTypes';
import type { Column } from '../../../components/sortTable/SortTable';

export const tableHeaders: Column<Category>[] = [
  {
    key: 'categoryName',
    label: 'name',
    tableFilterType: 'radio',
  },
  {
    key: 'categoryStatus',
    label: 'status',
    tableFilterType: 'radio',
  },
  {
    key: 'createdAt',
    label: 'createdAt',
    tableFilterType: 'date',
  },
  {
    key: 'id',
    label: 'updateCategory',
    cellIsEmpty: true,
  },
];
