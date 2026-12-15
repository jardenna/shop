import type { SubCategoryNames } from '../../../app/api/apiTypes/sharedApiTypes';
import type { Language } from '../../../shared/types';
import SizeGuideModal from '../../sizeGuide/SizeGuideModal';

interface ShowSizeGuideProps {
  language: Language;
  subCategoryName: SubCategoryNames;
}

const ShowSizeGuide = ({ subCategoryName, language }: ShowSizeGuideProps) => {
  if (subCategoryName === 'Clothing') {
    return <SizeGuideModal language={language} />;
  }

  if (subCategoryName === 'Shoes') {
    return <SizeGuideModal language={language} modalType="shoe-size-guide" />;
  }

  return null;
};

export default ShowSizeGuide;
