import type { CartItem } from '../../../app/api/apiTypes/cartApiTypes';
import type { BaseProduct } from '../../../app/api/apiTypes/sharedApiTypes';
import Img from '../../../components/Img';
import { useLanguage } from '../../language/useLanguage';
import ProductPrice from '../../shop/components/productPrice/ProductPrice';
import ProductPurchaseForm, {
  type InitialShopValues,
} from '../../shop/components/ProductPurchaseForm';
import type { PopupData } from '../../shop/components/singleProduct/SingleProductPanel';
import './_favorites-panel.scss';

interface FavoritesPanelProps {
  isLoading: boolean;
  selectedProduct: BaseProduct;
  onSubmitCard: (values: InitialShopValues) => void;
}

interface FavoritesPanelProps {
  isLoading: boolean;
  isReplaceLoading: boolean;
  popupData: PopupData | null;
  selectedProduct: BaseProduct;
  onKeepBoth: (cartItem: CartItem) => void;
  onKeepExisting: () => void;
  onReplaceItem: () => void;
  onSubmitCard: (values: InitialShopValues) => void;
}

const FavoritesPanel = ({
  isLoading,
  isReplaceLoading,
  selectedProduct,
  popupData,
  onSubmitCard,
  onReplaceItem,
  onKeepBoth,
  onKeepExisting,
}: FavoritesPanelProps) => {
  const { language } = useLanguage();

  return (
    <div className="favorites-panel">
      <div className="favorites-info">
        <Img src={selectedProduct.image} alt="" className="favorite-item-img" />
        <ProductPrice
          price={selectedProduct.price}
          discount={selectedProduct.discount}
        />
      </div>

      {popupData ? (
        <div className="favorites-variant-conflict">
          <p>{language.existingProductInCart}</p>

          <p>{popupData.existingValue}</p>

          <p>
            {language.selectedProduct}: {popupData.incomingValue}
          </p>

          <button
            type="button"
            onClick={onReplaceItem}
            disabled={isReplaceLoading}
          >
            {language.replace}
          </button>

          <button type="button" onClick={onKeepExisting}>
            {language.keepExisting}
          </button>

          <button
            type="button"
            onClick={() => {
              onKeepBoth(popupData.cartItem);
            }}
            disabled={isLoading}
          >
            {language.keepBoth}
          </button>
        </div>
      ) : (
        <ProductPurchaseForm
          className="favorites-form"
          displaySizeList={selectedProduct.sizes}
          isLoading={isLoading}
          key={selectedProduct.id}
          onSubmitCard={onSubmitCard}
          productData={selectedProduct}
          currentProductQuantity={0}
        />
      )}
    </div>
  );
};
export default FavoritesPanel;
