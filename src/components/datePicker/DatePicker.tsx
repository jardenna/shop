import { DayPicker, type OnSelectHandler } from 'react-day-picker';
import { da, enGB } from 'react-day-picker/locale';
import 'react-day-picker/style.css';
import { useLanguage } from '../../features/language/useLanguage';
import { newDate } from '../../utils/dateUtils';
import VisuallyHidden from '../VisuallyHidden';
import './_date-picker.scss';

type CaptionLayout =
  'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years';

interface DatePickerProps {
  labelText: string;
  onSelectDate: OnSelectHandler<Date>;
  selectedDate: Date;
  captionLayout?: CaptionLayout;
  errorText?: string;
  inputHasNoLabel?: boolean;
  required?: boolean;
  startMonth?: Date;
  disabled?: (date: Date) => boolean;
}

const DatePicker = ({
  onSelectDate,
  selectedDate,
  labelText,
  required,
  disabled,
  inputHasNoLabel,
  errorText,
  startMonth,
  captionLayout = 'dropdown',
}: DatePickerProps) => {
  const { selectedLanguage } = useLanguage();

  const locales = selectedLanguage === 'en' ? enGB : da;

  return (
    <div className="input-container date-picker-container">
      <span className={inputHasNoLabel ? '' : 'form-label-container'}>
        {inputHasNoLabel ? (
          <VisuallyHidden>{labelText}</VisuallyHidden>
        ) : (
          <span>
            {labelText}
            {required && <span aria-hidden>*</span>}
          </span>
        )}
        {errorText && <span className="error-message">{errorText}</span>}
      </span>
      <DayPicker
        fixedWeeks
        required
        disabled={disabled}
        captionLayout={captionLayout}
        startMonth={startMonth}
        mode="single"
        selected={selectedDate}
        onSelect={onSelectDate}
        today={newDate}
        locale={locales}
      />
    </div>
  );
};

export default DatePicker;
