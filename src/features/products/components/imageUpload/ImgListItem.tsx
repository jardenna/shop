import type { ReactElement } from 'react';
import IconBtn from '../../../../components/IconBtn';
import Img from '../../../../components/Img';
import Icon from '../../../../components/icons/Icon';
import { useLanguage } from '../../../language/useLanguage';

interface ImgListItemProps {
  ariaLabel: string;
  img: string;
  imgType: 'linked' | 'new';
  children?: ReactElement;
  isImgDisabled?: boolean;
  reason?: string;
  onClick: () => void;
}

const ImgListItem = ({
  ariaLabel,
  img,
  isImgDisabled,
  onClick,
  children,
  imgType,
  reason,
}: ImgListItemProps) => {
  const { language } = useLanguage();

  return (
    <li
      className={`img-list-item ${reason || isImgDisabled ? 'gray-scaled' : ''}`}
    >
      {reason && (
        <div className="invalid-file">
          <Icon iconName="error" />
          <span>{language[reason]}</span>
        </div>
      )}
      <span className="badge has-dot">
        {imgType === 'linked' && <span className="dot" aria-hidden />}
        {language[imgType]}
      </span>
      <Img src={img} alt="" className="img-list-img" />
      <IconBtn
        onClick={onClick}
        className="delete-img-list-btn"
        iconName={isImgDisabled ? 'undo' : 'trash'}
        ariaLabel={ariaLabel}
      />

      {children && children}
    </li>
  );
};

export default ImgListItem;
