import type { FileName } from '../../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../../features/language/useLanguage';
import type {
  InputBlurHandler,
  InputChangeHandler,
} from '../../../shared/types';
import InputInfo from '../InputInfo';
import FileInputLabel from './FileInputLabel';

interface FileInputProps {
  id: string;
  inputInfo: string;
  name: FileName;
  onChange: InputChangeHandler;
  errorText?: string;
  multiple?: boolean;
  onBlur?: InputBlurHandler;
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
  onBlur,
}: FileInputProps) => {
  const { language } = useLanguage();

  return (
    <div>
      <FileInputLabel
        id={id}
        labelText={language.browseImages}
        className="btn btn-primary"
        errorText={errorText}
        required={required}
      />

      <input
        type="file"
        onChange={onChange}
        name={name}
        id={id}
        multiple={multiple}
        className="visually-hidden"
        aria-invalid={errorText ? true : undefined}
        aria-required={required}
        aria-errormessage={errorText ? `err-${id}` : undefined}
        onBlur={onBlur}
      />
      <InputInfo inputInfo={inputInfo} />
    </div>
  );
};

export default FileInput;
