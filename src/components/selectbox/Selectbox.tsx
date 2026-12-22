import type {
  ActionMeta,
  GroupBase,
  MultiValue,
  OptionsOrGroups,
  Props,
  SingleValue,
} from 'react-select';
import Select from 'react-select';
import variables from '../../scss/variables.module.scss';
import type { RefElementType } from '../../shared/types';
import FormLabel from '../formElements/FormLabel';
import './_select-box.scss';

export type SelectChangeHandler<
  Option extends { value: string },
  IsMulti extends boolean = false,
  IsClearable extends boolean = false,
> = (
  selected: IsMulti extends true
    ? MultiValue<Option>
    : IsClearable extends true
      ? SingleValue<Option>
      : Option,
  actionMeta: ActionMeta<Option>,
) => void;

interface SelectboxProps<
  Option extends { value: string },
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
> extends Omit<Props<Option, IsMulti, Group>, 'value' | 'onChange'> {
  id: string;
  labelText: string;
  onChange: SelectChangeHandler<Option, IsMulti>;
  options: OptionsOrGroups<Option, Group>;
  value: IsMulti extends true ? string[] : string;
  errorText?: string;
  inputHasNoLabel?: boolean;
  isFixed?: boolean;
  placeHolder?: string;
  ref?: RefElementType;
  required?: boolean;
  selectKey?: string;
  variant?: 'secondary';
}

const Selectbox = <
  Option extends { value: string },
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
>({
  isFixed = true,
  id,
  variant,
  selectKey,
  errorText,
  inputHasNoLabel,
  required,
  labelText,
  ref,
  options,
  value,
  isMulti,
  placeHolder = '',
  ...props
}: SelectboxProps<Option, IsMulti, Group>) => {
  const ariaErrorId = `${id}-error`;

  const flatOptions = options.flatMap((option) =>
    'options' in option ? option.options : [option],
  );

  const selectedValue = isMulti
    ? flatOptions.filter((option) => (value as string[]).includes(option.value))
    : (flatOptions.find((option) => option.value === value) ?? null);

  const closeMenuOnScroll = () => Boolean(ref);

  return (
    <div className={`input-container select-box-container ${variant ?? ''}`}>
      <FormLabel
        errorText={errorText}
        required={required}
        labelText={labelText}
        ariaErrorId={ariaErrorId}
        id={id}
        inputHasNoLabel={inputHasNoLabel}
      />

      <div className="select-box">
        <Select<Option, IsMulti, Group>
          key={selectKey}
          {...props}
          onChange={(selected, actionMeta) => {
            props.onChange(
              selected as Parameters<SelectChangeHandler<Option, IsMulti>>[0],
              actionMeta,
            );
          }}
          styles={{
            menuPortal: (base) => ({ ...base, zIndex: 9999 }),
            option: (provided, state) => ({
              ...provided,
              ':active': {
                backgroundColor: state.isSelected
                  ? variables.colorSelectActiveSelected
                  : variables.colorSelectActive,
              },
            }),
          }}
          isMulti={isMulti}
          options={options}
          value={selectedValue}
          menuPortalTarget={document.body}
          classNamePrefix="select-box"
          menuPosition={isFixed ? 'fixed' : 'absolute'}
          menuPlacement="auto"
          inputId={id}
          aria-errormessage={errorText ? ariaErrorId : undefined}
          aria-invalid={errorText ? true : undefined}
          closeMenuOnScroll={closeMenuOnScroll}
          placeholder={placeHolder}
        />
      </div>
    </div>
  );
};

export default Selectbox;
