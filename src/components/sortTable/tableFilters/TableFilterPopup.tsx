import { useCurrency } from '../../../features/currency/useCurrency';
import { useLanguage } from '../../../features/language/useLanguage';
import type { InputChangeHandler, InputType } from '../../../shared/types';
import { formattedCurrentDate } from '../../../utils/dateUtils';
import Input from '../../formElements/Input';
import RadioButtonList from '../../formElements/radioList/RadioButtonList';
import Icon from '../../icons/Icon';
import Popup from '../../popup/Popup';
import VisuallyHidden from '../../VisuallyHidden';
import {
  getListByName,
  getMinMaxKeys,
  type InitialTableFilters,
  type ListsMap,
} from '../utils/tableFiltersUtils';
import './_table-filters.scss';

export interface BaseTableFilterProps {
  filterType: InputType;
  id: string;
  name: string;
  onFilter: InputChangeHandler;
  value: string;
}

interface TableFilterPopupProps<T> extends BaseTableFilterProps {
  columnKey: Extract<keyof T, string>;
  id: string;
  values: InitialTableFilters<T>;
  className?: string;
}

const TableFilterPopup = <T,>({
  id,
  value,
  onFilter,
  filterType,
  name,
  columnKey,
  values,
  className,
}: TableFilterPopupProps<T>) => {
  const { language } = useLanguage();
  const { currencyText } = useCurrency();
  const { minKey, maxKey } = getMinMaxKeys(columnKey);
  const labelText = `${language.filter} ${language[id]}`;
  const labelTextShort = language[id];
  const inputSuffix = id !== 'countInStock' ? currencyText : language.pcs;

  // Centralized check for active filter state
  const isFilterActive = (() => {
    if (filterType === 'number') {
      return Boolean(values[minKey] || values[maxKey]);
    }

    return Boolean(value);
  })();

  const getPopupContent = () => {
    switch (filterType) {
      case 'text':
      case 'date':
        return (
          <form
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <Input
              type={filterType}
              name={name}
              max={filterType === 'date' ? formattedCurrentDate : undefined}
              id={id}
              value={value}
              onChange={onFilter}
              labelText={labelText}
              autoFocus
              variant="secondary"
            />
          </form>
        );

      case 'number':
        return (
          <form
            className="number-container"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <Input
              variant="secondary"
              id={minKey}
              type="number"
              inputMode="numeric"
              name={minKey}
              labelText={`${labelTextShort} ${language.from}`}
              value={String(values[minKey] ?? '')}
              onChange={onFilter}
              autoFocus
              inputSuffix={inputSuffix}
            />
            <Input
              variant="secondary"
              id={maxKey}
              name={maxKey}
              type="number"
              inputMode="numeric"
              labelText={`${labelTextShort} ${language.to}`}
              value={String(values[maxKey] ?? '')}
              onChange={onFilter}
              inputSuffix={inputSuffix}
            />
          </form>
        );

      case 'radio':
        return (
          <form
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <RadioButtonList
              radioButtonList={getListByName(name as keyof ListsMap)}
              name={name}
              onChange={onFilter}
              value={value}
            />
          </form>
        );

      default:
        return null;
    }
  };

  return (
    <Popup
      placement="bottom-end"
      ariaLabel={language.filter}
      className={className}
      triggerContent={
        <>
          <Icon iconName="filter" />

          {isFilterActive && (
            <>
              <VisuallyHidden>{language.filtersApplied}</VisuallyHidden>
              <span className="dot" aria-hidden />
            </>
          )}
        </>
      }
    >
      {getPopupContent()}
    </Popup>
  );
};

export default TableFilterPopup;
