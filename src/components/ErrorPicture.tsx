import { useLanguage } from '../features/language/useLanguage';
import Picture from './Picture';

const ErrorPicture = () => {
  const { language } = useLanguage();

  return (
    <Picture
      className="emoji"
      src="/images/icons/sad_smiley.png"
      srcSet="/images/icons/sad_smiley"
      alt={language.errorAltText}
    />
  );
};

export default ErrorPicture;
