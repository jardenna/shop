import type { SubCategoryNames } from '../../../app/api/apiTypes/sharedApiTypes';
import { useLanguage } from '../../../features/language/useLanguage';
import type {
  ControlInputType,
  IconNameValue,
  InputChangeHandler,
  OptionGroupHeading,
} from '../../../shared/types';
import SizeGuideModal from '../../sizeGuide/SizeGuideModal';
import InputInfo from '../InputInfo';
import ProductOptionGroupTitle from './ProductOptionGroupTitle';
import ProductOptionList from './ProductOptionList';

export interface BaseProductOptionProps {
  name: string;
  onChange: InputChangeHandler;
  type: ControlInputType;
  autoFocus?: boolean;
  iconClassName?: string;
  iconName?: IconNameValue;
  iconSize?: string;
}

interface ProductOptionGroupProps extends BaseProductOptionProps {
  groupTitle: OptionGroupHeading;
  options: string[];
  className?: string;
  disabledList?: string[];
  initialChecked?: string;
  inputInfo?: string;
  required?: boolean;
  sizeError?: string;
  subCategoryName?: SubCategoryNames;
  values?: string[];
}

const ProductOptionGroup = ({
  name,
  options,
  groupTitle,
  required,
  inputInfo,
  values = [],
  initialChecked,
  disabledList,
  onChange,
  iconName,
  className = 'size-list',
  autoFocus,
  iconSize,
  subCategoryName,
  type,
  sizeError,
  iconClassName,
}: ProductOptionGroupProps) => {
  const { language } = useLanguage();
  const checked = (label: string) =>
    type === 'checkbox' ? values.includes(label) : initialChecked === label;

  return (
    <div
      role="group"
      aria-labelledby="choose-product-sizes"
      aria-describedby={sizeError ? 'choose-product-sizes-error' : undefined}
    >
      <ProductOptionGroupTitle groupTitle={groupTitle} required={required} />
      <ProductOptionList
        disabledList={disabledList}
        checked={checked}
        type={type}
        name={name}
        onChange={onChange}
        options={options}
        iconClassName={iconClassName}
        autoFocus={autoFocus}
        className={className}
        iconSize={iconSize}
        iconName={iconName}
      />
      {inputInfo && <InputInfo inputInfo={inputInfo} />}
      {subCategoryName === 'Clothing' && <SizeGuideModal language={language} />}
      {subCategoryName === 'Shoes' && (
        <SizeGuideModal language={language} modalType="shoe-size-guide" />
      )}
    </div>
  );
};

export default ProductOptionGroup;
