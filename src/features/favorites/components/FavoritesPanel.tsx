import type { BaseProduct } from '../../../app/api/apiTypes/sharedApiTypes';
import Img from '../../../components/Img';
import ProductPrice from '../../shop/components/productPrice/ProductPrice';
import ProductPurchaseForm, {
  type InitialShopValues,
} from '../../shop/components/ProductPurchaseForm';
import './_favorites-panel.scss';

interface FavoritesPanelProps {
  isLoading: boolean;
  selectedProduct: BaseProduct;
  onSubmitCard: (values: InitialShopValues) => void;
}

const FavoritesPanel = ({
  isLoading,
  selectedProduct,
  onSubmitCard,
}: FavoritesPanelProps) => (
  <div className="favorites-panel">
    <div className="favorites-info">
      <Img src={selectedProduct.image} alt="" className="favorite-item-img" />
      <ProductPrice
        price={selectedProduct.price}
        discount={selectedProduct.discount}
      />
    </div>

    <ProductPurchaseForm
      className="favorites-form"
      displaySizeList={selectedProduct.sizes}
      isLoading={isLoading}
      key={selectedProduct.id}
      onSubmitCard={onSubmitCard}
      productData={selectedProduct}
      currentProductQuantity={0}
    />
  </div>
);

export default FavoritesPanel;
