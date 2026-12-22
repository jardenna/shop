import type { DashboardPeriodOption } from '../../../app/api/apiTypes/sharedApiTypes';
import Selectbox, {
  type SelectChangeHandler,
} from '../../../components/selectbox/Selectbox';
import type { OptionType } from '../../../shared/types';
import { useLanguage } from '../../language/useLanguage';

interface DashboardPeriodOptionList {
  label: string;
  value: DashboardPeriodOption;
}

interface PeriodSelectorProps {
  labelText: string;
  name: string;
  onSelectPeriod: SelectChangeHandler<OptionType>;
  value: string;
}

const kpiOptions: DashboardPeriodOptionList[] = [
  {
    label: 'last7Days',
    value: '7',
  },
  {
    label: 'last30Days',
    value: '30',
  },
  {
    label: 'last12Months',
    value: '365',
  },
];

const PeriodSelector = ({
  name,
  labelText,
  onSelectPeriod,
  value,
}: PeriodSelectorProps) => {
  const { language } = useLanguage();

  const translatedOptions: OptionType[] = kpiOptions.map(
    (option): OptionType => ({
      ...option,
      label: language[option.label],
    }),
  );

  return (
    <Selectbox
      id={name}
      variant="secondary"
      value={value}
      options={translatedOptions}
      onChange={onSelectPeriod}
      inputHasNoLabel
      name={name}
      labelText={labelText}
    />
  );
};

export default PeriodSelector;
