import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { useLanguage } from '../features/language/useLanguage';
import type {
  AriaCurrentType,
  AriaHasPopup,
  BtnVariantValue,
  RefBtnType,
} from '../shared/types';
import Loader from './loader/Loader';
import VisuallyHidden from './VisuallyHidden';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  ariaControls?: string;
  ariaCurrent?: AriaCurrentType;
  ariaDescribedBy?: string;
  ariaExpanded?: boolean;
  ariaHasPopup?: AriaHasPopup;
  ariaLabel?: string;
  ariaPressed?: boolean;
  ariaSelected?: boolean;
  ref?: RefBtnType;
  showBtnLoader?: boolean;
  variant?: BtnVariantValue;
  refCallback?: (element: HTMLButtonElement | null) => void;
}

const Button = ({
  children,
  type,
  id,
  tabIndex,
  variant = 'primary',
  onClick,
  onKeyDown,
  refCallback,
  ariaPressed,
  ariaDescribedBy,
  ariaExpanded,
  ariaControls,
  ariaCurrent,
  ariaLabel,
  ariaHasPopup,
  role,
  className = '',
  ariaSelected,
  autoFocus,
  disabled,
  name,
  showBtnLoader,
  ref,
}: ButtonProps) => {
  const { language } = useLanguage();
  return (
    <button
      id={id}
      tabIndex={tabIndex}
      role={role}
      type={type ?? 'button'}
      ref={refCallback || ref}
      onClick={onClick}
      onKeyDown={onKeyDown}
      aria-pressed={ariaPressed || undefined}
      aria-describedby={ariaDescribedBy}
      aria-expanded={ariaExpanded}
      aria-current={ariaCurrent || undefined}
      aria-controls={ariaControls}
      aria-selected={ariaSelected}
      aria-haspopup={ariaHasPopup}
      aria-busy={showBtnLoader || undefined}
      autoFocus={autoFocus}
      disabled={disabled || showBtnLoader}
      className={`btn btn-${variant} ${className}`}
      name={name}
    >
      {ariaLabel && <VisuallyHidden>{ariaLabel}</VisuallyHidden>}
      {!showBtnLoader ? (
        children
      ) : (
        <>
          <VisuallyHidden>{language.loading}</VisuallyHidden>
          <span aria-hidden="true">
            <Loader />
          </span>
        </>
      )}
    </button>
  );
};

export default Button;
