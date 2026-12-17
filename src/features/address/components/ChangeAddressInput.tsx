import RadioButtonList from '../../../components/formElements/radioList/RadioButtonList';
import type { InputChangeHandler, OptionWithId } from '../../../shared/types';

interface ChangeAddressInputProps {
  name: string;
  onChange: InputChangeHandler;
  radioButtonList: OptionWithId[];
  title: string;
  value: string;
}

const ChangeAddressInput = ({
  title,
  radioButtonList,
  onChange,
  value,
  name,
}: ChangeAddressInputProps) => (
  <div>
    <h3 className="change-address-title">{title}</h3>
    <RadioButtonList
      radioButtonList={radioButtonList}
      value={value}
      name={name}
      onChange={onChange}
    />
  </div>
);

export default ChangeAddressInput;
