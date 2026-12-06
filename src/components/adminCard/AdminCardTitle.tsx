import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import Chip from '../chips/Chip';

interface AdminCardTitleProps {
  title: string;
  showStatusMessage?: boolean;
  status?: Status;
}

const AdminCardTitle = ({
  status,
  title,
  showStatusMessage,
}: AdminCardTitleProps) => {
  const { language } = useLanguage();

  return showStatusMessage && status ? (
    <div className="admin-card-title">
      <Chip
        chipText={`${title} (${language[status.toLowerCase()]})`}
        variant="warning"
      />
    </div>
  ) : (
    <p className="admin-card-title">{title}</p>
  );
};

export default AdminCardTitle;
