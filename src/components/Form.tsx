import type { ReactNode } from 'react';
import { useLanguage } from '../features/language/useLanguage';
import type { RefFormType } from '../shared/types';
import Button from './Button';

interface CancelButtonProps {
  btnLabel?: string;
  isDisabled?: boolean;
  onCancel: () => void;
}

interface FormProps {
  children: ReactNode;
  submitBtnLabel: string;
  additionalFooterInfo?: ReactNode;
  ariaLabel?: string;
  cancelBtnProps?: CancelButtonProps;
  className?: string;
  disabled?: boolean;
  fixedFooter?: boolean;
  isLoading?: boolean;
  ref?: RefFormType;
  onSubmit: () => void;
}

const Form = ({
  children,
  onSubmit,
  submitBtnLabel,
  className,
  isLoading,
  ariaLabel,
  fixedFooter,
  cancelBtnProps,
  additionalFooterInfo,
  ref,
  disabled,
}: FormProps) => {
  const { language } = useLanguage();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      noValidate
      className={className}
      ref={ref}
    >
      {children}

      <footer
        className={`footer ${fixedFooter ? 'fixed-bottom-container' : ''}`}
      >
        {additionalFooterInfo && additionalFooterInfo}
        {cancelBtnProps && (
          <Button
            onClick={cancelBtnProps.onCancel}
            ariaLabel={ariaLabel}
            variant="secondary"
            disabled={cancelBtnProps.isDisabled}
          >
            {cancelBtnProps.btnLabel || language.cancel}
          </Button>
        )}
        <Button
          type="submit"
          showBtnLoader={isLoading}
          ariaLabel={ariaLabel}
          disabled={disabled}
        >
          {submitBtnLabel}
        </Button>
      </footer>
    </form>
  );
};

export default Form;
