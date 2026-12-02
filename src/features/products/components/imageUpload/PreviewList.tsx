import type { BaseImageUploadProps } from './ImageUpload';
import ImgListItem from './ImgListItem';

interface PreviewListProps extends BaseImageUploadProps {
  ariaLabel: string;
}

const PreviewList = ({
  removePreviewImage,
  ariaLabel,
  previewData,
}: PreviewListProps) => (
  <ul className="img-list">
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

export default PreviewList;
