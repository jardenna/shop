import type { SizeVariant } from '../../shared/types';
import './_badge.scss';

interface BadgeProps {
  badgeText: string;
  className?: string;
  variant?: SizeVariant;
}

const Badge = ({ badgeText, className = '', variant }: BadgeProps) => (
  <span className={`badge ${variant ?? ''} ${className}`}>
    <span>{badgeText}</span>
  </span>
);

export default Badge;
