import type { Language } from '../../shared/types';
import './_loader.scss';

interface LoaderProps {
  language: Language;
  isLoadingDots?: boolean;
}

const Loader = ({ isLoadingDots, language }: LoaderProps) => (
  <span className="loader-container">
    <span className={isLoadingDots ? '' : 'visually-hidden'}>
      {language.loading}
    </span>
    <span aria-hidden className={isLoadingDots ? 'loading-dots' : 'loader'} />
  </span>
);

export default Loader;
