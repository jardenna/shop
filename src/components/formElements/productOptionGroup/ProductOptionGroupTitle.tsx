import type { OptionGroupHeading } from '../../../shared/types';
import RequiredIcon from '../../RequiredIcon';
import FormError from '../FormError';

interface ProductOptionGroupTitleProps {
  groupTitle: OptionGroupHeading;
  required?: boolean;
}

const ProductOptionGroupTitle = ({
  groupTitle,
  required,
}: ProductOptionGroupTitleProps) => (
  <div className="form-label-container">
    <span className="title" id={groupTitle.id}>
      {groupTitle.title}
      {required && <RequiredIcon />}
    </span>

    {groupTitle.errorText && (
      <FormError
        errorText={groupTitle.errorText}
        ariaErrorId={`${groupTitle.id}-error`}
      />
    )}
  </div>
);

export default ProductOptionGroupTitle;
