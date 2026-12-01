import VisuallyHidden from '../VisuallyHidden';
import type { BaseFieldsetProps } from './Fieldset';

const Legend = ({ legendText, showLegendText }: BaseFieldsetProps) =>
  !showLegendText ? (
    <VisuallyHidden as="legend">{legendText}</VisuallyHidden>
  ) : (
    <legend className="legend-text">{legendText}</legend>
  );

export default Legend;
