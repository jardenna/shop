import type { Roles } from '../../../app/api/apiTypes/adminApiTypes';
import PopupNew from '../../../components/popup/PopupNew';
import type { ColumnKey } from '../../../pages/users/UserPage';
import type { InputChangeHandler, Language } from '../../../shared/types';
import UpdateUserInput from './UpdateUserInput';
import UserRowText from './UserRowText';

export interface BaseUserTablePopupProps {
  id: ColumnKey;
  isFormDirty: boolean;
  language: Language;
  roleValue: Roles;
  submitBtnLabel: string;
  value: string;
  onSave: () => void;
}

interface UserTablePopupProps extends BaseUserTablePopupProps {
  ariaLabel: string;
  isAdmin: boolean;
  onUpdateChange: InputChangeHandler;
  text: string;
  onOpenPopup: () => void;
}

const UserTablePopup = ({
  onOpenPopup,
  id,
  onSave,
  onUpdateChange,
  language,
  value,
  ariaLabel,
  isFormDirty,
  roleValue,
  submitBtnLabel,
  isAdmin,
  text,
}: UserTablePopupProps) => (
  <>
    <UserRowText text={text} language={language} />
    {!isAdmin && (
      <PopupNew
        iconName="pencil"
        className="update-user-popup"
        onOpenPopup={onOpenPopup}
        triggerBtnVariant="ghost"
        ariaLabel={ariaLabel}
      >
        {({ close }) => (
          <UpdateUserInput
            submitBtnLabel={submitBtnLabel}
            labelText={id}
            language={language}
            onSave={() => {
              onSave();
              close();
            }}
            onCancel={close}
            onUpdateChange={onUpdateChange}
            id={id}
            value={value}
            roleValue={roleValue}
            isFormDirty={isFormDirty}
          />
        )}
      </PopupNew>
    )}
  </>
);

export default UserTablePopup;
