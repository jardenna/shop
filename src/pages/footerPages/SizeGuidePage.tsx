import ConvertingGuide from '../../components/sizeGuide/ConvertingGuide';
import ShoeSizeGuide from '../../components/sizeGuide/ShoeSizeGuide';
import SizeGuide from '../../components/sizeGuide/SizeGuide';
import { useLanguage } from '../../features/language/useLanguage';
import MainPageContainer from '../pageContainer/MainPageContainer';

const SizeGuidePage = () => {
  const { language } = useLanguage();

  return (
    <MainPageContainer heading={language.sizeGuide} className="general-page">
      <div className="generel-page-container">
        <div>
          <ConvertingGuide language={language} />
          <SizeGuide language={language} />
          <ShoeSizeGuide language={language} />
        </div>
      </div>
    </MainPageContainer>
  );
};

export default SizeGuidePage;
