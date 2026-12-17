import type { BaseProfile } from '../app/api/apiTypes/shopApiTypes';
import DateDisplay from '../components/datePicker/DateDisplay';
import type { DescriptionListItem } from '../components/descriptionList/DescriptionList';
import DescriptionList from '../components/descriptionList/DescriptionList';
import SkeletonAccountPage from '../components/skeleton/SkeletonAccountPage';
import { useGetMyAccountQuery } from '../features/account/accountApiSlice';
import AccountFormModal from '../features/account/components/AccountFormModal';
import AccountInfoList from '../features/account/components/AccountInfoList';
import { useLanguage } from '../features/language/useLanguage';
import type { InputMode, InputType } from '../shared/types';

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

  const profileDetailsList: DescriptionListItem[] = [
    {
      id: 'username',
      label: language.name,
      value: profile?.username || language.notProvided,
    },
    {
      id: 'dateOfBirth',
      label: language.dateOfBirth,
      value: profile?.dateOfBirth ? (
        <DateDisplay date={profile.dateOfBirth} />
      ) : (
        language.notProvided
      ),
      tooltip: {
        ariaLabel: language.viewInfo,
        tooltipContent: language.birthDateInfo,
      },
    },
    {
      id: 'email',
      label: language.email,
      value: profile?.email || language.notProvided,
    },
    {
      id: 'phoneNo',
      label: language.phone,
      value: profile?.phoneNo || language.notProvided,
      tooltip: {
        ariaLabel: language.viewInfo,
        tooltipContent: language.phoneInfo,
      },
    },
    {
      id: 'fashionPreference',
      label: language.fashionPreference,
      value: profile?.preferredFashion
        ? language[profile.preferredFashion] || ''
        : language.notProvided,
    },
  ];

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
      <DescriptionList list={profileDetailsList} />
      <p>{language.verifyAndUpdateInfo}</p>
      <div>
        {isLoading && <SkeletonAccountPage />}
        {profile && (
          <>
            <AccountInfoList
              profile={profile}
              profileFieldList={profileFieldList}
              onReset={() => refetch}
            />
            <AccountFormModal
              profile={profile}
              profileFieldList={profileFieldList}
            />
          </>
        )}
      </div>
    </>
  );
};

export default MyAccountPage;
