import type { ReactNode } from 'react';
import Fieldset from '../fieldset/FieldSet';
import Card from './Card';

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
  <Card>
    {cardInfo && cardInfo}
    <Fieldset legendText={legendText} showLegendText={!hideLegend}>
      {children}
    </Fieldset>
  </Card>
);

export default FormCard;
