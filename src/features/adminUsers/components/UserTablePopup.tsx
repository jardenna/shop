import type { Roles } from '../../../app/api/apiTypes/adminApiTypes';
import type { EditableUserFields } from '../../../app/api/apiTypes/userApiTypes';
import Popup from '../../../components/popup/Popup';
import type { InputChangeHandler, Language } from '../../../shared/types';
import UpdateUserInput from './UpdateUserInput';
import UserRowText from './UserRowText';

type ColumnKey = keyof EditableUserFields;

export interface BaseUserTablePopupProps {
  id: ColumnKey;
  isFormDirty: boolean;
  language: Language;
  onUpdateChange: InputChangeHandler;
  roleValue: Roles;
  submitBtnLabel: string;
  value: string;
  onSave: () => void;
}

interface UserTablePopupProps extends BaseUserTablePopupProps {
  ariaLabel: string;
  isAdmin: boolean;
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
      <Popup
        iconName="pencil"
        className="update-user-popup"
        onOpenPopup={onOpenPopup}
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
      </Popup>
    )}
  </>
);

export default UserTablePopup;
