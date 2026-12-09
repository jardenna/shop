import { useLanguage } from '../../features/language/useLanguage';
import type { AriaHasPopup } from '../../shared/types';
import IconBtn from '../IconBtn';

interface PublishBtnProps {
  isPublishLoading: boolean;
  ariaControls?: string;
  ariaHasPopup?: AriaHasPopup;
  onPublishItem: () => void;
}

const PublishBtn = ({
  ariaControls,
  onPublishItem,
  isPublishLoading,
  ariaHasPopup,
}: PublishBtnProps) => {
  const { language } = useLanguage();
  return (
    <IconBtn
      iconName="publish"
      ariaLabel={language.publishNow}
      showLabel
      className="publish-category-btn"
      ariaControls={ariaControls}
      ariaHasPopup={ariaHasPopup}
      onClick={onPublishItem}
      size="1.2em"
      isLoading={isPublishLoading}
    />
  );
};

export default PublishBtn;
