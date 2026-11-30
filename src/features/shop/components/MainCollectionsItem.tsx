import { useId } from 'react';
import { NavLink } from 'react-router';
import Picture from '../../../components/Picture';
import type { ShopPathValue } from '../../../layout/nav/navTypes';
import type { ImgExtention } from '../../../shared/types';
import { useLanguage } from '../../language/useLanguage';

export interface MainCollectionsBaseProps {
  linkText: string;
  linkTo: ShopPathValue;
  title: string;
  imgExtention?: ImgExtention;
  imgList?: string[];
}

interface MainCollectionsItemProps extends MainCollectionsBaseProps {
  imgPath: string;
}

const MainCollectionsItem = ({
  title,
  imgList,
  linkTo,
  linkText,
  imgPath,
  imgExtention = 'jpg',
}: MainCollectionsItemProps) => {
  const collectionId = useId();
  const { language } = useLanguage();

  return (
    <article className="collections-item" aria-labelledby={collectionId}>
      <div className="collections-content">
        <h2 id={collectionId} className="collections-title">
          {title}
        </h2>
        <NavLink className="btn btn-primary" to={linkTo}>
          {linkText}
        </NavLink>
      </div>
      {imgList && (
        <div className="collections-img-container">
          {imgList.map((imgSrc) => (
            <Picture
              key={imgSrc}
              srcSet={`${imgPath}/${imgSrc}`}
              alt={language[`${imgSrc}AltText`]}
              src={`${imgPath}/${imgSrc}.${imgExtention}`}
            />
          ))}
        </div>
      )}
    </article>
  );
};

export default MainCollectionsItem;
