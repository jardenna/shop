import type { ReactNode } from 'react';
import Fieldset from '../fieldset/Fieldset';

interface FormCardProps {
  children: ReactNode;
  legendText: string;
  hideLegend?: boolean;
}

const FormCard = ({ children, legendText, hideLegend }: FormCardProps) => (
  <div className="card">
    <Fieldset legendText={legendText} showLegendText={!hideLegend}>
      {children}
    </Fieldset>
  </div>
);

export default FormCard;
