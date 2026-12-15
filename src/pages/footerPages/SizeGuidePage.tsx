import { useLanguage } from '../../features/language/useLanguage';
import MainPageContainer from '../pageContainer/MainPageContainer';

const SizeGuidePage = () => {
  const { language } = useLanguage();
  return (
    <MainPageContainer heading={language.cookies} className="general-page">
      <div className="generel-page-container">
        <section>
          <h2>Changes to this policy</h2>
          Tøjstørrelser med international størrelseskonvertering. Skostørrelser
          med international størrelseskonvertering.
        </section>
      </div>
    </MainPageContainer>
  );
};

export default SizeGuidePage;
