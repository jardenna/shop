import { statusValues } from '../../../../app/api/apiConstants';
import type { Status } from '../../../../app/api/apiTypes/adminApiTypes';
import { minInStock } from '../../../../utils/utils';

const baseLink = 'products?';
const baseStatusLink = `${baseLink}productStatus=`;

const findStatus = (value: Status) =>
  statusValues.find((status) => status === value);

export const dashboardProductsConfig = [
  {
    name: 'published',
    icon: 'eye',
    linkTo: `${baseStatusLink}${findStatus('Published')}`,
  },
  {
    name: 'inactive',
    icon: 'circlePause',
    linkTo: `${baseStatusLink}${findStatus('Inactive')}`,
  },
  {
    name: 'scheduled',
    icon: 'calendar',
    linkTo: `${baseStatusLink}${findStatus('Scheduled')}`,
  },
  {
    name: 'lowStock',
    icon: 'warning',
    linkTo: `${baseLink}minStock=1&maxStock=${minInStock}`,
  },
  {
    name: 'outOfStock',
    icon: 'outOfStock',
    linkTo: `${baseLink}minStock=0&maxStock=0`,
  },
] as const;
