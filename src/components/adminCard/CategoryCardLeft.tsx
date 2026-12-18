import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import AdminBadge from './AdminBadge';
import AdminCard from './AdminCard';

interface CategoryCardLeftProps {
  name: string;
  productsInSubcategory: number;
  scheduledDate: Date | null;
  status: Status;
}

const CategoryCardLeft = ({
  status,
  scheduledDate,
  productsInSubcategory,
  name,
}: CategoryCardLeftProps) => {
  const { language } = useLanguage();

  return (
    <AdminCard>
      <header className="admin-card-heading">
        <h2>{name}</h2>
        <AdminBadge status={status} scheduledDate={scheduledDate || null} />
      </header>
      <span className="text-pretty">
        {language.productsInSubcategory}: {productsInSubcategory} {language.pcs}
      </span>
    </AdminCard>
  );
};

export default CategoryCardLeft;
