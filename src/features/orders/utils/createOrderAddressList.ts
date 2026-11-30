import type {
  Address,
  BaseAddress,
} from '../../../app/api/apiTypes/addressApiTypes';

interface createOrderAddressListProps {
  billingAddress: BaseAddress;
  shippingAddress: BaseAddress;
}

export const createOrderAddressList = ({
  billingAddress,
  shippingAddress,
}: createOrderAddressListProps): Address[] => [
  {
    ...billingAddress,
    id: 'billing',
    label: 'addressBilling',
  },
  {
    ...shippingAddress,
    id: 'shipping',
    label: 'addressDelivery',
  },
];
