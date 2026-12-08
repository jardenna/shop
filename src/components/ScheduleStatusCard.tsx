import type { Language } from '../shared/types';
import DateDisplay from './datePicker/DateDisplay';

interface ScheduleStatusCardProps {
  language: Language;
  selectedDate: Date;
  selectedTime: string;
}

const ScheduleStatusCard = ({
  language,
  selectedDate,
  selectedTime,
}: ScheduleStatusCardProps) => (
  <span className="status-message">
    <span>{language.publishAutomatically}:</span>
    <strong>
      <DateDisplay date={selectedDate} day="numeric" />,
    </strong>
    <strong>{selectedTime}</strong>
  </span>
);

export default ScheduleStatusCard;
