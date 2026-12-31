import { Link } from 'react-router';
import SectionHeading from '../../../../adminLayout/sectionHeading/SectionHeading';
import Card from '../../../../components/cards/Card';
import Chip from '../../../../components/chips/Chip';
import Icon from '../../../../components/icons/Icon';
import { useLanguage } from '../../../language/useLanguage';
import ProductPrice from '../../../shop/components/productPrice/ProductPrice';
import './_orders-requiring-action.scss';

const OrdersRequiringAction = () => {
  const { language } = useLanguage();
  return (
    <Card className="order-requiring-action">
      <SectionHeading heading={language.ordersRequiringActionTitle} />

      <section className="order-action">
        <h3 className="order-action-title">Betalt – ikke afsendt</h3>
        <ul className="order-action-list">
          <li className="order-action-item">
            <Link to="/" className="order-action-card">
              <div className="order-action-content">
                <div className="order-action-info">
                  <span>Kunde:Sofie Nørgaard</span>
                  <Chip chipText="Haster" variant="danger" />
                </div>
                <div className="order-action-info">
                  <span className="text-small">19. dec. 2026 kl. 10:14</span>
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
                  <Chip chipText="Haster" variant="danger" />
                </div>
                <div className="order-action-info">
                  <span>19. dec. 2026 kl. 10:14</span>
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
