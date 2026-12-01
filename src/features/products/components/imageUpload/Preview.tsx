import type { BaseImageUploadProps } from './ImageUpload';
import ImgListItem from './ImgListItem';

export interface PreviewImg {
  file: File;
  name: string;
  size: string;
  url: string;
  reason?: string;
}

interface PreviewProps extends BaseImageUploadProps {
  ariaLabel: string;
}

const Preview = ({
  removePreviewImage,
  ariaLabel,
  previewData,
}: PreviewProps) => (
  <ul className="img-list preview-list">
    {previewData.map(({ url, reason, file }) => (
      <ImgListItem
        key={url}
        onClick={() => {
          removePreviewImage(file.lastModified);
        }}
        img={url}
        reason={reason}
        ariaLabel={ariaLabel}
      />
    ))}
  </ul>
);

export default Preview;
