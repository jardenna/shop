import { useLanguage } from '../features/language/useLanguage';
import ErrorBoundaryContent from './ErrorBoundaryContent';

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

  return (
    <ErrorBoundaryContent
      variant={variant}
      onClick={resetErrorBoundary}
      errorText={errorText}
      btnLabel={language.retry}
      metaErrorText={metaErrorText}
    />
  );
};

export default ErrorBoundaryFallback;
