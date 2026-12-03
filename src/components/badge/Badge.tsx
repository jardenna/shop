import type { SizeVariant } from '../../shared/types';
import './_badge.scss';

interface BadgeProps {
  badgeText: string;
  size?: SizeVariant;
  variant?: string;
}

const Badge = ({ badgeText, variant = '', size }: BadgeProps) => (
  <span className={`badge ${size ?? ''} ${variant}`}>
    <span>{badgeText}</span>
  </span>
);

export default Badge;
