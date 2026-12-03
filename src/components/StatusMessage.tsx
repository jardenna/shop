import type { Language } from '../shared/types';
import DateDisplay from './datePicker/DateDisplay';

interface StatusMessageProps {
  language: Language;
  selectedDate: Date;
  selectedTime: string;
}

const StatusMessage = ({
  language,
  selectedDate,
  selectedTime,
}: StatusMessageProps) => (
  <span className="status-message">
    <span>{language.publishAutomatically}:</span>
    <strong>
      <DateDisplay date={selectedDate} day="numeric" />,
    </strong>
    <strong>{selectedTime}</strong>
  </span>
);

export default StatusMessage;
