import type { ReactNode } from 'react';
import type { OptionProps } from 'react-select';

type CustomOptionProps<OptionType> = OptionProps<OptionType> & {
  render: (data: OptionType) => ReactNode;
};

const CustomOption = <OptionType,>({
  data,
  innerRef,
  innerProps,
  isFocused,
  isSelected,
  className = '',
  render,
}: CustomOptionProps<OptionType>) => {
  const optionClassName = `select-box-menu-list-item ${className}  ${
    isSelected ? 'selected' : ''
  } ${isFocused ? 'focused' : ''}`;

  return (
    <div className={optionClassName} ref={innerRef} {...innerProps}>
      {render(data)}
    </div>
  );
};

export default CustomOption;
