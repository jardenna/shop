import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import { translateKey } from '../../utils/utils';
import Badge from '../badge/Badge';
import DateDisplay from '../datePicker/DateDisplay';
import Popup from '../popup/Popup';

interface AdminBadgeProps {
  scheduledDate: Date | null;
  status: Status;
}

const AdminBadge = ({ scheduledDate, status }: AdminBadgeProps) => {
  const { language } = useLanguage();

  return (
    <div>
      <div className="admin-badge-container">
        <Badge
          badgeText={translateKey(status, language)}
          className={status.toLowerCase()}
        />
        {scheduledDate && (
          <Popup iconName="calendar" ariaLabel={language.viewScheduledDate}>
            <DateDisplay date={scheduledDate} hour="2-digit" minute="2-digit" />
          </Popup>
        )}
      </div>
    </div>
  );
};

export default AdminBadge;
