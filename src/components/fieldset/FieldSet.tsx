import type { ReactNode } from 'react';
import VisuallyHidden from '../VisuallyHidden';
import './_fieldset.scss';

interface FieldSetProps {
  children: ReactNode;
  legendText: string;
  className?: string;
  showLegendText?: boolean;
}

const FieldSet = ({
  children,
  legendText,
  showLegendText,
  className = '',
}: FieldSetProps) => (
  <fieldset className={`fieldset ${className}`}>
    {!showLegendText ? (
      <VisuallyHidden as="legend">{legendText}</VisuallyHidden>
    ) : (
      <legend className="legend-text">{legendText}</legend>
    )}
    {children}
  </fieldset>
);

export default FieldSet;
