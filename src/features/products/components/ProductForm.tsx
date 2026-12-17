import { ErrorBoundary } from 'react-error-boundary';
import { useLocation, useNavigate } from 'react-router';
import type { Product } from '../../../app/api/apiTypes/adminProductApiTypes';
import type { Size } from '../../../app/api/apiTypes/sharedApiTypes';
import type { SubCategoriesWithParent } from '../../../app/api/apiTypes/subCategoryApiTypes';
import { useAppDispatch } from '../../../app/hooks';
import CardInfo from '../../../components/cards/CardInfo';
import FormCard from '../../../components/cards/FormCard';
import Chip from '../../../components/chips/Chip';
import createStatusOption from '../../../components/createStatusOption';
import { useDatePicker } from '../../../components/datePicker/useDatePicker';
import ErrorBoundaryFallback from '../../../components/ErrorBoundaryFallback';
import Form from '../../../components/Form';
import Input from '../../../components/formElements/Input';
import ProductOptionGroup from '../../../components/formElements/productOptionGroup/ProductOptionGroup';
import Textarea from '../../../components/formElements/Textarea';
import ToggleSwitch from '../../../components/formElements/toggleSwitch/ToggleSwitch';
import ColorOptions from '../../../components/selectbox/components/ColorOptions';
import Selectbox from '../../../components/selectbox/Selectbox';
import StatusInputs from '../../../components/StatusInputs';
import { useToast } from '../../../components/toast/hooks/useToast';
import { validateProduct } from '../../../formValidation/validateProduct';
import { useFormValidation } from '../../../hooks/useFormValidation';
import {
  localStorageKeys,
  useLocalStorage,
} from '../../../hooks/useLocalStorage';
import { AdminPath } from '../../../layout/nav/navConstants';
import variables from '../../../scss/variables.module.scss';
import type { StatusOptionsProps } from '../../../shared/types';
import { getColorOptions } from '../../../utils/colorUtils';
import { findAvailableSizes } from '../../../utils/sizeUtils';
import { maxDiscount, maxFiles, minDiscount } from '../../../utils/utils';
import { useCurrency } from '../../currency/useCurrency';
import { handleImageUpload } from '../../imageUploads/handleImageUpload';
import { useLanguage } from '../../language/useLanguage';
import ProductPrice from '../../shop/components/productPrice/ProductPrice';
import { useUploadImageMutation } from '../../uploadImageApiSlice';
import { useUploadImages } from '../hooks/useUploadImages';
import {
  useCreateProductMutation,
  useUpdateProductMutation,
} from '../productApiSlice';
import ImageUpload from './imageUpload/ImageUpload';
import './productForm.styles.scss';

interface ProductFormProps {
  allowedSizes: Size[];
  id: string | null;
  images: string[];
  parentCategories: SubCategoriesWithParent[];
  selectedProduct: Product | null;
  refetch: () => void;
}

const ProductForm = ({
  parentCategories,
  selectedProduct,
  images,
  id,
  allowedSizes,
  refetch,
}: ProductFormProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { language } = useLanguage();
  const { currencyText } = useCurrency();
  const { onAddToast } = useToast();
  const dispatch = useAppDispatch();

  const returnTo = location.state?.returnTo ?? AdminPath.AdminProducts;

  const selectedTime = selectedProduct?.scheduledDate;
  const uploadedImg = selectedProduct?.images || [];
  const sortedColorList = getColorOptions({
    language,
    borderColor: variables.colorIconBorder,
  });

  // Hooks
  const {
    onTimeChange,
    onDaySelect,
    selectedDate,
    timeValue,
    isChanged,
    onPresetSelect,
  } = useDatePicker({ initialTime: selectedTime });

  const { activeImages, isImageTouched, onToggleDisableImage, disabledImages } =
    useUploadImages({
      uploadedImg,
    });

  // Options
  const parentCategoryOptions: StatusOptionsProps[] = parentCategories.map(
    ({ parentCategoryName, categoryId, categoryStatus, translationKey }) =>
      createStatusOption({
        name: parentCategoryName,
        value: categoryId,
        status: categoryStatus,
        translationKey,
        language,
      }),
  );

  const initialState = {
    subCategory: selectedProduct?.subCategory.id ?? '',
    brand: selectedProduct?.brand ?? '',
    colors: selectedProduct?.colors ?? [],
    quantity: selectedProduct?.quantity ?? 0,
    description: selectedProduct?.description ?? '',
    images: selectedProduct?.images ?? [],
    material: selectedProduct?.material ?? '',
    price: selectedProduct?.price ?? 0,
    discount: selectedProduct?.discount ?? 0,
    productName: selectedProduct?.productName ?? '',
    productStatus: selectedProduct?.productStatus ?? 'Inactive',
    sizes: selectedProduct?.sizes ?? [],
  };

  const {
    values,
    onSelectChange,
    errors,
    onSubmit,
    onChange,
    onChangeTextArea,
    onFileChange,
    removePreviewImage,
    previewData,
    filesData,
    onBlur,
    isFormDirty,
  } = useFormValidation({
    initialState,
    validate: validateProduct,
    callback: handleSubmitProduct,
  });

  const [showPrice, setShowPrice] = useLocalStorage(
    localStorageKeys.showPrice,
    false,
  );

  // Helper functions
  const handleShowPrice = () => {
    setShowPrice(!showPrice);
  };

  const handleGoback = () => {
    navigate(-1);
  };

  const availableSizes = findAvailableSizes({
    parentCategories,
    selectedSubCategoryId: values.subCategory,
    allowedSizes,
  });

  // Redux hooks
  const [uploadImages] = useUploadImageMutation();

  const [createProduct, { isLoading: isCreateLoading }] =
    useCreateProductMutation();

  const [updateProduct, { isLoading }] = useUpdateProductMutation();

  // Submit handler
  async function handleSubmitProduct() {
    const hasValidImage =
      values.images.length > 0 || previewData.some(({ reason }) => !reason);

    if (!hasValidImage) {
      onAddToast({
        type: 'error',
        message: language.imageRequired,
      });

      return;
    }

    const mergedImages = await handleImageUpload({
      id,
      activeImages,
      filesData,
      uploadImages,
      dispatch,
    });

    const productData = {
      ...values,
      images: mergedImages,
      sizes: values.sizes.filter((size) => availableSizes.includes(size)),
      scheduledDate: selectedDate,
    };

    const result = await (
      id
        ? updateProduct({ id, product: productData })
        : createProduct(productData)
    ).unwrap();

    if (!result.success) {
      return;
    }

    onAddToast({
      message: result.message,
    });

    navigate(returnTo, { replace: true });
  }

  const isSubmitActive =
    previewData.length > 0 || isFormDirty || isImageTouched || isChanged;

  const totalImages = previewData.length + images.length;

  return (
    <ErrorBoundary
      FallbackComponent={ErrorBoundaryFallback}
      onReset={() => {
        refetch();
      }}
    >
      <Form
        onSubmit={onSubmit}
        disabled={!!id && !isSubmitActive}
        isLoading={isLoading || isCreateLoading}
        submitBtnLabel={id ? language.save : language.create}
        cancelBtnProps={{
          onCancel: handleGoback,
        }}
      >
        <section className="product-form-container">
          <article className="product-form-left-column">
            <FormCard legendText={language.productCategory} hideLegend>
              <Selectbox
                errorText={language[errors.subCategory]}
                name="subCategory"
                labelText={language.category}
                options={parentCategoryOptions}
                value={values.subCategory}
                onChange={onSelectChange}
                id="subCategory"
                isSearchable
                required
              />
            </FormCard>
            <FormCard
              cardInfo={
                <CardInfo>
                  <span>
                    {totalImages} / {maxFiles}
                  </span>
                  {language.imagesAdded}
                </CardInfo>
              }
              legendText={`${language.productImages} (${language.maximum} ${maxFiles})`}
            >
              <ImageUpload
                images={images}
                totalImages={totalImages}
                onChange={onFileChange}
                previewData={previewData}
                removePreviewImage={removePreviewImage}
                onToggleImage={(id) => {
                  onToggleDisableImage(id);
                }}
                disabledImages={disabledImages}
                required
              />
            </FormCard>
            <FormCard legendText={language.basicInformation}>
              <Input
                value={values.productName}
                id="productName"
                name="productName"
                errorText={language[errors.productName]}
                labelText={language.productName}
                onChange={onChange}
                required
              />
              <Textarea
                value={values.description}
                errorText={language[errors.description]}
                name="description"
                id="description"
                labelText={language.description}
                onChange={onChangeTextArea}
                required
              />
              <div className="product-form-2-columns">
                <Input
                  value={values.brand}
                  id="brand"
                  name="brand"
                  errorText={language[errors.brand]}
                  labelText={language.brand}
                  onChange={onChange}
                  required
                />
                <Input
                  value={values.material}
                  id="material"
                  name="material"
                  errorText={language[errors.material]}
                  labelText={language.material}
                  onChange={onChange}
                  required
                />
              </div>
            </FormCard>
          </article>

          <article className="product-form-right-column">
            <FormCard legendText={language.productVariants}>
              <Selectbox
                id="colors"
                name="colors"
                errorText={language[errors.colors]}
                closeMenuOnSelect={false}
                labelText={language.colours}
                options={sortedColorList}
                components={{ Option: ColorOptions }}
                isSearchable
                value={values.colors}
                isMulti
                onChange={onSelectChange}
                required
              />
              <ProductOptionGroup
                options={availableSizes}
                name="sizes"
                type="checkbox"
                onChange={onChange}
                values={values.sizes}
                required
                inputInfo={
                  availableSizes.length === 0
                    ? language.sizeInfoText
                    : undefined
                }
                sizeError={errors.sizes}
                groupTitle={{
                  title: language.sizes,
                  id: 'choose-product-sizes',
                  errorText: language[errors.sizes],
                }}
              />
            </FormCard>
            <FormCard legendText={language.pricing}>
              <div className="product-form-2-columns">
                <Input
                  type="number"
                  value={values.price || ''}
                  id="price"
                  name="price"
                  errorText={language[errors.price]}
                  labelText={language.price}
                  onChange={onChange}
                  required
                  min={5}
                  inputSuffix={currencyText}
                  inputMode="numeric"
                />
                <Input
                  type="number"
                  value={values.discount || ''}
                  id="discount"
                  name="discount"
                  labelText={language.discount}
                  onChange={onChange}
                  inputSuffix="%"
                  max={maxDiscount}
                  min={minDiscount}
                  inputMode="numeric"
                  errorText={language[errors.discount]}
                  onBlur={onBlur}
                />
              </div>
              <div className="product-form-2-columns">
                <ToggleSwitch
                  id="show-price"
                  name="show-price"
                  checked={showPrice}
                  onChange={handleShowPrice}
                  labelText={language.showPrice}
                />
                {showPrice && (
                  <ProductPrice
                    price={values.price}
                    discount={values.discount}
                    hasError={errors.discount}
                  />
                )}
              </div>
            </FormCard>
            <FormCard
              legendText={language.status}
              cardInfo={
                <CardInfo>
                  <Chip
                    chipText={`${language[values.productStatus.toLowerCase()]} ${values.productStatus === 'Scheduled' ? language.release : ''}`}
                    variant="info"
                  />
                </CardInfo>
              }
            >
              <StatusInputs
                labelText={language.productStatus}
                onSelectDate={onDaySelect}
                selectedDate={selectedDate}
                timeValue={timeValue}
                onTimeChange={onTimeChange}
                onSelectStatus={onSelectChange}
                value={values.productStatus}
                name="productStatus"
                id="productStatus"
                onPresetSelect={onPresetSelect}
              />
            </FormCard>
            <FormCard
              legendText={language.inventoryManagement}
              cardInfo={
                <CardInfo>
                  <span>{language.productsInStock}:</span>
                  <strong>
                    {selectedProduct?.countInStock ?? 0} {language.pcs}
                  </strong>
                </CardInfo>
              }
            >
              <Input
                value={values.quantity || ''}
                type="number"
                id="quantity"
                name="quantity"
                labelText={language.addToStock}
                onChange={onChange}
                inputMode="numeric"
              />
            </FormCard>
          </article>
        </section>
      </Form>
    </ErrorBoundary>
  );
};

export default ProductForm;
