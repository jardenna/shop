import type { CartItem } from '../../../app/api/apiTypes/cartApiTypes';
import type { BaseProduct } from '../../../app/api/apiTypes/sharedApiTypes';
import Button from '../../../components/Button';
import Img from '../../../components/Img';
import Panel from '../../../components/panel/Panel';
import { translateKey } from '../../../utils/utils';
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
  heading: string;
  isLoading: boolean;
  isPanelShown: boolean;
  isReplaceLoading: boolean;
  popupData: PopupData | null;
  selectedProduct: BaseProduct;
  onHidePanel: () => void;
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
  onHidePanel,
  isPanelShown,
  heading,
}: FavoritesPanelProps) => {
  const { language, selectedLanguage } = useLanguage();

  const newValue = popupData
    ? translateKey(popupData.incomingValue, language)
    : '';
  const value = popupData
    ? translateKey(popupData.existingValue, language)
    : '';

  const changedValue =
    popupData?.changedAttribute === 'size'
      ? language.sizeLowercase
      : language.colorLowercase;

  const headingChang = `${language.singleProductPanelHeading} ${changedValue}`;

  return (
    <Panel
      isPanelShown={isPanelShown}
      closePanel={onHidePanel}
      portalId="favorites"
      heading={heading}
    >
      <div className="favorites-panel">
        <div className="favorites-info">
          <Img
            src={selectedProduct.image}
            alt=""
            className="favorite-item-img"
          />
          <ProductPrice
            price={selectedProduct.price}
            discount={selectedProduct.discount}
          />
        </div>

        {popupData ? (
          <>
            <h2>{headingChang}</h2>
            <p className="panel-content-info">
              {language.singleProductPanelText}
            </p>
            <div className="panel-action-btns">
              <Button onClick={onReplaceItem} disabled={isReplaceLoading}>
                {language.replace} {changedValue} {value.toLowerCase()}{' '}
                {language.with} {changedValue} {newValue.toLowerCase()}
              </Button>
              <Button variant="secondary" onClick={onKeepExisting}>
                {language.keep} {changedValue} {value.toLowerCase()}
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  onKeepBoth(popupData.cartItem);
                }}
                disabled={isLoading}
              >
                {language.keepBoth} {changedValue}
                {selectedLanguage === 'da' ? 'r' : undefined}
              </Button>
            </div>
          </>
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
    </Panel>
  );
};
export default FavoritesPanel;
