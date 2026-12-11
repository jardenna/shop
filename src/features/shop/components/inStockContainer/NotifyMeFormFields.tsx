import type { Size } from '../../../../app/api/apiTypes/sharedApiTypes';
import Fieldset from '../../../../components/fieldset/FieldSet';
import Input from '../../../../components/formElements/Input';
import ProductOptionGroup from '../../../../components/formElements/productOptionGroup/ProductOptionGroup';
import type { InputChangeHandler } from '../../../../shared/types';
import { useLanguage } from '../../../language/useLanguage';

interface NotifyMeFormFieldsProps {
  errors: Record<string, string>;
  onChange: InputChangeHandler;
  options: string[];
  values: { email: string; sizes: Size[] };
  sizesIsRequered?: boolean;
}

const NotifyMeFormFields = ({
  options,
  values,
  errors,
  onChange,
  sizesIsRequered,
}: NotifyMeFormFieldsProps) => {
  const { language } = useLanguage();

  return (
    <>
      {sizesIsRequered ? (
        <Fieldset legendText={language.sizes}>
          <p>
            {language.missingYourSize}? {language.notifyMeMessage}.
          </p>
          <ProductOptionGroup
            options={options}
            type="checkbox"
            autoFocus
            name="sizes"
            onChange={onChange}
            values={values.sizes}
            required
            sizeError={errors.sizes}
            groupTitle={{
              title: language.sizes,
              id: 'missing-sizes',
              errorText: language[errors.sizes],
            }}
          />
        </Fieldset>
      ) : (
        <p>{language.temporarilyOutOfStockText}.</p>
      )}
      <Fieldset legendText={language.email}>
        <Input
          name="email"
          id="email"
          value={values.email}
          labelText={language.email}
          onChange={onChange}
          required
          type="email"
          autoFocus={!sizesIsRequered}
          errorText={language[errors.email]}
          inputMode="email"
        />
      </Fieldset>
    </>
  );
};

export default NotifyMeFormFields;
