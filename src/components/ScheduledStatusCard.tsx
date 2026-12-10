import { isBefore } from 'date-fns';
import type { InputChangeHandler, Language } from '../shared/types';
import { newDate, startOfToday } from '../utils/dateUtils';
import DateDisplay from './datePicker/DateDisplay';
import DatePicker from './datePicker/DatePicker';
import TimeInput from './formElements/TimeInput';
import Icon from './icons/Icon';
import Popup from './popup/Popup';
import RequiredIcon from './RequiredIcon';

export interface BaseScheduledStatusCardProps {
  onTimeChange: InputChangeHandler;
  selectedDate: Date;
  timeValue: string;
  onSelectDate: (date: Date) => void;
}

interface ScheduledStatusCardProps extends BaseScheduledStatusCardProps {
  language: Language;
}

const ScheduledStatusCard = ({
  language,
  timeValue,
  onTimeChange,
  selectedDate,
  onSelectDate,
}: ScheduledStatusCardProps) => (
  <div className="scheduled-status-card">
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
        required
      />
    </div>
  </div>
);

export default ScheduledStatusCard;
