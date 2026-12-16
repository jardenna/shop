import FileInput from '../../../../components/formElements/fileInput/FileInput';
import InfoMessage from '../../../../components/infoMessage/InfoMessage';
import MissingImage from '../../../../components/missingImage/MissingImage';
import type { ValidatedFile } from '../../../../hooks/useFileUpload';
import type { InputChangeHandler } from '../../../../shared/types';
import { allowedExtensions, maxFiles } from '../../../../utils/utils';
import { useLanguage } from '../../../language/useLanguage';
import ImageUploadList from './ImageUploadList';
import './_image-upload.scss';

export interface BaseImageUploadProps {
  disabledImages: string[];
  images: string[];
  previewData: ValidatedFile[];
  required?: boolean;
  onToggleImage: (id: string) => void;
  removePreviewImage: (id: string) => void;
}

interface ImageUploadProps extends BaseImageUploadProps {
  onChange: InputChangeHandler;
  totalImages: number;
}

const ImageUpload = ({
  images,
  removePreviewImage,
  onToggleImage,
  disabledImages,
  onChange,
  previewData,
  totalImages,
  required,
}: ImageUploadProps) => {
  const { language } = useLanguage();

  const allowedImages = allowedExtensions
    .map((ext) => ext.toUpperCase())
    .join(', ');

  const inputInfoText = `${language.filesSupported}  ${allowedImages} | ${language.maximumFileSize} 1MB`;
  const errorText = `${language.maximumProductImages} ${maxFiles} ${language.productImagesSmall}, ${language.pleaseRemoveOneOrMore}.`;

  return (
    <div className="img-upload-container">
      {totalImages > maxFiles && (
        <InfoMessage type="warning">{errorText}</InfoMessage>
      )}

      {images.length === 0 && previewData.length === 0 && (
        <MissingImage className="img-list-img" />
      )}
      {totalImages > 0 && (
        <ImageUploadList
          images={images}
          language={language}
          previewData={previewData}
          disabledImages={disabledImages}
          onToggleImage={onToggleImage}
          removePreviewImage={removePreviewImage}
        />
      )}

      <FileInput
        onChange={onChange}
        multiple
        name="images"
        id="images"
        inputInfo={inputInfoText}
        required={required}
      />
    </div>
  );
};

export default ImageUpload;
