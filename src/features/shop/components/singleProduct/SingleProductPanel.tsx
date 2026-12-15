import type { CartItem } from '../../../../app/api/apiTypes/cartApiTypes';
import Img from '../../../../components/Img';
import Panel from '../../../../components/panel/Panel';
import PanelActionBtns from '../../../../components/panelActionBtns/PanelActionBtns';
import type { Language } from '../../../../shared/types';
import { getChangedAttributeLabel } from '../../../../utils/utils';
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
  isKeepBothLoading: boolean;
  isPanelShown: boolean;
  isReplaceCartItemLoading: boolean;
  language: Language;
  popupData: PopupData;
  src: string;
  onHidePanel: () => void;
  onKeepBoth: (cartItem: CartItem) => void;
  onReplaceItem: () => void;
}

const SingleProductPanel = ({
  popupData,
  language,
  onHidePanel,
  onKeepBoth,
  onReplaceItem,
  isKeepBothLoading,
  isReplaceCartItemLoading,
  src,
  isPanelShown,
}: SingleProductPanelProps) => {
  const { incomingValue, existingValue, changedAttribute } = popupData;

  const changedValue = getChangedAttributeLabel({ changedAttribute, language });

  return (
    <Panel
      isPanelShown={isPanelShown}
      closePanel={onHidePanel}
      portalId="single-product"
      heading={`${language.singleProductPanelHeading} ${changedValue}`}
      className="single-product-panel"
    >
      <div className="single-product-panel">
        <div className="panel-content">
          <p className="panel-content-info">
            {language.singleProductPanelText}
          </p>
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
      </div>
    </Panel>
  );
};

export default SingleProductPanel;
