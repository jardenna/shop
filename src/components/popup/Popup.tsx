import type { Placement } from '@popperjs/core';
import { type ReactNode, useId } from 'react';
import { createPortal } from 'react-dom';
import { useInitialFocus } from '../../hooks/useInitialFocus';
import { usePopup } from '../../hooks/usePopup';
import type {
  AriaHasPopup,
  BtnVariantValue,
  IconNameValue,
} from '../../shared/types';
import Button from '../Button';
import Icon from '../icons/Icon';
import './_popup.scss';

interface PopupProps {
  children: ReactNode | ((params: { close: () => void }) => ReactNode);
  ariaHasPopup?: AriaHasPopup;
  ariaLabel?: string;
  className?: string;
  iconName?: IconNameValue;
  iconSize?: string;
  placement?: Placement;
  popupType?: 'tooltip' | 'popover';
  triggerBtnClassName?: string;
  triggerBtnVariant?: BtnVariantValue;
  triggerContent?: ReactNode;
  onOpenPopup?: () => void;
}

const Popup = ({
  children,
  iconName,
  ariaHasPopup,
  ariaLabel,
  triggerBtnVariant = 'ghost',
  triggerBtnClassName,
  className = '',
  placement,
  onOpenPopup,
  triggerContent,
  iconSize,
  popupType = 'popover',
}: PopupProps) => {
  const popupId = useId();

  const { popupRef, buttonRef, popupIsOpen, togglePopupList, arrowRef } =
    usePopup({ placement });

  useInitialFocus({
    popupRef,
    enabled: popupIsOpen,
  });

  const buttonAriaProps =
    popupType === 'tooltip'
      ? {
          ariaDescribedBy: popupId,
        }
      : {
          ariaExpanded: popupIsOpen,
          ariaControls: popupId,
          ariaHasPopup,
        };

  const handleOpenPopup = () => {
    onOpenPopup?.();
    togglePopupList();
  };

  return (
    <div className="popup">
      <Button
        variant={triggerBtnVariant}
        onClick={handleOpenPopup}
        ariaLabel={ariaLabel}
        className={triggerBtnClassName}
        ref={buttonRef}
        {...buttonAriaProps}
      >
        {triggerContent ??
          (iconName && <Icon iconName={iconName} size={iconSize} />)}
      </Button>

      {popupIsOpen &&
        createPortal(
          <div
            ref={popupRef}
            className={`popup popup-container  ${className}`}
            id={popupId}
            role={popupType === 'tooltip' ? 'tooltip' : undefined}
          >
            {typeof children === 'function'
              ? children({ close: togglePopupList })
              : children}

            <span
              ref={arrowRef}
              className="popup-arrow"
              data-popper-arrow
              aria-hidden
            />
          </div>,
          document.body,
        )}
    </div>
  );
};

export default Popup;
