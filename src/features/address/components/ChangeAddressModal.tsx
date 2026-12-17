import { useId } from 'react';
import type { StandardAddress } from '../../../app/api/apiTypes/addressApiTypes';
import Fieldset from '../../../components/fieldset/FieldSet';
import RadioButtonList from '../../../components/formElements/radioList/RadioButtonList';
import IconContent from '../../../components/IconContent';
import FormModal from '../../../components/Modal/FormModal';
import TriggerModalButton from '../../../components/Modal/TriggerModalButton';
import { useModal } from '../../../components/Modal/useModal';
import { useFormValidation } from '../../../hooks/useFormValidation';
import type { OptionWithId } from '../../../shared/types';
import type { BaseAddressListProps } from '../../../utils/addressUtils';

interface ChangeAddressModalProps extends BaseAddressListProps {
  text?: string;
}

const ChangeAddressModal = ({
  addresses,
  shippingAddressId,
  billingAddressId,
  language,
  onChangeAddress,
  text,
}: ChangeAddressModalProps) => {
  const ariaControlsId = useId();
  const modalId = 'changeAddress';
  const { closeModal } = useModal();

  const initialState = {
    billingAddressId,
    shippingAddressId,
  };

  const { onChange, values, onSubmit } = useFormValidation({
    initialState,
    callback: handleSubmit,
  });

  const getAddressOptions = (addressType: StandardAddress): OptionWithId[] =>
    addresses.map((address) => ({
      id: `${address.id}-${addressType}`,
      label: `${address.name}, ${address.street}, ${address.zipCode} ${address.city}`,
      value: address.id,
    }));

  function handleSubmit() {
    onChangeAddress(values);
    closeModal();
  }

  return (
    <>
      <TriggerModalButton
        ariaControls={ariaControlsId}
        modalId={modalId}
        variant="ghost"
      >
        <IconContent
          iconName="refresh"
          size="1rem"
          ariaLabel={text ?? language.changeStandardAddress}
          showLabel
        />
      </TriggerModalButton>

      <FormModal
        modalId={modalId}
        ariaControls={ariaControlsId}
        headerText={text ?? language.changeStandardAddress}
        isLoading={false}
        onSubmit={onSubmit}
        disabled={false}
        submitLabel={language.save}
      >
        <Fieldset
          legendText={text ?? language.changeStandardAddress}
          className="change-address-modal"
        >
          <div>
            <h3 className="change-address-title">
              {language.changeBillingAddress}
            </h3>
            <RadioButtonList
              radioButtonList={getAddressOptions('addressBilling')}
              value={values.billingAddressId}
              name="billingAddressId"
              onChange={onChange}
            />
          </div>

          <div>
            <h3 className="change-address-title">
              {language.changeDeliveryAddress}
            </h3>
            <RadioButtonList
              radioButtonList={getAddressOptions('addressDelivery')}
              value={values.shippingAddressId}
              name="shippingAddressId"
              onChange={onChange}
            />
          </div>
        </Fieldset>
      </FormModal>
    </>
  );
};

export default ChangeAddressModal;
