import type { UserResponse } from '../../../app/api/apiTypes/userApiTypes';
import type { Column } from '../../../components/sortTable/SortTable';

export const tableHeaders: Column<UserResponse>[] = [
  {
    key: 'username',
    label: 'username',
    tableFilterType: 'text',
  },
  { key: 'email', label: 'email', tableFilterType: 'text' },
  { key: 'role', label: 'role', tableFilterType: 'radio' },
  { key: 'id', label: 'deleteUser', cellIsEmpty: true },
];
