import type { ReactNode } from 'react';
import './_card.scss';

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card = ({ children, className = '' }: CardProps) => (
  <section className={`card ${className}`}>{children}</section>
);

export default Card;
