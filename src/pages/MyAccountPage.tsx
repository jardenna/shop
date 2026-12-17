import { ErrorBoundary } from 'react-error-boundary';
import type { BaseProfile } from '../app/api/apiTypes/shopApiTypes';
import DescriptionList from '../components/descriptionList/DescriptionList';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import type { BaseInputProps } from '../components/formElements/Input';
import SkeletonAccountPage from '../components/skeleton/SkeletonAccountPage';
import { useGetMyAccountQuery } from '../features/account/accountApiSlice';
import AccountFormModal from '../features/account/components/AccountFormModal';
import getProfileDetailsList from '../features/account/getProfileDetailsList';
import { useLanguage } from '../features/language/useLanguage';

export interface ProfileFieldListProps extends BaseInputProps {
  label: string;
  name: keyof BaseProfile;
}

const MyAccountPage = () => {
  const { language } = useLanguage();
  const { data: profile, isLoading, refetch } = useGetMyAccountQuery();

  const profileFieldList: ProfileFieldListProps[] = [
    {
      name: 'username',
      label: 'name',
      required: true,
    },
    {
      name: 'dateOfBirth',
      type: 'date',
      label: 'dateOfBirth',
    },
    {
      name: 'email',
      label: 'email',
      type: 'email',
      required: true,
      inputMode: 'email',
    },
    {
      name: 'phoneNo',
      label: 'phone',
      type: 'tel',
      inputMode: 'tel',
    },
  ];

  return (
    <>
      <p>{language.verifyAndUpdateInfo}</p>
      <div>
        {isLoading && <SkeletonAccountPage />}
        {profile && (
          <ErrorBoundary
            FallbackComponent={ErrorBoundaryFallback}
            onReset={() => refetch}
          >
            <DescriptionList
              list={getProfileDetailsList({
                profile,
                language,
                fallbackInfo: language.notProvided,
              })}
            />

            <AccountFormModal
              profile={profile}
              profileFieldList={profileFieldList}
            />
          </ErrorBoundary>
        )}
      </div>
    </>
  );
};

export default MyAccountPage;
