import type { ReactNode } from 'react';
import FieldSet from '../fieldset/Fieldset';

interface FormCardProps {
  children: ReactNode;
  legendText: string;
}

const FormCard = ({ children, legendText }: FormCardProps) => (
  <div className="card">
    <FieldSet legendText={legendText} showLegendText>
      {children}
    </FieldSet>
  </div>
);

export default FormCard;
