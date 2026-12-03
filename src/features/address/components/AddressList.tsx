import type { ReactElement } from 'react';
import type { Address } from '../../../app/api/apiTypes/addressApiTypes';
import type { StandardAddressIds } from '../../../app/api/apiTypes/sharedApiTypes';
import ChangeAddressModal from '../../../components/Modal/ChangeAddressModal';
import type { Language, RefBtnType } from '../../../shared/types';
import AddressFormModal from './AddressFormModal';
import AddressInfoListContent from './AddressInfoListContent';
import './_address-list.scss';

interface AddressListProps {
  addresses: Address[];
  billingAddressId: string;
  language: Language;
  shippingAddressId: string;
  username: string;
  buttonRef?: RefBtnType;
  onChangeAddress: (address: StandardAddressIds) => void;
  renderAddressFooter?: (address: Address) => ReactElement;
}
const AddressList = ({
  addresses,
  username,
  language,
  buttonRef,
  billingAddressId,
  shippingAddressId,
  onChangeAddress,
  renderAddressFooter,
}: AddressListProps) => (
  <>
    <ul className="address-list">
      {addresses.map((address) => (
        <li key={address.id} className="address-item">
          <AddressInfoListContent address={address} username={address.name} />
          {renderAddressFooter?.(address)}
        </li>
      ))}
    </ul>

    <div className="address-actions">
      {addresses.length > 1 && (
        <ChangeAddressModal
          addresses={addresses}
          billingAddressId={billingAddressId}
          shippingAddressId={shippingAddressId}
          language={language}
          onChangeAddress={onChangeAddress}
        />
      )}

      <AddressFormModal
        id={null}
        username={username}
        headerText={language.createNewAddress}
        submitLabel={language.createNewAddress}
        disabled={addresses.length === 4}
        buttonRef={buttonRef}
      />
    </div>
  </>
);

export default AddressList;
