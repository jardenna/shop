import { statusValues } from '../../../../app/api/apiConstants';
import { minInStock } from '../../../../utils/utils';

const baseLink = 'products?';
const baseStatusLink = `${baseLink}productStatus=`;

export const dashboardProductsConfig = [
  {
    name: 'published',
    icon: 'eye',
    linkTo: `${baseStatusLink}${statusValues.find((status) => status === 'Published')}`,
  },
  {
    name: 'inactive',
    icon: 'circlePause',
    linkTo: `${baseStatusLink}${statusValues.find((status) => status === 'Inactive')}`,
  },
  {
    name: 'scheduled',
    icon: 'calendar',
    linkTo: `${baseStatusLink}${statusValues.find((status) => status === 'Scheduled')}`,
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
