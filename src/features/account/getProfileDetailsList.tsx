import type {
  BaseProfile,
  PreferredFashion,
} from '../../app/api/apiTypes/shopApiTypes';
import DateDisplay from '../../components/datePicker/DateDisplay';
import type { DescriptionListItem } from '../../components/descriptionList/DescriptionList';
import type { ProfileFieldListProps } from '../../pages/MyAccountPage';
import type { Language } from '../../shared/types';

interface GetProfileDetailsListProps {
  fallbackInfo: string;
  language: Language;
  profile: BaseProfile;
}

export const preferredFashion: PreferredFashion[] = [
  'mensFashion',
  'womensFashion',
  'kidsFashion',
  'noPreference',
];

export const profileFieldList: ProfileFieldListProps[] = [
  {
    id: 'username',
    label: 'name',
    required: true,
  },
  {
    id: 'dateOfBirth',
    type: 'date',
    label: 'dateOfBirth',
  },
  {
    id: 'email',
    label: 'email',
    type: 'email',
    required: true,
    inputMode: 'email',
  },
  {
    id: 'phoneNo',
    label: 'phone',
    type: 'tel',
    inputMode: 'tel',
  },
];

const getProfileDetailsList = ({
  profile,
  language,
  fallbackInfo,
}: GetProfileDetailsListProps): DescriptionListItem[] => [
  {
    id: 'username',
    label: language.name,
    value: profile.username,
  },
  {
    id: 'dateOfBirth',
    label: language.dateOfBirth,
    value: profile.dateOfBirth ? (
      <DateDisplay date={profile.dateOfBirth} />
    ) : (
      fallbackInfo
    ),
    tooltip: {
      ariaLabel: language.viewInfo,
      tooltipContent: language.birthDateInfo,
    },
  },
  {
    id: 'email',
    label: language.email,
    value: profile.email,
  },
  {
    id: 'phoneNo',
    label: language.phone,
    value: profile.phoneNo ?? fallbackInfo,
    tooltip: {
      ariaLabel: language.viewInfo,
      tooltipContent: language.phoneInfo,
    },
  },
  {
    id: 'fashionPreference',
    label: language.fashionPreference,
    value: language[profile.preferredFashion],
  },
];

export default getProfileDetailsList;
