import { Link } from 'react-router';
import Card from '../../../../components/cards/Card';
import {
  chipVariants,
  type ChipStatus,
} from '../../../../components/chips/chipsUtils';
import Icon from '../../../../components/icons/Icon';
import type { IconNameValue } from '../../../../shared/types';
import { useLanguage } from '../../../language/useLanguage';
import { useGetProductAlertsQuery } from '../../dashboardApiSlice';
import './_product-alert.scss';
import { productAlertList } from './productAlertConfig';

export interface DashboardProductList {
  count: number;
  icon: IconNameValue;
  linkTo: string;
  name: ChipStatus;
}

const ProductAlert = () => {
  const { language } = useLanguage();

  const { data: alerts } = useGetProductAlertsQuery();

  if (!alerts) {
    return;
  }

  const dashboardProductList: DashboardProductList[] = productAlertList.map(
    (product) => ({
      ...product,
      count: alerts[product.name],
    }),
  );

  return (
    <Card>
      <h2>{language.products}</h2>
      <ul className="products-alert-list ">
        {dashboardProductList.map(({ count, icon, name, linkTo }) => (
          <li
            key={name}
            className={`products-alert-item ${chipVariants[name]}`}
          >
            <Link to={linkTo} className="products-alert-link">
              <div className="products-alert-content">
                <Icon iconName={icon} />

                <div className="products-alert-info">
                  <span className="title">{language[name]}</span>
                  <span className="count">{count}</span>
                </div>
              </div>

              <Icon
                iconName="chevronRight"
                size="1.2em"
                className="products-alert-link-icon"
              />
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default ProductAlert;
