import './_chip.scss';
import type { StatusVariant } from './chipsUtils';

interface ChipProps {
  chipText: string | number;
  variant: StatusVariant;
}

const Chip = ({ chipText, variant }: ChipProps) => (
  <span className={`chip  ${variant}`}>
    <span>{chipText}</span>
  </span>
);

export default Chip;
