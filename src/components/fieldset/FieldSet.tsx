import type { ReactNode } from 'react';
import './_fieldset.scss';
import Legend from './Legend';

export interface BaseFieldsetProps {
  legendText: string;
  showLegendText?: boolean;
}

interface FieldsetProps extends BaseFieldsetProps {
  children: ReactNode;
  className?: string;
}

const Fieldset = ({
  children,
  legendText,
  showLegendText,
  className = '',
}: FieldsetProps) => (
  <fieldset className={`fieldset ${className}`}>
    <Legend legendText={legendText} showLegendText={showLegendText} />
    {children}
  </fieldset>
);

export default Fieldset;
