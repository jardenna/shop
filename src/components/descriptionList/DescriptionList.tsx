import type { ReactNode } from 'react';
import Tooltip, { type TooltipProps } from '../popup/Tooltip';
import './_description-list.scss';

interface DescriptionListProps {
  children: ReactNode;
  label: string;
  tooltip?: TooltipProps;
}

const DescriptionList = ({
  children,
  label,
  tooltip,
}: DescriptionListProps) => (
  <dl className="description-list">
    <div className="description-list-container">
      <dt className="description-label">
        {label}
        {tooltip && (
          <Tooltip
            ariaLabel={tooltip.ariaLabel}
            tooltipContent={tooltip.tooltipContent}
            iconSize="1.3em"
          />
        )}
      </dt>
      <dd className="description-info">{children}</dd>
    </div>
  </dl>
);

export default DescriptionList;
