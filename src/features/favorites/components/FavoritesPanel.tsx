import type { CartItem } from '../../../app/api/apiTypes/cartApiTypes';
import type { BaseProduct } from '../../../app/api/apiTypes/sharedApiTypes';
import Img from '../../../components/Img';
import Panel from '../../../components/panel/Panel';
import PanelActionBtns from '../../../components/panelActionBtns/PanelActionBtns';
import SizeGuideModal from '../../../components/sizeGuide/SizeGuideModal';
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

              {selectedProduct.subCategoryName === 'Clothing' && (
                <SizeGuideModal language={language} />
              )}
              {selectedProduct.subCategoryName === 'Shoes' && (
                <SizeGuideModal
                  language={language}
                  modalType="shoe-size-guide"
                />
              )}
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
            currentProductQuantity={0}
          />
        )}
      </div>
    </Panel>
  );
};
export default FavoritesPanel;
