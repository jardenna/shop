import type { SizeVariant } from '../../shared/types';
import './_badge.scss';

interface BadgeProps {
  badgeText: string;
  className?: string;
  size?: SizeVariant;
}

const Badge = ({ badgeText, className = '', size }: BadgeProps) => (
  <span className={`badge ${size ?? ''} ${className}`}>
    <span>{badgeText}</span>
  </span>
);

export default Badge;
