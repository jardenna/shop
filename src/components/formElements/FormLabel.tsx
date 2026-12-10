import ErrorInfoIcon from '../errorInfoIcon/ErrorInfoIcon';
import RequiredIcon from '../RequiredIcon';
import VisuallyHidden from '../VisuallyHidden';
import FormError from './FormError';

interface FormLabelErrorProps {
  ariaErrorId: string;
  id: string;
  labelText: string;
  errorText?: string;
  inputHasNoLabel?: boolean;
  required?: boolean;
}

const FormLabel = ({
  labelText,
  id,
  required,
  inputHasNoLabel,
  errorText,
  ariaErrorId,
}: FormLabelErrorProps) => (
  <>
    {inputHasNoLabel ? (
      <VisuallyHidden htmlFor={id} as="label">
        {labelText}
      </VisuallyHidden>
    ) : (
      <span className="form-label-container">
        <label htmlFor={id}>
          {labelText}
          {required && <RequiredIcon />}
        </label>
        {errorText && (
          <>
            <FormError errorText={errorText} ariaErrorId={ariaErrorId} />
            <ErrorInfoIcon />
          </>
        )}
      </span>
    )}
  </>
);

export default FormLabel;
