import { isBefore } from 'date-fns';
import type { Status } from '../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../features/language/useLanguage';
import type { InputChangeHandler, RefElementType } from '../shared/types';
import { newDate, startOfToday } from '../utils/dates';
import DateDisplay from './datePicker/DateDisplay';
import DatePicker from './datePicker/DatePicker';
import TimeInput from './formElements/TimeInput';
import Icon from './icons/Icon';
import Popup from './popup/Popup';
import Selectbox, { type SelectChangeHandler } from './selectbox/Selectbox';
import type { StatusOptionsValues } from './SharedCategoryInputs';

export interface BaseStatusInputsProps {
  id: string;
  labelText: string;
  name: string;
  onSelectStatus: SelectChangeHandler<StatusOptionsValues>;
  onTimeChange: InputChangeHandler;
  selectedDate: Date;
  timeValue: string;
  value: Status;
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
  value,
  id,
  name,
  onSelectStatus,
}: StatusInputsProps) => {
  const { language } = useLanguage();

  const statusOptions: StatusOptionsValues[] = [
    {
      label: 'inactive',
      value: 'Inactive',
    },
    {
      label: 'scheduled',
      value: 'Scheduled',
    },
    {
      label: 'published',
      value: 'Published',
    },
  ];

  const translatedOptions = statusOptions.map((option) => ({
    ...option,
    label: language[option.label],
  }));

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
        <div className="flex">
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
              disabled={(date: Date) => isBefore(date, startOfToday)}
              startMonth={newDate}
              captionLayout="label"
              required
            />
          </Popup>
        </div>
      )}
    </>
  );
};

export default StatusInputs;
