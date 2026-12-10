import type { Size } from '../../../app/api/apiTypes/sharedApiTypes';
import type { BaseProductFormData } from '../../../app/api/apiTypes/shopApiTypes';
import Fieldset from '../../../components/fieldset/FieldSet';
import Form from '../../../components/Form';
import NumberStep from '../../../components/formElements/numberStep/NumberStep';
import ProductOptionGroup from '../../../components/formElements/productOptionGroup/ProductOptionGroup';
import { validateShopProduct } from '../../../formValidation/validateShopProduct';
import { useFormValidation } from '../../../hooks/useFormValidation';
import {
  getColorOptions,
  sortColorsByTranslation,
} from '../../../utils/colorUtils';
import { resolveIconName } from '../../../utils/iconHelperUtils';
import { oneSize } from '../../../utils/sizeUtils';
import { translateKey } from '../../../utils/utils';
import { useLanguage } from '../../language/useLanguage';

export interface InitialShopValues {
  color: string;
  qty: number;
  size: Size | '';
}

interface ProductPurchaseOptionsProps {
  currentProductQuantity: number;
  displaySizeList: Size[];
  isLoading: boolean;
  productData: BaseProductFormData;
  className?: string;
  fixedFooter?: boolean;
  modalId?: string;
  showQuantity?: boolean;
  handleSubmit: (values: InitialShopValues) => void;
}

const ProductPurchaseOptions = ({
  productData,
  displaySizeList,
  currentProductQuantity,
  handleSubmit,
  isLoading,
  showQuantity,
  fixedFooter,
  modalId,
  className = '',
}: ProductPurchaseOptionsProps) => {
  const { language } = useLanguage();

  const { sizes, colors, categoryName } = productData;
  const colorList = getColorOptions({ colors, language });

  const initialState: InitialShopValues = {
    color: colorList[0].value,
    size: sizes.length === 1 ? oneSize : '',
    qty: 1,
  };

  const { onChange, onNumberStepChange, values, onSubmit, errors } =
    useFormValidation({
      initialState,
      callback: submitCart,
      validate: validateShopProduct,
    });

  function submitCart() {
    handleSubmit(values);
  }

  const sortedTranslatedColors = sortColorsByTranslation(colors, language);

  const titleSize =
    values.size === ''
      ? language.selectSize
      : `${language.selectedSize}: ${values.size}`;

  const titleColor =
    values.color === ''
      ? language.selectedColor
      : `${language.selectedColor}: ${translateKey(values.color, language)}`;

  return (
    <Form
      onSubmit={onSubmit}
      submitBtnLabel={language.addToBag}
      isLoading={isLoading}
      fixedFooter={fixedFooter}
      className={className}
    >
      <Fieldset legendText={language.productVariants}>
        <ProductOptionGroup
          initialChecked={values.color}
          type="radio"
          className="color-list"
          required={values.color === ''}
          onChange={onChange}
          options={sortedTranslatedColors}
          name="color"
          variant="large"
          iconSize="5em"
          sizeError={errors.color}

          iconName={resolveIconName(categoryName)}
          groupTitle={{
            title: titleColor,
            id: 'choose-product-color',
            errorText: language[errors.color],
          }}
        />
        <ProductOptionGroup
          type="radio"
          initialChecked={values.size}
          required={values.size === ''}
          disabledList={sizes}
          onChange={onChange}
          options={displaySizeList}
          sizeError={errors.size}
          name="size"
          groupTitle={{
            title: titleSize,
            id: 'choose-product-size',
            errorText: language[errors.size],
          }}
          modalId={modalId}
        />
        {showQuantity && productData.countInStock && (
          <NumberStep
            onChange={onChange}
            onNumberStepChange={onNumberStepChange}
            value={values.qty}
            min={1}
            max={productData.countInStock}
            labelText={language.quantity}
            id="qty"
            name="qty"
            showLabel
            disabled={
              currentProductQuantity + values.qty >= productData.countInStock
            }
          />
        )}
      </Fieldset>
    </Form>
  );
};

export default ProductPurchaseOptions;
