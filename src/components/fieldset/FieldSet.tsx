import type { ReactNode } from 'react';
import VisuallyHidden from '../VisuallyHidden';
import './_fieldset.scss';

interface FieldSetProps {
  children: ReactNode;
  legendText: string;
  className?: string;
  legendClassName?: string;
  showLegendText?: boolean;
}

const FieldSet = ({
  children,
  legendText,
  showLegendText,
  className = '',
  legendClassName,
}: FieldSetProps) => (
  <fieldset className={`fieldset ${className}`}>
    {!showLegendText ? (
      <VisuallyHidden as="legend">{legendText}</VisuallyHidden>
    ) : (
      <legend className={legendClassName}>{legendText}</legend>
    )}
    {children}
  </fieldset>
);

export default FieldSet;
