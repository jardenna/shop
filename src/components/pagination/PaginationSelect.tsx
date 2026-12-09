import { useLocation } from 'react-router';
import type { SingleValue } from 'react-select';
import { useLanguage } from '../../features/language/useLanguage';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import type { PaginationCount } from '../../hooks/useSearchParamsState';
import type { OptionType } from '../../shared/types';
import Fieldset from '../fieldset/FieldSet';
import Selectbox from '../selectbox/Selectbox';

export interface PaginationSelectProps {
  itemsPerPage: number;
  totalCount: number;
  onSelectCount: (selected: SingleValue<OptionType>) => void;
}

const PaginationSelect = ({
  onSelectCount,
  totalCount,
  itemsPerPage,
}: PaginationSelectProps) => {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const { isLargeTabletSize } = useMediaQuery();
  const paginationCountList: PaginationCount[] = [8, 16, 32];

  const selectPaginationCountOptions: OptionType[] = paginationCountList
    .filter((count) => count <= totalCount)
    .map((count) => ({
      label: String(count),
      value: String(count),
    }));

  return (
    <form className="pagination-select">
      <Fieldset legendText={language.displayOptions}>
        <Selectbox
          selectKey={`perpage-${pathname}`}
          name="productCount"
          options={selectPaginationCountOptions}
          id="productCount"
          onChange={onSelectCount}
          labelText={language.selectNumber}
          inputHasNoLabel
          variant="secondary"
          value={itemsPerPage.toString()}
        />
      </Fieldset>
      {!isLargeTabletSize && <p>{language.productPerPage}</p>}
    </form>
  );
};

export default PaginationSelect;
