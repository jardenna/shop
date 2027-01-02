import { Link } from 'react-router';
import type { OrderAction } from '../../../../app/api/apiTypes/dashboardApiTypes';
import Chip from '../../../../components/chips/Chip';
import Icon from '../../../../components/icons/Icon';
import { useLanguage } from '../../../language/useLanguage';
import ProductPrice from '../../../shop/components/productPrice/ProductPrice';

interface OrderActionsProps {
  orderActions: OrderAction[];
}

const OrderActions = ({ orderActions }: OrderActionsProps) => {
  const { language } = useLanguage();

  return (
    <section className="order-actions">
      <h3 className="order-action-title">Betalt – ikke afsendt</h3>
      <ul className="order-action-list">
        {orderActions.map((action) => (
          <li className="order-action-item" key={action.id}>
            <Link to="/" className="order-action-card">
              <div className="order-action-content">
                <div className="order-action-info">
                  <span>
                    {language.customer}: {action.username}
                  </span>
                  <Chip chipText="Frist 19/12 26" variant="warning" />
                </div>
                <div className="order-action-info">
                  <span className="text-small">
                    Afgivet den 19. dec. 2026 kl. 10:14
                  </span>
                  <ProductPrice price={1234} />
                </div>
              </div>
              <Icon iconName="chevronRight" size="1.2em" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default OrderActions;
