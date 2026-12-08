import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import { AdminPath } from '../../layout/nav/navConstants';
import { translateKey } from '../../utils/utils';
import CardFooter from './CardFooter';
import CategoryCardRight from './CategoryCardRight';

import CategoryCardLeft from './CategoryCardLeft';

interface CategoryCardProps {
  categoryId: string;
  categoryName: string;
  isAdmin: boolean;
  isDeleteLoading: boolean;
  productsInSubcategory: number;
  scheduledDate: Date | null;
  status: Status;
  subCategoryName: string;
  onDeleteSubCategory: () => void;
}

const CategoryCard = ({
  subCategoryName,
  productsInSubcategory,
  categoryName,
  scheduledDate,
  status,
  categoryId,
  onDeleteSubCategory,
  isDeleteLoading,
  isAdmin,
}: CategoryCardProps) => {
  const { language } = useLanguage();

  return (
    <section className="two-col admin-card-container">
      <CategoryCardLeft
        name={subCategoryName}
        status={status}
        productsInSubcategory={productsInSubcategory}
        scheduledDate={scheduledDate}
      />
      <CategoryCardRight
        mainCategoryTitle={translateKey(categoryName, language)}
        isPublished={status !== 'Published'}
      />
      <CardFooter
        isLoading={isDeleteLoading}
        id={categoryId}
        name={subCategoryName}
        modalHeaderText={language.deleteCategory}
        linkTo={`${AdminPath.AdminSubCategoryUpdate}/${categoryId}`}
        onDelete={onDeleteSubCategory}
        hideDeleteBtn={!isAdmin}
      />
    </section>
  );
};

export default CategoryCard;
