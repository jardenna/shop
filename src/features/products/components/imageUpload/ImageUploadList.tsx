import type { Language } from '../../../../shared/types';
import type { BaseImageUploadProps } from './ImageUpload';
import ImgListItem from './ImgListItem';

interface ImageUploadListProps extends BaseImageUploadProps {
  language: Language;
}

const ImageUploadList = ({
  language,
  images,
  disabledImages,
  onToggleImage,
  previewData,
  removePreviewImage,
}: ImageUploadListProps) => {
  const deleteAriaText = language.deleteFoto;

  return (
    <ul className="img-list">
      {images.map((img) => (
        <ImgListItem
          imgType="linked"
          key={img}
          onClick={() => {
            onToggleImage(img);
          }}
          isImgDisabled={disabledImages.includes(img)}
          img={img}
          ariaLabel={
            disabledImages.includes(img)
              ? language.undoDeleteImg
              : deleteAriaText
          }
        />
      ))}
      {previewData.map(({ id, url, reason }) => (
        <ImgListItem
          key={id}
          imgType="new"
          onClick={() => {
            removePreviewImage(id);
          }}
          img={url}
          reason={reason}
          ariaLabel={deleteAriaText}
        />
      ))}
    </ul>
  );
};

export default ImageUploadList;
