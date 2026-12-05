import { useLanguage } from '../../features/language/useLanguage';
import IconContent from '../IconContent';
import './_missing-image.scss';

interface MissingImageProps {
  className?: string;
}

const MissingImage = ({ className = '' }: MissingImageProps) => {
  const { language } = useLanguage();
  return (
    <span className={`missing-img ${className}`} aria-hidden>
      <IconContent
        iconName="image"
        size="50"
        ariaLabel={language.adminCannotBeDeleted}
      />
    </span>
  );
};

export default MissingImage;
