import Icon from '../../../../components/icons/Icon';
import type { IconNameValue } from '../../../../shared/types';
import { isLowInStock, isOutOfStock } from '../../../../utils/utils';
import { useLanguage } from '../../../language/useLanguage';

interface InStockProps {
  stock: number;
}

interface StockStatusProps {
  icon: IconNameValue;
  message: string;
  isLowStock?: boolean;
}

const InStock = ({ stock }: InStockProps) => {
  const { language } = useLanguage();

  const getStockStatus = (): StockStatusProps => {
    if (isOutOfStock(stock)) {
      return {
        icon: 'outOfStock',
        message: language.outOfStock,
        isLowStock: true,
      };
    }

    if (isLowInStock(stock)) {
      return {
        icon: 'warning',
        message: `${language.lowStock}: ${stock} ${language.left}`,
        isLowStock: true,
      };
    }

    return {
      icon: 'success',
      message: `${language.inStock}: ${stock}`,
    };
  };

  const status = getStockStatus();

  return (
    <div className={`in-stock ${status.isLowStock ? 'danger' : ''}`}>
      <Icon iconName={status.icon} /> {status.message}
    </div>
  );
};

export default InStock;
