import type { ReactNode } from 'react';

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

const CardContent = ({ children, className = '' }: CardContentProps) => (
  <article className={`admin-card ${className}`}>
    <span className="card-top-line" aria-hidden={true} />
    <div className="admin-card-content">{children}</div>
  </article>
);

export default CardContent;
