import type { CartItem } from '../../../../app/api/apiTypes/cartApiTypes';
import Img from '../../../../components/Img';
import PanelActionBtns from '../../../../components/panelActionBtns/PanelActionBtns';
import type { Language } from '../../../../shared/types';
import type { SelectedLanguage } from '../../../language/languageSlice';
import type { ChangedAttribute } from '../../cartUtils';
import './_single-product-panel.scss';

export interface PopupData {
  cartItem: CartItem;
  changedAttribute: ChangedAttribute;
  existingValue: string;
  existingVariant: CartItem;
  incomingValue: string;
}

interface SingleProductPanelProps {
  changedValue: string;
  isKeepBothLoading: boolean;
  isReplaceCartItemLoading: boolean;
  language: Language;
  popupData: PopupData;
  selectedLanguage: SelectedLanguage;
  src: string;
  onHidePanel: () => void;
  onKeepBoth: (cartItem: CartItem) => void;
  onReplaceItem: () => void;
}

const SingleProductPanel = ({
  popupData,
  language,
  selectedLanguage,
  onHidePanel,
  onKeepBoth,
  onReplaceItem,
  isKeepBothLoading,
  isReplaceCartItemLoading,
  changedValue,
  src,
}: SingleProductPanelProps) => {
  const { incomingValue, existingValue } = popupData;

  console.log(selectedLanguage);

  return (
    <section className="single-product-panel">
      <div className="panel-content">
        <p className="panel-content-info">{language.singleProductPanelText}</p>
        <div className="panel-img">
          <Img alt="" src={src} />
        </div>
      </div>

      <PanelActionBtns
        changedValue={changedValue}
        incomingValue={incomingValue}
        existingValue={existingValue}
        isKeepBothLoading={isKeepBothLoading}
        isReplaceLoading={isReplaceCartItemLoading}
        onKeepBoth={() => {
          onKeepBoth(popupData.cartItem);
        }}
        onKeepCurrent={onHidePanel}
        onReplace={onReplaceItem}
      />
    </section>
  );
};

export default SingleProductPanel;
