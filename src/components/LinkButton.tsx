import { Link, type LinkProps } from 'react-router';
import type {
  AriaCurrentType,
  BtnVariantValue,
  IconNameValue,
} from '../shared/types';
import IconContent from './IconContent';

interface LinkButtonProps {
  linkText: string;
  linkTo: string;
  ariaCurrent?: AriaCurrentType;
  className?: string;
  iconName?: IconNameValue;
  iconSize?: string;
  state?: LinkProps['state'];
  variant?: BtnVariantValue;
}

const LinkButton = ({
  variant = 'ghost',
  linkTo,
  linkText,
  state,
  ariaCurrent,
  className = '',
  iconSize,
  iconName,
}: LinkButtonProps) => (
  <Link
    className={`btn btn-${variant} ${className}`}
    to={linkTo}
    state={state}
    aria-current={ariaCurrent}
  >
    {iconName ? (
      <IconContent
        iconName={iconName}
        ariaLabel={linkText}
        showLabel
        size={iconSize}
      />
    ) : (
      <span className="btn-text">{linkText}</span>
    )}
  </Link>
);

export default LinkButton;
