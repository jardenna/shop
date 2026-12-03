import { addDays, format, setHours, setMinutes, startOfToday } from 'date-fns';
import { useState } from 'react';
import type { ChangeInputType } from '../../shared/types';
import { newDate } from '../../utils/dateUtils';
import { presetTime } from '../../utils/utils';

export const useDatePicker = ({ initialTime }: { initialTime?: Date } = {}) => {
  const initTime = initialTime ? new Date(initialTime) : newDate;
  const formattedTime = format(initTime, 'HH:mm');
  const [selectedDate, setSelectedDate] = useState<Date>(initTime);
  const [timeValue, setTimeValue] = useState(formattedTime);
  const [initialValues] = useState(() => ({
    selectedDate: initTime.getTime(),
    timeValue: formattedTime,
  }));

  const isChanged =
    selectedDate.getTime() !== initialValues.selectedDate ||
    timeValue !== initialValues.timeValue;

  const parseTime = (value: string) => {
    const [hours, minutes] = value.split(':').map(Number);
    return { hours, minutes };
  };

  const updateDateTime = (date: Date, time: string) => {
    const { hours, minutes } = parseTime(time);
    const updatedDate = setHours(setMinutes(new Date(date), minutes), hours);

    setSelectedDate(updatedDate);
    setTimeValue(time);
  };

  const handleTimeChange = (event: ChangeInputType) => {
    updateDateTime(selectedDate, event.target.value);
  };

  const handleDaySelect = (date?: Date) => {
    if (!date) {
      return;
    }

    updateDateTime(date, timeValue);
  };

  const handlePresetSelect = (days: number, time = presetTime) => {
    updateDateTime(addDays(startOfToday(), days), time);
  };

  return {
    onTimeChange: handleTimeChange,
    onDaySelect: handleDaySelect,
    onPresetSelect: handlePresetSelect,
    selectedDate,
    timeValue,
    isChanged,
  };
};
