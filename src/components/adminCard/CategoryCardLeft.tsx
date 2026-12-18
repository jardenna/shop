import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import AdminCard from './AdminCard';
import AdminCardHeader from './adminCardHeader/AdminCardHeader';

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
      <AdminCardHeader
        scheduledDate={scheduledDate}
        name={name}
        status={status}
      />
      <span className="text-pretty">
        {language.productsInSubcategory}: {productsInSubcategory} {language.pcs}
      </span>
    </AdminCard>
  );
};

export default CategoryCardLeft;
