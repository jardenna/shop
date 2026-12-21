import { useLanguage } from '../features/language/useLanguage';
import { dateToLocaleMap } from '../utils/dateUtils';

const useDateFormatter = () => {
  const { selectedLanguage } = useLanguage();
  const locale = dateToLocaleMap[selectedLanguage];

  const formatDate = (
    date: Date | string,
    options: Intl.DateTimeFormatOptions = {},
  ) => {
    const dateValue =
      typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
        ? new Date(`${date}T12:00:00`)
        : new Date(date);

    return new Intl.DateTimeFormat(locale, options).format(dateValue);
  };

  return { formatDate };
};

export default useDateFormatter;
