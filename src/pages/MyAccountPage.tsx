import { ErrorBoundary } from 'react-error-boundary';
import type { BaseProfile } from '../app/api/apiTypes/shopApiTypes';
import DescriptionList from '../components/descriptionList/DescriptionList';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import type { BaseInputProps } from '../components/formElements/Input';
import SkeletonAccountPage from '../components/skeleton/SkeletonAccountPage';
import { useGetMyAccountQuery } from '../features/account/accountApiSlice';
import AccountFormModal from '../features/account/components/AccountFormModal';
import getProfileDetailsList, {
  profileFieldList,
} from '../features/account/getProfileDetailsList';
import { useLanguage } from '../features/language/useLanguage';

export interface ProfileFieldListProps extends BaseInputProps {
  id: keyof BaseProfile;
  label: string;
}

const MyAccountPage = () => {
  const { language } = useLanguage();
  const { data: profile, isLoading, refetch } = useGetMyAccountQuery();

  return (
    <>
      <p>{language.verifyAndUpdateInfo}</p>
      <div>
        {isLoading && <SkeletonAccountPage />}
        <SkeletonAccountPage />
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
