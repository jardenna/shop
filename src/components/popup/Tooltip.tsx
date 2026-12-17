import type { IconNameValue } from '../../shared/types';
import Popup from './Popup';

export interface TooltipProps {
  ariaLabel: string;
  tooltipContent: string;
  iconName?: IconNameValue;
  iconSize?: string;
}

const Tooltip = ({
  ariaLabel,
  tooltipContent,
  iconName = 'info',
  iconSize,
}: TooltipProps) => (
  <Popup
    popupType="tooltip"
    ariaLabel={ariaLabel}
    iconName={iconName}
    iconSize={iconSize}
  >
    {tooltipContent}
  </Popup>
);

export default Tooltip;
