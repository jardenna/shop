import type { OptionProps } from 'react-select';
import type { Status } from '../../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../../features/language/useLanguage';
import CustomOption from './CustomOption';

interface CategoryOptionsProps {
  label: string;
  value: Status;
}

const StatusOptions = (props: OptionProps<CategoryOptionsProps>) => {
  const { language } = useLanguage();

  return (
    <CustomOption
      {...props}
      render={(data) => (
        <>
          <span>{data.label}</span>
          <span className="text-italic">
            {data.value === 'Scheduled' &&
              `(${language.publishAtSelectedTime})`}
          </span>
        </>
      )}
    />
  );
};

export default StatusOptions;
