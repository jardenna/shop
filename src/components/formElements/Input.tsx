import { type ReactNode, type SyntheticEvent, useId } from 'react';
import type {
  AutoComplete,
  BlurEventType,
  InputChangeHandler,
  InputMode,
  InputType,
  RefInputType,
} from '../../shared/types';
import FormLabel from './FormLabel';
import InputInfo from './InputInfo';

export interface InputProps {
  id: string;
  labelText: string;
  name: string;
  onChange: InputChangeHandler;
  value: string | number;
  autoComplete?: AutoComplete;
  autoFocus?: boolean;
  checked?: boolean;
  className?: string;
  disabled?: boolean;
  errorText?: string;
  inputHasNoLabel?: boolean;
  inputInfo?: string;
  inputMode?: InputMode;
  inputSuffix?: ReactNode;
  max?: number | string;
  maxLength?: number;
  min?: number | string;
  multiple?: boolean;
  placeholder?: string;
  readOnly?: boolean;
  ref?: RefInputType;
  required?: boolean;
  step?: number;
  type?: InputType;
  variant?: 'secondary';
  onBlur?: (event: BlurEventType) => void;
  onFocus?: () => void;
}

const Input = ({
  id,
  ref,
  type,
  step,
  required,
  labelText,
  name,
  value,
  inputHasNoLabel,
  checked,
  className = '',
  errorText,
  onChange,
  onBlur,
  min,
  multiple,
  max,
  inputSuffix,
  placeholder,
  maxLength,
  autoComplete = 'off',
  autoFocus,
  onFocus,
  disabled,
  inputInfo,
  inputMode,
  readOnly,
  variant,
}: InputProps) => {
  const unitId = useId();
  const handleOnInput = (event: SyntheticEvent<HTMLInputElement>) => {
    if (!maxLength) {
      return;
    }

    const inputElement = event.currentTarget;
    const inputValue = inputElement.value;

    if (inputValue.length > maxLength) {
      inputElement.value = inputValue.slice(0, maxLength);
    }
  };

  const ariaErrorId = `${id}-error`;

  return (
    <>
      <div className={`input-container ${variant ?? ''}`}>
        <FormLabel
          required={required}
          labelText={labelText}
          id={id}
          ariaErrorId={ariaErrorId}
          inputHasNoLabel={inputHasNoLabel}
          errorText={errorText}
        />
        <div className={inputSuffix ? 'input-suffix-container' : undefined}>
          <input
            step={step}
            readOnly={readOnly}
            ref={ref}
            multiple={multiple}
            type={type || 'text'}
            name={name}
            checked={checked}
            onChange={onChange}
            className={className}
            value={value}
            autoFocus={autoFocus}
            id={id}
            aria-invalid={errorText ? true : undefined}
            aria-required={required && !disabled}
            aria-errormessage={errorText ? ariaErrorId : undefined}
            onBlur={onBlur}
            placeholder={placeholder}
            min={min}
            max={max}
            autoComplete={autoComplete}
            required
            onInput={handleOnInput}
            onFocus={onFocus}
            disabled={disabled}
            inputMode={inputMode}
            aria-describedby={inputSuffix ? unitId : undefined}
          />
          {inputSuffix && (
            <span className="input-suffix" id={unitId}>
              {inputSuffix}
            </span>
          )}
        </div>
      </div>
      {inputInfo && <InputInfo inputInfo={inputInfo} />}
    </>
  );
};

export default Input;
