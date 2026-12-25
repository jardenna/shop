import type { PaymentMethods } from '../../../../app/api/apiTypes/paymentApiTypes';
import RadioButtonList from '../../../../components/formElements/radioList/RadioButtonList';
import type { InputChangeHandler } from '../../../../shared/types';
import PaymentMethodsList from '../../../cart/components/PaymentMethodsList';
import './_payment-method-form.scss';

interface PaymentMethodList {
  id: PaymentMethods;
  label: string;
  value: PaymentMethods;
}

interface PaymentMethodFormProps {
  onChange: InputChangeHandler;
  paymentMethodList: PaymentMethodList[];
  paymentMethods: PaymentMethods[];
  value: PaymentMethods;
}

const PaymentMethodForm = ({
  value,
  onChange,
  paymentMethodList,
  paymentMethods,
}: PaymentMethodFormProps) => (
  <form className="select-payment-method" noValidate>
    <RadioButtonList
      onChange={onChange}
      value={value}
      radioButtonList={paymentMethodList}
      name="paymentMethod"
    />
    <PaymentMethodsList paymentMethods={paymentMethods} />
  </form>
);
export default PaymentMethodForm;
