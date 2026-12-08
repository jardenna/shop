import { ErrorBoundary } from 'react-error-boundary';
import { useNavigate, useParams } from 'react-router';
import CardFooter from '../../components/adminCard/CardFooter';
import ProductCardCenter from '../../components/adminCard/ProductCardCenter';
import ProductCardLeft from '../../components/adminCard/ProductCardLeft';
import ProductCardRight from '../../components/adminCard/ProductCardRight';
import ErrorBoundaryFallback from '../../components/ErrorBoundaryFallback';
import NotFoundError from '../../components/NotFoundError';
import SkeletonThreeCards from '../../components/skeleton/adminViewItemSkeletons/SkeletonThreeCards';
import { useToast } from '../../components/toast/hooks/useToast';
import { useLanguage } from '../../features/language/useLanguage';
import {
  useDeleteProductMutation,
  useGetProductByIdQuery,
  usePublishProductMutation,
} from '../../features/products/productApiSlice';
import { AdminPath } from '../../layout/nav/navConstants';
import { translateKey } from '../../utils/utils';
import AdminPageContainer from '../pageContainer/AdminPageContainer';

const ViewProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();

  const { onAddToast } = useToast();

  // Redux hooks
  const {
    data: product,
    isLoading,
    refetch,
    isError,
    error,
  } = useGetProductByIdQuery(id || '');

  const [deleteProduct, { isLoading: isDeleteLoading }] =
    useDeleteProductMutation();

  const [publishProduct, { isLoading: isPublishLoading }] =
    usePublishProductMutation();

  const handlePublishProduct = async () => {
    const result = await publishProduct(id || '').unwrap();

    if (result.success) {
      onAddToast({
        message: result.message,
      });
    } else {
      onAddToast({
        type: 'error',
        message: language.productNotFound,
      });
    }
  };

  if (isError) {
    return (
      <NotFoundError
        error={error}
        btnLabel="products"
        path={AdminPath.AdminProducts}
      />
    );
  }
  const handleDeleteProduct = async () => {
    const result = await deleteProduct(id || '').unwrap();

    if (result.success) {
      onAddToast({
        message: result.message,
      });

      navigate(AdminPath.AdminProducts);
    } else {
      onAddToast({
        type: 'error',
        message: language.productQuantity,
      });
    }
  };

  const mainCategory = product ? product.categoryName : '';
  const subCategory = product ? product.subCategoryName : '';
  const mainCategoryTitle = `${translateKey(subCategory, language)} / ${translateKey(mainCategory, language)}`;
  return (
    <>
      {isLoading && <SkeletonThreeCards />}
      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={() => refetch}
      >
        {product && (
          <AdminPageContainer
            heading={product.productName}
            linkText={language.createNewProduct}
            linkTo={AdminPath.AdminProductCreate}
          >
            <section className="three-col admin-card-container">
              <ProductCardLeft
                name={product.productName}
                description={product.description}
                images={product.images}
                price={product.price}
                discount={product.discount || 0}
                status={product.productStatus}
                categoryStatus={product.subCategory.categoryStatus}
                onPublishProduct={handlePublishProduct}
                isPublishLoading={isPublishLoading}
              />
              <ProductCardCenter
                scheduledDate={product.scheduledDate || null}
                status={product.productStatus}
                countInStock={product.countInStock}
                brand={product.brand}
                colours={product.colors}
                discount={product.discount || 0}
                material={product.material}
                sizes={product.sizes}
                allowedSizes={product.allowedSizes}
              />
              <ProductCardRight
                linkTo={`${AdminPath.AdminSubCategories}/view/${product.subCategory.id}`}
                mainCategoryTitle={mainCategoryTitle}
                name={product.productName}
                status={product.subCategory.categoryStatus}
                showStatusMessage={
                  product.subCategory.categoryStatus !== 'Published'
                }
              />
              <CardFooter
                isLoading={isDeleteLoading}
                id={product.id}
                name={product.productName}
                modalHeaderText={language.deleteProduct}
                linkTo={`${AdminPath.AdminProductUpdate}/${id}`}
                onDelete={handleDeleteProduct}
              />
            </section>
          </AdminPageContainer>
        )}
      </ErrorBoundary>
    </>
  );
};

export default ViewProductPage;
