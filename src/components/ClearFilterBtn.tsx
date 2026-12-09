import type { ReactElement } from 'react';
import { useLanguage } from '../features/language/useLanguage';
import type { BtnVariantValue } from '../shared/types';
import Button from './Button';
import Icon from './icons/Icon';

interface ClearFilterBtnProps {
  disabled: boolean;
  children?: ReactElement;
  variant?: BtnVariantValue;
  onClick: () => void;
}

const ClearFilterBtn = ({
  onClick,
  disabled,
  children,
  variant = 'ghost',
}: ClearFilterBtnProps) => {
  const { language } = useLanguage();

  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      variant={variant}
      className="clear-filter-btn"
    >
      <Icon iconName="clearFilter" />
      {language.clearFilters}
      {children && children}
    </Button>
  );
};

export default ClearFilterBtn;
