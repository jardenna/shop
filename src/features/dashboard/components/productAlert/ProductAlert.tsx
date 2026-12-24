import { ErrorBoundary } from 'react-error-boundary';
import { Link } from 'react-router';
import Card from '../../../../components/cards/Card';
import { chipVariants } from '../../../../components/chips/chipsUtils';
import ErrorBoundaryFallback from '../../../../components/ErrorBoundaryFallback';
import Icon from '../../../../components/icons/Icon';
import SkeletonProductAlert from '../../../../components/skeleton/SkeletonProductAlert';
import { useLanguage } from '../../../language/useLanguage';
import { useGetProductAlertsQuery } from '../../dashboardApiSlice';
import './_product-alert.scss';
import {
  productAlertList,
  type BaseProductAlertList,
} from './productAlertConfig';

export interface ProductAlertList extends BaseProductAlertList {
  count: number;
}

const ProductAlert = () => {
  const { language } = useLanguage();

  const { data: alerts, isLoading, refetch } = useGetProductAlertsQuery();

  if (isLoading) {
    return <SkeletonProductAlert />;
  }

  if (!alerts) {
    return;
  }

  const dashboardProductList: ProductAlertList[] = productAlertList.map(
    (product) => ({
      ...product,
      count: alerts[product.name],
    }),
  );

  return (
    <Card>
      <SkeletonProductAlert />
      <h2>{language.products}</h2>
      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={() => refetch()}
      >
        <ul className="products-alert-list">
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
      </ErrorBoundary>
    </Card>
  );
};

export default ProductAlert;
