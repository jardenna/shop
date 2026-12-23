import Icon from '../../../../components/icons/Icon';
import type { IconNameValue } from '../../../../shared/types';
import { minInStock } from '../../../../utils/utils';
import { useLanguage } from '../../../language/useLanguage';

interface InStockProps {
  stock: number;
  minStock?: number;
}

interface StockStatusProps {
  icon: IconNameValue;
  message: string;
  isLowStock?: boolean;
}

const InStock = ({ stock, minStock = minInStock }: InStockProps) => {
  const { language } = useLanguage();

  const getStockStatus = ({ stock }: InStockProps): StockStatusProps => {
    if (stock === 0) {
      return {
        icon: 'outOfStock',
        message: language.outOfStock,
        isLowStock: true,
      };
    }

    if (stock <= minStock) {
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

  const status = getStockStatus({ stock });

  return (
    <div className={`in-stock ${status.isLowStock ? 'danger' : ''}`}>
      <Icon iconName={status.icon} /> {status.message}
    </div>
  );
};

export default InStock;
