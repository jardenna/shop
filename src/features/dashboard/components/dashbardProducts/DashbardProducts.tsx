import {
  chipVariants,
  type ChipStatus,
} from '../../../../components/chips/chipsUtils';
import Icon from '../../../../components/icons/Icon';
import type { IconNameValue } from '../../../../shared/types';
import { useLanguage } from '../../../language/useLanguage';
import './_dashboard-products.scss';

export interface DashboardProductList {
  count: number;
  icon: IconNameValue;
  name: ChipStatus;
}

const DashbardProducts = () => {
  const { language } = useLanguage();

  const dashboardProductList: DashboardProductList[] = [
    { count: 123, icon: 'eye', name: 'published' },
    { count: 4, icon: 'circlePause', name: 'inactive' },
    { count: 2, icon: 'calendar', name: 'scheduled' },
    { count: 3, icon: 'warning', name: 'lowStock' },
    { count: 7, icon: 'outOfStock', name: 'outOfStock' },
  ];

  return (
    <section className="card products-alert">
      <h2>{language.products}</h2>
      <ul className="products-alert-list ">
        {dashboardProductList.map(({ count, icon, name }) => (
          <li
            key={name}
            className={`products-alert-item ${chipVariants[name]}`}
          >
            <div>
              <Icon iconName={icon} /> <span>{language[name]}</span>
            </div>
            <div>{count}</div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default DashbardProducts;
