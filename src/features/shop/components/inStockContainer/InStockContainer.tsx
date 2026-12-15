import type { Size } from '../../../../app/api/apiTypes/sharedApiTypes';
import type { UserResponse } from '../../../../app/api/apiTypes/userApiTypes';
import InStock from './InStock';
import NotifyMeForm from './NotifyMeForm';
import './_instock-container.scss';

interface InStockContainerProps {
  countInStock: number;
  currentUser?: UserResponse | null;
  missingSizes?: Size[];
}

const InStockContainer = ({
  countInStock,
  missingSizes = [],
  currentUser,
}: InStockContainerProps) => {
  const shouldShowNotifyForm = missingSizes.length > 0 || countInStock === 0;

  return (
    <div className="in-stock-container">
      <InStock stock={countInStock} />

      {shouldShowNotifyForm && (
        <NotifyMeForm
          options={missingSizes}
          isOutOfStock={countInStock === 0}
          currentUser={currentUser ?? null}
        />
      )}
    </div>
  );
};

export default InStockContainer;
