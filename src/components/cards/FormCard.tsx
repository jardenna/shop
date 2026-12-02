import type { ReactNode } from 'react';
import Fieldset from '../fieldset/FieldSetNew';

interface FormCardProps {
  children: ReactNode;
  legendText: string;
  cardInfo?: ReactNode;
  hideLegend?: boolean;
}

const FormCard = ({
  children,
  legendText,
  hideLegend,
  cardInfo,
}: FormCardProps) => (
  <div className="card">
    {cardInfo && cardInfo}
    <Fieldset legendText={legendText} showLegendText={!hideLegend}>
      {children}
    </Fieldset>
  </div>
);

export default FormCard;
