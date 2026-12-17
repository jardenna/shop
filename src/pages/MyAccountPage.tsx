import { ErrorBoundary } from 'react-error-boundary';
import type { BaseProfile } from '../app/api/apiTypes/shopApiTypes';
import DescriptionList from '../components/descriptionList/DescriptionList';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import SkeletonAccountPage from '../components/skeleton/SkeletonAccountPage';
import { useGetMyAccountQuery } from '../features/account/accountApiSlice';
import AccountFormModal from '../features/account/components/AccountFormModal';
import { useLanguage } from '../features/language/useLanguage';
import type { InputMode, InputType } from '../shared/types';
import getProfileDetailsList from './getProfileDetailsList';

export interface BaseInputListProps {
  inputMode?: InputMode;
  required?: boolean;
  type?: InputType;
}

export interface ProfileFieldListProps extends BaseInputListProps {
  label: string;
  name: keyof BaseProfile;
  tooltip?: string;
}

export interface ProfileFieldListPropsNew {
  label: string;
  name: string;
  tooltip?: string;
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
      tooltip: language.birthDateInfo,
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
      tooltip: language.phoneInfo,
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
