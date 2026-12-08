import { useLanguage } from '../../features/language/useLanguage';
import type { AriaHasPopup } from '../../shared/types';
import IconBtn from '../IconBtn';

interface TriggerPublishBtnProps {
  isPublishLoading: boolean;
  ariaControls?: string;
  ariaHasPopup?: AriaHasPopup;
  onPublishProduct: () => void;
}

const TriggerPublishBtn = ({
  ariaControls,
  onPublishProduct,
  isPublishLoading,
  ariaHasPopup,
}: TriggerPublishBtnProps) => {
  const { language } = useLanguage();
  return (
    <IconBtn
      iconName="publish"
      ariaLabel={language.publishNow}
      showLabel
      className="publish-category-btn"
      ariaControls={ariaControls}
      ariaHasPopup={ariaHasPopup}
      onClick={onPublishProduct}
      size="1.2em"
      isLoading={isPublishLoading}
    />
  );
};

export default TriggerPublishBtn;
