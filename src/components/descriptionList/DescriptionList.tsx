import type { ReactNode } from 'react';
import { useLanguage } from '../../features/language/useLanguage';
import Tooltip, { type TooltipProps } from '../popup/Tooltip';
import './_description-list.scss';

export interface DescriptionListItem {
  id: string;
  label: string;
  value: ReactNode;
  tooltip?: TooltipProps;
}

interface DescriptionListProps {
  list: DescriptionListItem[];
}

const DescriptionList = ({ list }: DescriptionListProps) => {
  const { language } = useLanguage();

  return (
    <dl className="description-list">
      {list.map(({ id, label, value, tooltip }) => (
        <div key={id} className="description-list-container">
          <dt className="description-label">
            {label}
            {tooltip && (
              <Tooltip
                ariaLabel={language.viewInfo}
                tooltipContent={tooltip.tooltipContent}
                iconSize="1.3em"
              />
            )}
          </dt>
          <dd className="description-info">{value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default DescriptionList;
