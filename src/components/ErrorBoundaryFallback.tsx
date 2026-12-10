import { useLanguage } from '../features/language/useLanguage';
import MetaTags from '../layout/MetaTags';
import Button from './Button';
import ErrorPicture from './ErrorPicture';
import IconBtn from './IconBtn';

// Props are automatically injected by react-error-boundary
interface FallbackProps {
  error?: any;
  variant?: 'default' | 'small' | 'mini';
  resetErrorBoundary: () => void;
}

const ErrorBoundaryFallback = ({
  resetErrorBoundary,
  error,
  variant = 'default',
}: FallbackProps) => {
  const { language } = useLanguage();

  console.error('Caught error in ErrorBoundary:', error);

  const errorText = error?.data?.message ?? language.errorOccurred;
  const hasStatusCode = error?.status && error.status !== 'FETCH_ERROR';
  const metaErrorText =
    `${language.error} ${hasStatusCode ? error.status : ''}`.trim();

  if (variant === 'small') {
    return (
      <div className="error-content small">
        <MetaTags metaTitle={metaErrorText} />
        <span className="error-text">{errorText}</span>
        <IconBtn
          onClick={resetErrorBoundary}
          ariaLabel={language.retry}
          iconName="refresh"
          showLabel
        />
      </div>
    );
  }
  if (variant === 'mini') {
    return (
      <div className="error-content mini">
        <IconBtn
          onClick={resetErrorBoundary}
          ariaLabel={language.retry}
          iconName="refresh"
        />
      </div>
    );
  }

  return (
    <>
      <MetaTags metaTitle={metaErrorText} />
      <section className="error-content">
        <ErrorPicture />

        <p className="error-info">{errorText}</p>
        <Button onClick={resetErrorBoundary}>{language.retry}</Button>
      </section>
    </>
  );
};

export default ErrorBoundaryFallback;
