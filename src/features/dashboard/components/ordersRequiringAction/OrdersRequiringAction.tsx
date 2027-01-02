import { Link } from 'react-router';
import SectionHeading from '../../../../adminLayout/sectionHeading/SectionHeading';
import Card from '../../../../components/cards/Card';
import Chip from '../../../../components/chips/Chip';
import Icon from '../../../../components/icons/Icon';
import { useLanguage } from '../../../language/useLanguage';
import ProductPrice from '../../../shop/components/productPrice/ProductPrice';
import { useGetOrderActionsQuery } from '../../dashboardApiSlice';
import './_orders-requiring-action.scss';
import OrderActions from './OrderActions';

const OrdersRequiringAction = () => {
  const { language } = useLanguage();

  const { data: orderActions } = useGetOrderActionsQuery();

  return (
    <Card className="order-requiring-action">
      <SectionHeading heading={language.ordersRequiringActionTitle} />

      {orderActions && (
        <OrderActions orderActions={orderActions.unprocessedOrders} />
      )}

      <section className="order-action">
        <h3 className="order-action-title">Betalt – ikke afsendt</h3>
        <ul className="order-action-list">
          <li className="order-action-item">
            <Link to="/" className="order-action-card">
              <div className="order-action-content">
                <div className="order-action-info">
                  <span>Kunde:Sofie Nørgaard</span>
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
          <li className="order-action-item">
            <Link to="/" className="order-action-card">
              <div className="order-action-content">
                <div className="order-action-info">
                  <span>Kunde:Sofie Nørgaard</span>
                  <Chip chipText="Overskredet 19/12 26" variant="danger" />
                </div>
                <div className="order-action-info">
                  <span>Afgivet den 19. dec. 2026 kl. 10:14</span>
                  <ProductPrice price={1234} />
                </div>
              </div>
              <Icon iconName="chevronRight" size="1.2em" />
            </Link>
          </li>
        </ul>
      </section>
      <section className="order-actions">
        <h3 className="order-action-title">Klar til afsendelse</h3>
        <ul className="order-action-list">
          <li className="order-action-item">
            <Link to="/" className="order-action-card">
              <div className="order-action-content">
                <div className="order-action-info">
                  <span>Kunde:Sofie Nørgaard</span>
                  <Chip chipText="Frist 19/12 26" variant="info" />
                </div>
                <div className="order-action-info">
                  <span className="text-small">
                    Behandlet den 19. dec. 2026 kl. 10:14
                  </span>
                  <ProductPrice price={1234} />
                </div>
              </div>
              <Icon iconName="chevronRight" size="1.2em" />
            </Link>
          </li>
          <li className="order-action-item">
            <Link to="/" className="order-action-card">
              <div className="order-action-content">
                <div className="order-action-info">
                  <span>Kunde:Sofie Nørgaard</span>
                  <Chip chipText="Ny" variant="success" />
                </div>
                <div className="order-action-info">
                  <span className="text-small">
                    Behandlet den 19. dec. 2026 kl. 10:14
                  </span>
                  <ProductPrice price={1234} />
                </div>
              </div>
              <Icon iconName="chevronRight" size="1.2em" />
            </Link>
          </li>
        </ul>
      </section>
    </Card>
  );
};

export default OrdersRequiringAction;
