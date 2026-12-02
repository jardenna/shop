import FileInput from '../../../../components/formElements/fileInput/FileInput';
import MissingImage from '../../../../components/missingImage/MissingImage';
import type { ValidatedFile } from '../../../../hooks/useFileUpload';
import type { InputChangeHandler } from '../../../../shared/types';
import { allowedExtensions, maxFiles } from '../../../../utils/utils';
import { useLanguage } from '../../../language/useLanguage';
import ImgListItem from './ImgListItem';
import PreviewList from './PreviewList';
import './_image-upload.scss';

export interface BaseImageUploadProps {
  previewData: ValidatedFile[];
  removePreviewImage: (id: string) => void;
}

interface ImageUploadProps extends BaseImageUploadProps {
  disabledImages: string[];
  images: string[];
  onChange: InputChangeHandler;
  onToggleImage: (id: string) => void;
}

const ImageUpload = ({
  images,
  removePreviewImage,
  onToggleImage,
  disabledImages,
  onChange,
  previewData,
}: ImageUploadProps) => {
  const { language } = useLanguage();

  const allowedImages = allowedExtensions
    .map((ext) => ext.toUpperCase())
    .join(', ');

  const inputInfoText = `${language.filesSupported}  ${allowedImages} | ${language.maximumFileSize} 1MB`;
  const errorText = `${language.maximumProductImages} ${maxFiles} ${language.productImagesSmall}, ${language.pleaseRemoveOneOrMore}.`;
  const deleteAriaText = language.deleteFoto;

  return (
    <div className="img-upload-container">
      {previewData.length + images.length > maxFiles && <p>{errorText}</p>}
      <div>
        {images.length === 0 && previewData.length === 0 && (
          <MissingImage className="img-list-img" />
        )}
        {images.length > 0 && (
          <ul className="img-list">
            {images.map((img) => (
              <ImgListItem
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
          </ul>
        )}

        {previewData.length > 0 && (
          <PreviewList
            previewData={previewData}
            removePreviewImage={removePreviewImage}
            ariaLabel={deleteAriaText}
          />
        )}
      </div>

      <FileInput
        onChange={onChange}
        multiple
        name="images"
        id="images"
        inputInfo={inputInfoText}
      />
    </div>
  );
};

export default ImageUpload;
