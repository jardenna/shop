import type { Language } from '../shared/types';
import DateDisplay from './datePicker/DateDisplay';

interface ScheduleInfoMessageProps {
  language: Language;
  selectedDate: Date;
  selectedTime: string;
}

const ScheduleInfoMessage = ({
  language,
  selectedDate,
  selectedTime,
}: ScheduleInfoMessageProps) => (
  <span className="status-message">
    <span>{language.publishAutomatically}:</span>
    <strong>
      <DateDisplay date={selectedDate} day="numeric" />,
    </strong>
    <strong>{selectedTime}</strong>
  </span>
);

export default ScheduleInfoMessage;
