import type { SubCategoryResponse } from '../../../app/api/apiTypes/subCategoryApiTypes';
import type { Column } from '../../../components/sortTable/SortTable';

export const tableHeaders: Column<SubCategoryResponse>[] = [
  {
    key: 'categoryName',
    label: 'categoryName',
    tableFilterType: 'radio',
  },
  {
    key: 'subCategoryName',
    label: 'name',
    tableFilterType: 'radio',
  },
  {
    key: 'categoryStatus',
    label: 'status',
    tableFilterType: 'radio',
  },
  {
    key: 'id',
    label: 'viewCategory',
    cellIsEmpty: true,
  },
];
