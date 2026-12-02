import type { IconNameValue } from '../../shared/types';
import Popup from './Popup';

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
  <Popup popupType="tooltip" ariaLabel={ariaLabel} iconName={iconName}>
    {tooltipContent}
  </Popup>
);

export default Tooltip;
