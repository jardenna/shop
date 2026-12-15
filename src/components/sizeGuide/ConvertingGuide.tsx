import { clothingSizeConversionGuide } from '../../shared/sizeGuideConstants';
import type { Language } from '../../shared/types';
import SizeGuideContainer from './SizeGuideContainer';

export interface ClothingSizeConversionRow {
  eu: string;
  fr: string;
  international: string;
  it: string;
  uk: string;
}

interface ConvertingGuideProps {
  language: Language;
}

const ConvertingGuide = ({ language }: ConvertingGuideProps) => {
  const headerCellList = ['EU', 'INT', 'FR', 'IT', 'UK'];

  return (
    <SizeGuideContainer
      headerCellList={headerCellList}
      heading={language.convertingSize}
      info={language.sizeGuideInfo}
      caption={language.sizeGuideCaption}
    >
      <>
        {clothingSizeConversionGuide.map((row) => (
          <tr key={row.eu}>
            <td>{row.eu}</td>
            <td>{row.international}</td>
            <td>{row.fr}</td>
            <td>{row.it}</td>
            <td>{row.uk}</td>
          </tr>
        ))}
      </>
    </SizeGuideContainer>
  );
};

export default ConvertingGuide;
