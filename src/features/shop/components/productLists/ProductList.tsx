import type { ReactNode } from 'react';
import type { ProductListVariant } from '../../../../shared/types';
import './_product-list.scss';

interface ProductListProps {
  children: ReactNode;
  title: string;
  variant: ProductListVariant;
  className?: string;
}

const ProductList = ({
  children,
  title,
  variant,
  className = '',
}: ProductListProps) => (
  <div className={`product-list-container ${className}`}>
    <span id={variant} className="product-list-title">
      {title}
    </span>
    <ul className={`product-list ${variant}-list`} aria-labelledby={variant}>
      {children}
    </ul>
  </div>
);

export default ProductList;
