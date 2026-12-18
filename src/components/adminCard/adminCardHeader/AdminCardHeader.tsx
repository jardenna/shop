import type { ReactNode } from 'react';
import type { Status } from '../../../app/api/apiTypes/adminApiTypes';
import AdminBadge from '../AdminBadge';
import './_admin-cart-header.scss';

interface AdminCardHeaderProps {
  name: string;
  scheduledDate: Date | null;
  status: Status;
  children?: ReactNode;
}

const AdminCardHeader = ({
  name,
  children,
  status,
  scheduledDate,
}: AdminCardHeaderProps) => (
  <header className="admin-card-header">
    <h2>{name}</h2>
    <AdminBadge status={status} scheduledDate={scheduledDate} />
    {children}
  </header>
);

export default AdminCardHeader;
