import type { ReactNode } from 'react';
import Tooltip from '../popup/Tooltip';
import './_description-list.scss';

interface DescriptionListProps {
  children: ReactNode;
  label: string;
}

const DescriptionList = ({ children, label }: DescriptionListProps) => (
  <dl className="description-list">
    <div className="description-list-container">
      <dt className="description-label">
        {label}
        <Tooltip
          ariaLabel="ariaLabel"
          tooltipContent="tooltip"
          iconSize="1.3em"
        />
      </dt>
      <dd className="description-info">{children}</dd>
    </div>
  </dl>
);

export default DescriptionList;
