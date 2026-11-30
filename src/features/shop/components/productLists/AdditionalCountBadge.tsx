import VisuallyHidden from '../../../../components/VisuallyHidden';
import { useLanguage } from '../../../language/useLanguage';

interface AdditionalCountBadgeProps {
  count: number;
}
const AdditionalCountBadge = ({ count }: AdditionalCountBadgeProps) => {
  const { language } = useLanguage();

  return (
    <span>
      <VisuallyHidden>
        {language.thereAre} {count} {language.additionalOptionsCount}
      </VisuallyHidden>
      <span>{`+ ${count}`}</span>
    </span>
  );
};

export default AdditionalCountBadge;
