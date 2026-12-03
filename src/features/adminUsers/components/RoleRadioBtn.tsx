import type { Roles } from '../../../app/api/apiTypes/adminApiTypes';
import RadioTileList from '../../../components/formElements/radioTileList/RadioTileList';
import { roleList } from '../../../shared/productListConstants';
import type { InputChangeHandler } from '../../../shared/types';

interface RoleRadioBtnProps {
  onChange: InputChangeHandler;
  roleValue: Roles;
}

const RoleRadioBtn = ({ roleValue, onChange }: RoleRadioBtnProps) => (
  <RadioTileList
    radioButtonList={roleList}
    name="role"
    checked={roleValue}
    onChange={onChange}
  />
);

export default RoleRadioBtn;
