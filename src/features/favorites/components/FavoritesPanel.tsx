import type { CartItem } from '../../../app/api/apiTypes/cartApiTypes';
import type { BaseProduct } from '../../../app/api/apiTypes/ProductApiTypes';
import ShowSizeGuide from '../../../components/formElements/productOptionGroup/ShowSizeGuide';
import Img from '../../../components/Img';
import Panel from '../../../components/panel/Panel';
import PanelActionBtns from '../../../components/panelActionBtns/PanelActionBtns';
import { getChangedAttributeLabel } from '../../../utils/utils';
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
  currentProductQuantity: number;
  heading: string;
  isKeepBothLoading: boolean;
  isLoading: boolean;
  isPanelShown: boolean;
  isReplaceLoading: boolean;
  popupData: PopupData | null;
  selectedProduct: BaseProduct;
  onHidePanel: () => void;
  onKeepBoth: (cartItem: CartItem) => void;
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
  onHidePanel,
  isPanelShown,
  heading,
  currentProductQuantity,
  isKeepBothLoading,
}: FavoritesPanelProps) => {
  const { language } = useLanguage();

  const changedAttribute = popupData ? popupData.changedAttribute : 'size';
  const changedValue = getChangedAttributeLabel({ changedAttribute, language });
  const panelActionHeading = `${language.singleProductPanelHeading} ${changedValue}`;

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
            <h3 className="panel-action-heading">{panelActionHeading}</h3>
            <div className="panel-content-info">
              <p>{language.singleProductPanelText}</p>
              <ShowSizeGuide
                subCategoryName={selectedProduct.subCategoryName}
                language={language}
              />
            </div>

            <PanelActionBtns
              changedValue={changedValue}
              incomingValue={popupData.incomingValue}
              existingValue={popupData.existingValue}
              isKeepBothLoading={isKeepBothLoading}
              isReplaceLoading={isReplaceLoading}
              onKeepBoth={() => {
                onKeepBoth(popupData.cartItem);
              }}
              onKeepCurrent={onHidePanel}
              onReplace={onReplaceItem}
            />
          </>
        ) : (
          <ProductPurchaseForm
            className="favorites-form"
            displaySizeList={selectedProduct.sizes}
            isLoading={isLoading}
            key={selectedProduct.id}
            onSubmitCard={onSubmitCard}
            productData={selectedProduct}
            currentProductQuantity={currentProductQuantity}
          />
        )}
      </div>
    </Panel>
  );
};
export default FavoritesPanel;
