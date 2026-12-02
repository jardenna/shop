import type { IconNameValue } from '../../shared/types';
import PopupNew from './PopupNew';

interface TooltipProps {
  ariaLabel: string;
  tooltipContent: string;
  iconName?: IconNameValue;
}

const Tooltip = ({
  ariaLabel,
  tooltipContent,
  iconName = 'info',
}: TooltipProps) => (
  <PopupNew popupType="tooltip" ariaLabel={ariaLabel} iconName={iconName}>
    {tooltipContent}
  </PopupNew>
);

export default Tooltip;
