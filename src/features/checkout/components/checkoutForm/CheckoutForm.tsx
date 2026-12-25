import type { ReactNode } from 'react';
import type {
  PaymentFormValues,
  PaymentMethods,
} from '../../../../app/api/apiTypes/paymentApiTypes';
import Fieldset from '../../../../components/fieldset/FieldSet';
import Form from '../../../../components/Form';
import Input from '../../../../components/formElements/Input';
import { paymentMethodsList } from '../../../../config/paymentConfig';
import { validatePayment } from '../../../../formValidation/validatePayment';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import type {
  ChangeInputType,
  InputType,
  Language,
} from '../../../../shared/types';
import { formatExpiryDate } from '../formatExpiryDateUtil';
import './_checkout-form.scss';

interface CheckoutFormProps {
  additionalFooterInfo: ReactNode;
  fixedFooter: boolean;
  language: Language;
  paymentMethod: PaymentMethods[];
  value: PaymentMethods;
  isLoading?: boolean;
  onSubmit: (values: PaymentFormValues) => void;
}

const CheckoutForm = ({
  value,
  fixedFooter,
  paymentMethod,
  language,
  additionalFooterInfo,
  onSubmit,
  isLoading,
}: CheckoutFormProps) => {
  const availablePaymentMethods = paymentMethodsList.filter((method) =>
    paymentMethod.includes(method.id),
  );

  const methodToShow = availablePaymentMethods.find(
    (method) => method.id === value,
  );

  const initialValues: PaymentFormValues = {
    paymentMethod: value,
    cardNumber: '',
    expiryDate: '',
    cvvCode: '',
    cardholderName: '',
    paypalEmail: '',
    paypalPassword: '',
    mobilePhoneNumber: '',
  };

  const {
    values,
    onChange,
    onSubmit: handleSubmit,
    errors,
  } = useFormValidation({
    initialState: initialValues,
    callback: onSubmit,
    validate: validatePayment,
    isLoading,
  });

  const handleChange = (event: ChangeInputType) => {
    const currentTarget = event.currentTarget;

    if (currentTarget.name === 'expiryDate') {
      currentTarget.value = formatExpiryDate(currentTarget.value);
    }

    onChange(event);
  };

  if (!methodToShow) {
    return null;
  }

  return (
    <Form
      className="checkout-form"
      onSubmit={handleSubmit}
      submitBtnLabel={language.placeOrder}
      isLoading={isLoading}
      additionalFooterInfo={additionalFooterInfo}
      fixedFooter={fixedFooter}
    >
      <Fieldset legendText={language.payment} showLegendText>
        <div className="checkout-inputs">
          {methodToShow.fields.map((field) => (
            <Input
              key={field.name}
              labelText={language[field.label]}
              name={field.name}
              id={field.name}
              onChange={handleChange}
              value={values[field.name]}
              type={field.type as InputType}
              inputMode={field.inputMode}
              className={field.name}
              required
              errorText={
                errors[field.name] ? language[errors[field.name]] : undefined
              }
            />
          ))}
        </div>
      </Fieldset>
    </Form>
  );
};

export default CheckoutForm;
