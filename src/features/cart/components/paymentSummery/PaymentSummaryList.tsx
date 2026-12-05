import type {
  Discount,
  Summary,
} from '../../../../app/api/apiTypes/sharedApiTypes';
import type { Language } from '../../../../shared/types';
import { createSummaryItemList } from '../../../utils/createSummaryItemListUtils';
import PaymentSummaryItem from './PaymentSummaryItem';
import './_payment-summary.scss';

interface PaymentSummaryListProps {
  language: Language;
  promoDiscount: Discount;
  summary: Summary;
  cancelled?: boolean;
}

const PaymentSummaryList = ({
  summary,
  language,
  promoDiscount,
  cancelled,
}: PaymentSummaryListProps) => {
  const summaryItemList = createSummaryItemList({
    summary,
    discount: promoDiscount,
    language,
    cancelled,
  });

  return (
    <div className="payment-summary-list">
      {summaryItemList.map(
        ({ label, price, className, isDiscount, cancelled }) => (
          <PaymentSummaryItem
            key={label}
            className={className}
            isDiscount={isDiscount}
            label={label}
            price={price}
            cancelled={cancelled}
            language={language}
          />
        ),
      )}
    </div>
  );
};

export default PaymentSummaryList;
