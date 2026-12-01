import type { BaseImageUploadProps } from './ImageUpload';
import ImgListItem from './ImgListItem';

export interface PreviewImg {
  id: number;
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
    {previewData.map(({ id, url, reason }) => (
      <ImgListItem
        key={id}
        onClick={() => {
          removePreviewImage(id);
        }}
        img={url}
        reason={reason}
        ariaLabel={ariaLabel}
      />
    ))}
  </ul>
);

export default Preview;
