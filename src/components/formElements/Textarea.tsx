import type { ChangeTextAreaType, OmitChecked } from '../../shared/types';
import FormLabel from './FormLabel';
import type { InputProps } from './Input';

type OmittedProps = OmitChecked<
  InputProps,
  | 'className'
  | 'type'
  | 'checked'
  | 'placeholder'
  | 'autoComplete'
  | 'min'
  | 'max'
  | 'maxLength'
  | 'multiple'
  | 'ref'
  | 'onChange'
>;

interface TextareaProps extends OmittedProps {
  ariaHidden?: boolean;
  rows?: number;
  tabIndex?: number;
  onChange: (event: ChangeTextAreaType) => void;
}

const Textarea = ({
  value,
  tabIndex,
  id,
  name,
  inputHasNoLabel,
  required,
  labelText,
  onChange,
  errorText,
  rows = 3,
  ariaHidden,
}: TextareaProps) => {
  const ariaErrorId = `${id}-error`;
  return (
    <div className="input-container">
      <FormLabel
        errorText={errorText}
        required={required}
        labelText={labelText}
        id={id}
        inputHasNoLabel={inputHasNoLabel}
        ariaErrorId={ariaErrorId}
      />

      <textarea
        aria-errormessage={errorText ? ariaErrorId : undefined}
        name={name}
        id={id}
        value={value}
        onChange={onChange}
        tabIndex={tabIndex}
        aria-invalid={errorText ? true : undefined}
        rows={rows}
        aria-hidden={ariaHidden || undefined}
      />
    </div>
  );
};

export default Textarea;
