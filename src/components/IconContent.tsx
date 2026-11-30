import type { BaseIconBtn } from './IconBtn';
import Icon from './icons/Icon';
import VisuallyHidden from './VisuallyHidden';

interface IconContentProps extends BaseIconBtn {
  fill?: string;
}

const IconContent = ({
  iconName,
  ariaLabel,
  size,
  fill,
  className,
  showLabel,
}: IconContentProps) => (
  <>
    <Icon iconName={iconName} size={size} fill={fill} className={className} />
    {showLabel
      ? ariaLabel
      : ariaLabel && <VisuallyHidden>{ariaLabel}</VisuallyHidden>}
  </>
);
export default IconContent;
