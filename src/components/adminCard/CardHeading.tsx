import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import AdminBadge from './AdminBadge';

interface CardHeadingProps {
  name: string;
  scheduledDate: Date | null;
  status: Status;
}

const CardHeading = ({ scheduledDate, name, status }: CardHeadingProps) => (
  <header className="admin-card-heading">
    <h2 className="admin-card-left-title">{name}</h2>
    <AdminBadge status={status} scheduledDate={scheduledDate || null} />
  </header>
);

export default CardHeading;
