import type { Status } from '../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../features/language/useLanguage';
import type {
  InputChangeHandler,
  RefElementType,
  StatusOptionsProps,
} from '../shared/types';
import { presetTime } from '../utils/utils';
import Badge from './badge/Badge';
import Button from './Button';
import InfoMessage from './infoMessage/InfoMessage';
import ScheduledStatusCard from './ScheduledStatusCard';
import ScheduleInfoMessage from './ScheduleInfoMessage';
import Selectbox, { type SelectChangeHandler } from './selectbox/Selectbox';

export interface BaseStatusInputsProps {
  id: string;
  labelText: string;
  name: string;
  onSelectStatus: SelectChangeHandler<StatusOptionsProps>;
  onTimeChange: InputChangeHandler;
  selectedDate: Date;
  timeValue: string;
  value: Status;
  onPresetSelect: (days: number, time?: string) => void;
  onSelectDate: (date: Date) => void;
}

interface StatusInputsProps extends BaseStatusInputsProps {
  max?: number;
  min?: number;
  ref?: RefElementType;
}

const StatusInputs = ({
  onSelectDate,
  selectedDate,
  timeValue,
  onTimeChange,
  labelText,
  min,
  max,
  ref,
  onPresetSelect,
  value,
  id,
  name,
  onSelectStatus,
}: StatusInputsProps) => {
  const { language } = useLanguage();

  const statusOptions: StatusOptionsProps[] = [
    {
      label: language.inactive,
      value: 'Inactive',
      status: 'Inactive',
    },
    {
      label: `${language.schedule} (${language.publishAtSelectedTime})`,
      value: 'Scheduled',
      status: 'Scheduled',
    },
    {
      label: language.publish,
      value: 'Published',
      status: 'Published',
    },
  ];

  const translatedOptions: StatusOptionsProps[] = statusOptions.map(
    (option): StatusOptionsProps => ({
      ...option,
    }),
  );

  const handlePresetClick = (days: number) => {
    onPresetSelect(days);
  };

  return (
    <>
      <Selectbox
        id={id}
        options={translatedOptions}
        onChange={onSelectStatus}
        name={name}
        labelText={labelText}
        value={value}
        ref={ref}
        required
      />
      {value === 'Scheduled' && (
        <>
          <div className="custom-select-date">
            <Badge badgeText={language.custom} variant="scheduled" />
            <Button
              variant="default"
              onClick={() => {
                handlePresetClick(1);
              }}
            >
              {language.tomorrow} {presetTime.replace(/^0/, '')}
            </Button>

            <Button
              variant="default"
              onClick={() => {
                handlePresetClick(7);
              }}
            >
              {language.nextWeek}
            </Button>
          </div>
          <ScheduledStatusCard
            onSelectDate={onSelectDate}
            selectedDate={selectedDate}
            language={language}
            timeValue={timeValue}
            onTimeChange={onTimeChange}
            min={min}
            max={max}
          />

          <InfoMessage type="success" customIconName="calendar">
            <ScheduleInfoMessage
              language={language}
              selectedDate={selectedDate}
              selectedTime={timeValue}
            />
          </InfoMessage>
        </>
      )}
    </>
  );
};

export default StatusInputs;
