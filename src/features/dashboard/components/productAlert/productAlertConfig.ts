import { statusValues } from '../../../../app/api/apiConstants';
import type { Status } from '../../../../app/api/apiTypes/adminApiTypes';
import type { ProductAlertResponse } from '../../../../app/api/apiTypes/dashboardApiTypes';
import type { IconNameValue } from '../../../../shared/types';
import { minInStock } from '../../../../utils/utils';

type ProductStatusKey = Lowercase<Status>;

const baseLink = 'products?';
const baseStatusLink = `${baseLink}productStatus=`;

const productStatusLinks = {
  published: `${baseStatusLink}${statusValues[0]}`,
  inactive: `${baseStatusLink}${statusValues[1]}`,
  scheduled: `${baseStatusLink}${statusValues[2]}`,
} satisfies Record<ProductStatusKey, string>;

type ProductAlertKey = keyof ProductAlertResponse;

export interface BaseProductAlertList {
  icon: IconNameValue;
  linkTo: string;
  name: ProductAlertKey;
}

export const productAlertList: BaseProductAlertList[] = [
  {
    name: 'published',
    icon: 'eye',
    linkTo: productStatusLinks.published,
  },
  {
    name: 'inactive',
    icon: 'circlePause',
    linkTo: productStatusLinks.inactive,
  },
  {
    name: 'scheduled',
    icon: 'calendar',
    linkTo: productStatusLinks.scheduled,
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
