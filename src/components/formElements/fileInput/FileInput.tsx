import type { FileName } from '../../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../../features/language/useLanguage';
import type { InputChangeHandler } from '../../../shared/types';
import Icon from '../../icons/Icon';
import InputInfo from '../InputInfo';
import './_file-input.scss';

interface FileInputProps {
  id: string;
  inputInfo: string;
  name: FileName;
  onChange: InputChangeHandler;
  errorText?: string;
  multiple?: boolean;
  required?: boolean;
}

const FileInput = ({
  onChange,
  name,
  id,
  multiple,
  required,
  errorText,
  inputInfo,
}: FileInputProps) => {
  const { language } = useLanguage();

  return (
    <div>
      <label htmlFor="images" className="file-upload-label btn btn-primary">
        <Icon iconName="upload" />
        {language.browseImages}
      </label>
      <input
        type="file"
        onChange={onChange}
        name={name}
        id={id}
        multiple={multiple}
        className="visually-hidden"
        aria-invalid={errorText ? true : undefined}
        aria-required={required || undefined}
        aria-errormessage={errorText ? `err-${id}` : undefined}
      />
      <InputInfo inputInfo={inputInfo} />
    </div>
  );
};

export default FileInput;
