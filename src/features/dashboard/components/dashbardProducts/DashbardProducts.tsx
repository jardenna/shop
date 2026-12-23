import { Link } from 'react-router';
import { statusValues } from '../../../../app/api/apiConstants';
import type { Status } from '../../../../app/api/apiTypes/adminApiTypes';
import {
  chipVariants,
  type ChipStatus,
} from '../../../../components/chips/chipsUtils';
import Icon from '../../../../components/icons/Icon';
import type { IconNameValue } from '../../../../shared/types';
import { minInStock } from '../../../../utils/utils';
import { useLanguage } from '../../../language/useLanguage';
import './_dashboard-products.scss';

export interface DashboardProductList {
  count: number;
  icon: IconNameValue;
  linkTo: string;
  name: ChipStatus;
}

const DashbardProducts = () => {
  const { language } = useLanguage();

  const products = {
    published: 42,
    inactive: 4,
    scheduled: 2,
    lowStock: 3,
    outOfStock: 7,
  };

  const baseLink = 'products?';
  const baseStatusLink = `${baseLink}productStatus=`;
  const productStatusLinks: Record<Status, string> = {
    Published: `${baseStatusLink}${statusValues.find((status) => status === 'Published')}`,
    Inactive: `${baseStatusLink}${statusValues.find((status) => status === 'Inactive')}`,
    Scheduled: `${baseStatusLink}${statusValues.find((status) => status === 'Scheduled')}`,
  };

  const dashboardProductList: DashboardProductList[] = [
    {
      count: products.published,
      icon: 'eye',
      name: 'published',
      linkTo: productStatusLinks.Published,
    },
    {
      count: products.inactive,
      icon: 'circlePause',
      name: 'inactive',
      linkTo: productStatusLinks.Inactive,
    },
    {
      count: products.scheduled,
      icon: 'calendar',
      name: 'scheduled',
      linkTo: productStatusLinks.Scheduled,
    },
    {
      count: products.lowStock,
      icon: 'warning',
      name: 'lowStock',
      linkTo: `${baseLink}minStock=1&maxStock=${minInStock}`,
    },
    {
      count: products.outOfStock,
      icon: 'outOfStock',
      name: 'outOfStock',
      linkTo: `${baseLink}minStock=0&maxStock=0`,
    },
  ];

  return (
    <section className="card products-alert">
      <h2>{language.products}</h2>
      <ul className="products-alert-list ">
        {dashboardProductList.map(({ count, icon, name, linkTo }) => (
          <li
            key={name}
            className={`products-alert-item ${chipVariants[name]}`}
          >
            <Link to={linkTo} className="products-alert-link">
              <Icon
                iconName="chevronRight"
                size="1.2em"
                className="products-alert-link-icon"
              />

              <div>
                <Icon iconName={icon} /> <span>{language[name]}</span>
              </div>
              <div>{count}</div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default DashbardProducts;
