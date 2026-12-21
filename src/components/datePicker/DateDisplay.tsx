import useDateFormatter from '../../hooks/useDateFormatter';

export interface DateDisplayProps {
  date: Date | string;
  day?: 'numeric' | '2-digit';
  hour?: 'numeric' | '2-digit';
  minute?: 'numeric' | '2-digit';
  month?: 'numeric' | '2-digit' | 'long' | 'short';
  year?: 'numeric' | '2-digit';
}

const DateDisplay = ({
  date,
  day = '2-digit',
  month = 'long',
  year = 'numeric',
  hour,
  minute,
}: DateDisplayProps) => {
  const { formatDate } = useDateFormatter();
  const dateValue = new Date(date);

  return (
    <time dateTime={dateValue.toISOString()}>
      {formatDate(date, {
        day,
        month,
        year,
        hour,
        minute,
      })}
    </time>
  );
};

export default DateDisplay;
