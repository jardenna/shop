import { useNavigate, useParams } from 'react-router';
import AdminCardFooter from '../../components/adminCard/AdminCardFooter';
import AdminCardContainer from '../../components/adminCard/adminCardHeader/adminCardContainer/AdminCardContainer';
import CategoryCardLeft from '../../components/adminCard/CategoryCardLeft';
import CategoryCardRight from '../../components/adminCard/CategoryCardRight';
import NotFoundError from '../../components/NotFoundError';
import SkeletonTwoCards from '../../components/skeleton/adminViewItemSkeletons/SkeletonTwoCards';
import { useToast } from '../../components/toast/hooks/useToast';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { useLanguage } from '../../features/language/useLanguage';
import {
  useDeleteSubCategoryMutation,
  useGetSubCategoryByIdQuery,
  usePublishSubCategoryMutation,
} from '../../features/subCategories/subCategoryApiSlice';
import { AdminPath } from '../../layout/nav/navConstants';

const ViewSubCategoryPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isAdmin } = useAuth();
  const { onAddToast } = useToast();

  // Redux hooks
  const {
    data: category,
    isLoading,
    refetch,
    isError,
    error,
  } = useGetSubCategoryByIdQuery(id || '', {
    refetchOnMountOrArgChange: true,
  });

  const [deleteSubCategory, { isLoading: isDeleteLoading }] =
    useDeleteSubCategoryMutation();

  const [publishSubCategory, { isLoading: isPublishLoading }] =
    usePublishSubCategoryMutation();

  const handlePublishCategory = async () => {
    const result = await publishSubCategory(id || '').unwrap();

    if (result.success) {
      onAddToast({
        message: result.message,
      });
    } else {
      onAddToast({
        type: 'error',
        message: language.categoryNotFound,
      });
    }
  };

  const handleDeleteSubCategory = async () => {
    const result = await deleteSubCategory(id || '').unwrap();

    if (result.success) {
      navigate(AdminPath.AdminSubCategories);
      onAddToast({
        message: result.message,
      });
    } else {
      onAddToast({
        type: 'error',
        message: result.message,
      });
    }
  };

  const subCategoryName = category ? language[category.translationKey] : '';

  if (isError) {
    return (
      <NotFoundError
        error={error}
        btnLabel="subCategories"
        path={AdminPath.AdminSubCategories}
      />
    );
  }

  return (
    <>
      {isLoading && <SkeletonTwoCards />}
      {category && (
        <AdminCardContainer
          onReset={() => refetch}
          heading={`${language.category} ${subCategoryName || category.subCategoryName}`}
          linkText={language.createNewCategory}
          linkTo={AdminPath.AdminSubCategoryCreate}
          variant="medium"
          colCount="two"
        >
          <CategoryCardLeft
            name={subCategoryName}
            status={category.categoryStatus}
            productsInSubcategory={category.productCount}
            scheduledDate={category.scheduledDate || null}
          />
          <CategoryCardRight
            showPublishBtn={category.categoryStatus !== 'Published'}
            onPublishCategory={handlePublishCategory}
            isPublishLoading={isPublishLoading}
            categoryName={category.mainCategory.categoryName}
            language={language}
          />
          <AdminCardFooter
            isLoading={isDeleteLoading}
            id={category.id}
            name={subCategoryName}
            modalHeaderText={language.deleteCategory}
            linkTo={`${AdminPath.AdminSubCategoryUpdate}/${category.id}`}
            onDelete={handleDeleteSubCategory}
            hideDeleteBtn={!isAdmin}
            deleteBtnDisabled={category.productCount > 0}
          />
        </AdminCardContainer>
      )}
    </>
  );
};

export default ViewSubCategoryPage;
