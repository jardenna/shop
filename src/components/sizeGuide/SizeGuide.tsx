import { clothingSizeGuide } from '../../shared/sizeGuideConstants';
import type { Language } from '../../shared/types';
import SizeGuideContainer from './SizeGuideContainer';

export interface ClothingSizeRow {
  bust: string;
  eu: string;
  hips: string;
  international: string;
  waist: string;
}

interface SizeGuideProps {
  language: Language;
}

const SizeGuide = ({ language }: SizeGuideProps) => {
  const headerCellList = [
    'EU',
    'INT',
    language.chest,
    language.waist,
    language.hips,
  ];

  return (
    <SizeGuideContainer
      headerCellList={headerCellList}
      heading={language.sizeGuideIntro}
      info={language.sizeGuideNote}
      caption={language.bodyMeasurements}
    >
      {clothingSizeGuide.map((row) => (
        <tr key={row.eu}>
          <td>{row.eu}</td>
          <td>{row.international}</td>
          <td>{row.bust}</td>
          <td>{row.waist}</td>
          <td>{row.hips}</td>
        </tr>
      ))}
    </SizeGuideContainer>
  );
};
export default SizeGuide;
