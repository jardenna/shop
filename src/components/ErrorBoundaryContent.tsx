import MetaTags from '../layout/MetaTags';
import Button from './Button';
import ErrorPicture from './ErrorPicture';
import IconBtn from './IconBtn';

interface ErrorBoundaryContentProps {
  btnLabel: string;
  errorText: string;
  metaErrorText: string;
  variant: 'default' | 'small' | 'mini';
  onClick: () => void;
}

const ErrorBoundaryContent = ({
  onClick,
  errorText,
  btnLabel,
  metaErrorText,
  variant,
}: ErrorBoundaryContentProps) => (
  <div className={`error-content ${variant}`}>
    <MetaTags metaTitle={metaErrorText} />
    {variant === 'default' && <ErrorPicture />}

    {variant !== 'mini' && <p className="error-info">{errorText}</p>}

    {variant === 'default' ? (
      <Button onClick={onClick}>{btnLabel}</Button>
    ) : (
      <IconBtn
        onClick={onClick}
        ariaLabel={btnLabel}
        iconName="refresh"
        showLabel={variant === 'small'}
      />
    )}
  </div>
);

export default ErrorBoundaryContent;
