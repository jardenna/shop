import { useId } from 'react';
import type {
  BaseProfile,
  MyAccountResponse,
  PreferredFashion,
} from '../../../app/api/apiTypes/shopApiTypes';
import Fieldset from '../../../components/fieldset/FieldSet';
import Input from '../../../components/formElements/Input';
import RadioTileList from '../../../components/formElements/radioTileList/RadioTileList';
import FormModal from '../../../components/Modal/FormModal';
import TriggerModalButton from '../../../components/Modal/TriggerModalButton';
import { useModal } from '../../../components/Modal/useModal';
import { useToast } from '../../../components/toast/hooks/useToast';
import { validateAccount } from '../../../formValidation/validateAccount';
import { useFormValidation } from '../../../hooks/useFormValidation';
import type { OptionWithId } from '../../../shared/types';
import { useLanguage } from '../../language/useLanguage';
import { useUpdateMyAccountMutation } from '../accountApiSlice';
import type { ProfileFieldListProps } from '../../../pages/MyAccountPage';

interface AccountFormModalProps {
  profile: MyAccountResponse;
  profileFieldList: ProfileFieldListProps[];
}

const preferredFashion: PreferredFashion[] = [
  'mensFashion',
  'womensFashion',
  'kidsFashion',
  'noPreference',
];

export interface AccountFormValues extends BaseProfile {
  dateOfBirth: string;
  phoneNo: string;
}

const AccountFormModal = ({
  profile,
  profileFieldList,
}: AccountFormModalProps) => {
  const ariaControlsId = useId();
  const modalId = 'account-form';
  const { language } = useLanguage();
  const { onAddToast } = useToast();
  const { closeModal } = useModal();

  const preferredFashionList: OptionWithId[] = preferredFashion.map(
    (fashion) => ({
      value: fashion,
      label: fashion,
      id: fashion,
    }),
  );

  const initialState: AccountFormValues = {
    username: profile.username,
    email: profile.email,
    phoneNo: profile.phoneNo ?? '',
    dateOfBirth: profile.dateOfBirth?.split('T')[0] ?? '',
    preferredFashion: profile.preferredFashion,
  };

  const { values, onChange, onSubmit, errors, isFormDirty, onClearAllValues } =
    useFormValidation({
      initialState,
      callback: handleSubmit,
      validate: validateAccount,
    });

  const [updateProfile, { isLoading, reset }] = useUpdateMyAccountMutation();

  async function handleSubmit() {
    await updateProfile(values).unwrap();

    onAddToast({
      message: language.yourDetailsUpdated,
    });

    reset();
    closeModal();
  }

  return (
    <>
      <TriggerModalButton
        modalId={modalId}
        ariaControls={ariaControlsId}
        className="account-trigger-modal"
      >
        {language.update}
      </TriggerModalButton>
      <FormModal
        isLoading={isLoading}
        onSubmit={onSubmit}
        modalId={modalId}
        ariaControls={ariaControlsId}
        headerText={language.updateYourInfo}
        disabled={!isFormDirty}
        onClearAllValues={onClearAllValues}
      >
        <Fieldset legendText={language.userInfo}>
          {profileFieldList.map(
            ({ name, label, type, required, inputMode }) => (
              <Input
                key={name}
                value={values[name]}
                name={name}
                id={name}
                labelText={language[label]}
                onChange={onChange}
                type={type}
                required={required}
                errorText={language[errors[name]]}
                inputMode={inputMode}
              />
            ),
          )}
        </Fieldset>
        <Fieldset legendText={language.fashionPreference}>
          <RadioTileList
            radioButtonList={preferredFashionList}
            name="preferredFashion"
            checked={values.preferredFashion}
            onChange={onChange}
          />
        </Fieldset>
      </FormModal>
    </>
  );
};

export default AccountFormModal;
