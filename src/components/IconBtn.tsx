import type {
  AriaHasPopup,
  BtnType,
  BtnVariantValue,
  IconNameValue,
} from '../shared/types';
import Button from './Button';
import IconContent from './IconContent';

export interface BaseIconBtn {
  iconName: IconNameValue;
  ariaLabel?: string;
  className?: string;
  showLabel?: boolean;
  size?: string;
}

interface IconBtnProps extends BaseIconBtn {
  ariaControls?: string;
  ariaExpanded?: boolean;
  ariaHasPopup?: AriaHasPopup;
  btnType?: BtnType;
  disabled?: boolean;
  isLoading?: boolean;
  variant?: BtnVariantValue;
  onClick?: () => void;
}

const IconBtn = ({
  ariaLabel,
  iconName,
  onClick,
  className = '',
  ariaExpanded,
  ariaHasPopup,
  btnType,
  variant = 'ghost',
  size,
  disabled,
  isLoading,
  showLabel,
  ariaControls,
}: IconBtnProps) => (
  <Button
    variant={variant}
    onClick={onClick}
    className={`${className} btn-icon`}
    ariaExpanded={ariaExpanded}
    type={btnType}
    disabled={disabled}
    showBtnLoader={isLoading}
    ariaHasPopup={ariaHasPopup}
    ariaControls={ariaControls}
  >
    <IconContent
      iconName={iconName}
      ariaLabel={ariaLabel}
      showLabel={showLabel}
      size={size}
    />
  </Button>
);

export default IconBtn;
