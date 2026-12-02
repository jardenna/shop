import type { ValidatedFile } from '../../../../hooks/useFileUpload';
import type { Language } from '../../../../shared/types';
import ImgListItem from './ImgListItem';

interface ImageUploadListProps {
  disabledImages: string[];
  images: string[];
  language: Language;
  previewData: ValidatedFile[];
  onToggleImage: (id: string) => void;
  removePreviewImage: (id: string) => void;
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
