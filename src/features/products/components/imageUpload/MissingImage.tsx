import IconContent from '../../../../components/IconContent';
import { useLanguage } from '../../../language/useLanguage';

interface MissingImageProps {
  className?: string;
}

const MissingImage = ({ className = '' }: MissingImageProps) => {
  const { language } = useLanguage();
  return (
    <span className={`missing-img ${className}`}>
      <IconContent
        iconName="image"
        size="50"
        ariaLabel={language.adminCannotBeDeleted}
      />
    </span>
  );
};

export default MissingImage;
