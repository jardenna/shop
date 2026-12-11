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
  missingSizes,
  currentUser,
}: InStockContainerProps) => (
  <div className="in-stock-container">
    <InStock stock={countInStock} />
    {missingSizes && (
      <NotifyMeForm
        options={missingSizes}
        isOutOfStock={countInStock === 0}
        currentUser={currentUser ?? null}
      />
    )}
  </div>
);

export default InStockContainer;
