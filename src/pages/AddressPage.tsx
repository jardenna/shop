import { ErrorBoundary } from 'react-error-boundary';
import type { StandardAddressIds } from '../app/api/apiTypes/sharedApiTypes';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import Skeleton from '../components/skeleton/Skeleton';
import SkeletonCardList from '../components/skeleton/skeletonCardList/SkeletonCardList';
import {
  useGetAddressesQuery,
  useUpdateAddressMutation,
} from '../features/address/addressesApiSlice';
import AddressList from '../features/address/components/AddressList';
import AddressListFooter from '../features/address/components/AddressListFooter';
import { useAuth } from '../features/auth/hooks/useAuth';
import { useLanguage } from '../features/language/useLanguage';
import { findStandardAddress, getAddressUpdates } from '../utils/addressUtils';

const AddressPage = () => {
  const { language } = useLanguage();
  const { data: addresses, isLoading, refetch } = useGetAddressesQuery();
  const { currentUser } = useAuth();
  const [updateAddress] = useUpdateAddressMutation();

  const handleChangeAddress = async ({
    shippingAddressId,
    billingAddressId,
  }: StandardAddressIds) => {
    const addressUpdates = getAddressUpdates({
      shippingAddressId,
      billingAddressId,
    });

    for (const { addressId, standardAddress } of addressUpdates) {
      const address = addresses?.find((item) => item.id === addressId);

      if (!address) {
        return;
      }

      await updateAddress({
        id: address.id,
        address: {
          ...address,
          standardAddress,
        },
      }).unwrap();
    }
  };

  const shippingAddressId = findStandardAddress({
    id: 'addressDelivery',
    addresses,
  });

  const billingAddressId = findStandardAddress({
    id: 'addressBilling',
    addresses,
  });

  return (
    <>
      <p>{language.addOrManageAddress}</p>
      {isLoading && (
        <SkeletonCardList count={3} className="small-card">
          <Skeleton />
        </SkeletonCardList>
      )}
      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={() => refetch}
      >
        {addresses && (
          <AddressList
            onChangeAddress={handleChangeAddress}
            addresses={addresses}
            language={language}
            username={currentUser?.username ?? ''}
            billingAddressId={billingAddressId}
            shippingAddressId={shippingAddressId}
            renderAddressFooter={(address) => (
              <AddressListFooter address={address} language={language} />
            )}
          />
        )}
      </ErrorBoundary>
    </>
  );
};

export default AddressPage;
