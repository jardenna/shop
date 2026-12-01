import type { ReactNode } from 'react';
import './_fieldset.scss';
import Legend from './Legend';

export interface BaseFieldsetProps {
  legendText: string;
  showLegendText?: boolean;
}

interface FieldSetProps extends BaseFieldsetProps {
  children: ReactNode;
  className?: string;
}

const FieldSet = ({
  children,
  legendText,
  showLegendText,
  className = '',
}: FieldSetProps) => (
  <fieldset className={`fieldset ${className}`}>
    <Legend legendText={legendText} showLegendText={showLegendText} />
    {children}
  </fieldset>
);

export default FieldSet;
