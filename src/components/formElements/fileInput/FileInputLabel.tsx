import Icon from '../../icons/Icon';
import RequiredIcon from '../../RequiredIcon';
import FormError from '../FormError';

interface FileInputLabelProps {
  id: string;
  labelText: string;
  className?: string;
  errorText?: string;
  required?: boolean;
}

const FileInputLabel = ({
  labelText,
  id,
  required,
  className = '',
  errorText,
}: FileInputLabelProps) => (
  <div>
    {errorText && (
      <FormError errorText={errorText} ariaErrorId={`${id}-error`} />
    )}
    <label htmlFor={id} className={`file-upload-label ${className}`}>
      <Icon iconName="upload" />
      {labelText}
      {required && <RequiredIcon />}
    </label>
  </div>
);

export default FileInputLabel;
