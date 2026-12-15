import {
  kidsSizes,
  menSizes,
  womenSizes,
} from '../../shared/shoeSizeGuideConstants';
import type { Language } from '../../shared/types';
import ShoeSizeTable from './ShoeSizeTable';

interface ShoeSizeGuideProps {
  language: Language;
}

const ShoeSizeGuide = ({ language }: ShoeSizeGuideProps) => (
  <div>
    <section>
      <h2>{language.shoeSizeGuideIntro}</h2>
      <p>{language.shoeSizeGuideNote}</p>
    </section>

    <ShoeSizeTable title={language.womenShoes} rows={womenSizes} />

    <ShoeSizeTable title={language.menShoes} rows={menSizes} />

    <ShoeSizeTable title={language.kidsShoes} rows={kidsSizes} />

    <section>
      <h3>{language.measureFootTitle}</h3>
      <p>{language.measureFootText}</p>
    </section>
  </div>
);

export default ShoeSizeGuide;
