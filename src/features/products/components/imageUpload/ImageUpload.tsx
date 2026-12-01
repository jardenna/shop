import FileInput from '../../../../components/formElements/fileInput/FileInput';
import MissingImage from '../../../../components/missingImage/MissingImage';
import type {
  InputBlurHandler,
  InputChangeHandler,
} from '../../../../shared/types';
import { allowedExtensions, maxFiles } from '../../../../utils/utils';
import { useLanguage } from '../../../language/useLanguage';
import ImgListItem from './ImgListItem';
import Preview, { type PreviewImg } from './Preview';
import './_image-upload.scss';

export interface BaseImageUploadProps {
  previewData: PreviewImg[];
  removePreviewImage: (lastModified: number) => void;
}

interface ImageUploadProps extends BaseImageUploadProps {
  disabledImages: string[];
  images: string[];
  onChange: InputChangeHandler;
  onBlur?: InputBlurHandler;
  onToggleImage: (id: string) => void;
}

const ImageUpload = ({
  images,
  removePreviewImage,
  onToggleImage,
  disabledImages,
  onBlur,
  onChange,
  previewData,
}: ImageUploadProps) => {
  const { language } = useLanguage();

  const allowedImages = allowedExtensions
    .map((ext) => ext.toUpperCase())
    .join(', ');

  const inputInfoText = `${language.filesSupported}  ${allowedImages} | ${language.maximumFileSize} 1MB`;

  const errorText = `${language.maximum} ${maxFiles} ${language.filesCanBeUploaded} ${language.pleaseRemoveOneOrMore}`;
  const deleteAriaText = language.deleteFoto;
  return (
    <div className="upload-img-container">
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
        {previewData.length > maxFiles && <p>{errorText}</p>}
        {previewData.length > 0 && (
          <Preview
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
        onBlur={onBlur}
      />
    </div>
  );
};

export default ImageUpload;
