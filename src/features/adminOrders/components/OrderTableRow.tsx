import { Link } from 'react-router';
import { paymentMethodLabels } from '../../../app/api/apiConstants';
import type { DeliveryStatus } from '../../../app/api/apiTypes/orderApiTypes';
import type { PaymentMethods } from '../../../app/api/apiTypes/paymentApiTypes';
import Badge from '../../../components/badge/Badge';
import Chip from '../../../components/chips/Chip';
import { chipVariants } from '../../../components/chips/chipsUtils';
import DateDisplay from '../../../components/datePicker/DateDisplay';
import MoreLink from '../../../components/MoreLink';
import { AdminPath } from '../../../layout/nav/navConstants';
import type { Language } from '../../../shared/types';
import ProductPrice from '../../shop/components/productPrice/ProductPrice';

interface OrderTableRowProps {
  createdAt: Date;
  customer: string;
  deliveryStatus: DeliveryStatus;
  id: string;
  language: Language;
  paymentMethod: PaymentMethods;
  paymentStatus: string;
  totalPrice: number;
}

const OrderTableRow = ({
  customer,
  deliveryStatus,
  paymentMethod,
  paymentStatus,
  totalPrice,
  createdAt,
  id,
  language,
}: OrderTableRowProps) => (
  <tr>
    <td>
      <Link to={`${AdminPath.AdminOrders}/${id}`}>
        <span className="text-ellipsis">{id}</span>
      </Link>
    </td>
    <td className="text-no-wrap">
      <DateDisplay date={createdAt} />
    </td>
    <td className="text-no-wrap">{customer}</td>
    <td>
      <ProductPrice price={totalPrice} />
    </td>
    <td>{paymentMethodLabels[paymentMethod]}</td>
    <td>
      <Badge
        badgeText={language[paymentStatus.toLowerCase()]}
        className={paymentStatus.toLowerCase()}
      />
    </td>
    <td>
      <Chip
        chipText={language[deliveryStatus]}
        variant={chipVariants[deliveryStatus]}
      />
    </td>
    <td>
      <MoreLink
        linkText={
          deliveryStatus === 'cancelled' ||
          deliveryStatus === 'delivered' ||
          deliveryStatus === 'shipped'
            ? language.viewOrder
            : language.updateOrder
        }
        linkTo={`${AdminPath.AdminOrders}/${id}`}
      />
    </td>
  </tr>
);

export default OrderTableRow;
