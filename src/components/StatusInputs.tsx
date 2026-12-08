import { isBefore } from 'date-fns';
import type { Status } from '../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../features/language/useLanguage';
import type {
  InputChangeHandler,
  RefElementType,
  StatusOptionsProps,
} from '../shared/types';
import { newDate, startOfToday } from '../utils/dateUtils';
import { presetTime } from '../utils/utils';
import Badge from './badge/Badge';
import Button from './Button';
import DateDisplay from './datePicker/DateDisplay';
import DatePicker from './datePicker/DatePicker';
import TimeInput from './formElements/TimeInput';
import Icon from './icons/Icon';
import InfoMessage from './infoMessage/InfoMessage';
import Popup from './popup/Popup';
import RequiredIcon from './RequiredIcon';
import ScheduleStatusCard from './ScheduleStatusCard';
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
          <div className="scheduled-card">
            <div className="scheduled-date">
              <span className="scheduled-date-label">
                {language.releaseDate}
                <RequiredIcon />
              </span>
              <Popup
                triggerBtnVariant="secondary"
                ariaLabel="ariaLabel"
                triggerContent={
                  <>
                    <Icon iconName="calendar" />
                    <DateDisplay date={selectedDate} day="numeric" />
                  </>
                }
              >
                <DatePicker
                  onSelectDate={onSelectDate}
                  selectedDate={selectedDate}
                  labelText={language.releaseDate}
                  inputHasNoLabel
                  disabled={(date: Date) => isBefore(date, startOfToday)}
                  startMonth={newDate}
                  captionLayout="label"
                  required
                />
              </Popup>
            </div>
            <div className="scheduled-time">
              <TimeInput
                value={timeValue}
                onChange={onTimeChange}
                id="time"
                labelText={language.time}
                name="time"
                min={min}
                max={max}
                required
              />
            </div>
          </div>
          <InfoMessage
            message={
              <ScheduleStatusCard
                language={language}
                selectedDate={selectedDate}
                selectedTime={timeValue}
              />
            }
            type="success"
            customIconName="calendar"
          />
        </>
      )}
    </>
  );
};

export default StatusInputs;
