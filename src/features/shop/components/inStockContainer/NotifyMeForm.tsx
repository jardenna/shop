import { useId, useState } from 'react';
import type { Size } from '../../../../app/api/apiTypes/sharedApiTypes';
import type { UserResponse } from '../../../../app/api/apiTypes/userApiTypes';
import Button from '../../../../components/Button';
import Footer from '../../../../components/footer/Footer';
import Modal from '../../../../components/Modal/Modal';
import TriggerModalButton from '../../../../components/Modal/TriggerModalButton';
import { useModal } from '../../../../components/Modal/useModal';
import { validateNotefyEmail } from '../../../../formValidation/validateNotityEmail';
import { validateNotityMe } from '../../../../formValidation/validateNotityMe';
import { useFormValidation } from '../../../../hooks/useFormValidation';
import type { BtnVariantValue } from '../../../../shared/types';
import { useLanguage } from '../../../language/useLanguage';
import NotifyMeFormFields from './NotifyMeFormFields';

export interface InitialNotifyValues {
  email: string;
  sizes: Size[];
}

interface NotifyMeFormProps {
  currentUser: UserResponse | null;
  isOutOfStock: boolean;
  options: string[];
  btnVariant?: BtnVariantValue;
}

const NotifyMeForm = ({
  options,
  currentUser,
  isOutOfStock,
  btnVariant = 'ghost',
}: NotifyMeFormProps) => {
  const ariaControlsId = useId();
  const modalId = 'notify';
  const { language } = useLanguage();
  const { closeModal, openModal } = useModal();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const hasMissingSizes = !isOutOfStock && options.length > 0;

  const sizes: Size[] = options.length === 1 ? [options[0] as Size] : [];
  const initialState: InitialNotifyValues = {
    sizes,
    email: currentUser?.email ?? '',
  };

  const { onChange, values, onSubmit, errors, onClearAllValues } =
    useFormValidation<{
      email: string;
      sizes: Size[];
    }>({
      initialState,
      callback: handleNotifyMe,
      validate: hasMissingSizes ? validateNotityMe : validateNotefyEmail,
    });

  function handleOpenModal() {
    setSuccessMessage(null);
    openModal(modalId);
    onClearAllValues();
  }

  function handleNotifyMe() {
    setSuccessMessage(language.notifySuccessMeMessage);
  }

  return (
    <>
      <TriggerModalButton
        ariaControls={ariaControlsId}
        modalId={modalId}
        variant={btnVariant}
        onClick={handleOpenModal}
      >
        {hasMissingSizes
          ? language.currentlyUnavailableSizes
          : language.notifyMe}
      </TriggerModalButton>

      <Modal
        modalId={modalId}
        showCloseBtn
        headerText={
          hasMissingSizes
            ? language.currentlyUnavailableSizes
            : language.temporarilyOutOfStock
        }
        ariaControls={ariaControlsId}
      >
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          {successMessage ? (
            <p>{successMessage}</p>
          ) : (
            <NotifyMeFormFields
              options={options}
              values={values}
              errors={errors}
              onChange={onChange}
              sizesIsRequered={hasMissingSizes}
            />
          )}

          <Footer>
            {successMessage ? (
              <Button onClick={closeModal}>{language.continueShopping}</Button>
            ) : (
              <Button type="submit">{language.notifyMe}</Button>
            )}
          </Footer>
        </form>
      </Modal>
    </>
  );
};

export default NotifyMeForm;
