import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import Chip from '../chips/Chip';

interface AdminCardTitleProps {
  title: string;
  chipText?: string;
  showStatusMessage?: boolean;
  status?: Status;
}

const AdminCardTitle = ({
  status,
  chipText,
  title,
  showStatusMessage,
}: AdminCardTitleProps) =>
  showStatusMessage && status ? (
    <div className="admin-card-title">
      <Chip chipText={chipText ?? ''} variant="warning" />
    </div>
  ) : (
    <p className="admin-card-title">{title}</p>
  );

export default AdminCardTitle;
