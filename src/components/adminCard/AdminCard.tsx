import type { ReactNode } from 'react';

interface AdminCardProps {
  children: ReactNode;
  className?: string;
}

const AdminCard = ({ children, className = '' }: AdminCardProps) => (
  <article className={`admin-card ${className}`}>
    <span className="card-top-line" aria-hidden={true} />
    <div className="admin-card-content">{children}</div>
  </article>
);

export default AdminCard;
