import ConvertingGuide from '../../components/sizeGuide/ConvertingGuide';
import ShoeSizeGuide from '../../components/sizeGuide/ShoeSizeGuideNew';
import SizeGuide from '../../components/sizeGuide/SizeGuide';
import { useLanguage } from '../../features/language/useLanguage';
import MainPageContainer from '../pageContainer/MainPageContainer';

const SizeGuidePage = () => {
  const { language } = useLanguage();

  return (
    <MainPageContainer heading={language.sizeGuide} className="general-page">
      <div className="generel-page-container">
        <ConvertingGuide language={language} />
        <SizeGuide language={language} />
        <ShoeSizeGuide language={language} />
      </div>
    </MainPageContainer>
  );
};

export default SizeGuidePage;
