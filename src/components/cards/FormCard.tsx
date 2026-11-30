import type { ReactNode } from 'react';
import FieldSet from '../fieldset/FieldSet';

interface FormCardProps {
  children: ReactNode;
  legendText: string;
  hideLegend?: boolean;
}

const FormCard = ({ children, legendText, hideLegend }: FormCardProps) => (
  <div className="card">
    <FieldSet legendText={legendText} showLegendText={!hideLegend}>
      {children}
    </FieldSet>
  </div>
);

export default FormCard;
