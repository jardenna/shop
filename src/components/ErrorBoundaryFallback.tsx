import { useLanguage } from '../features/language/useLanguage';
import { getApiErrorDetailsUtils } from '../utils/getApiErrorDetailsUtils';
import ErrorBoundaryContent from './ErrorBoundaryContent';

// Props are automatically injected by react-error-boundary
interface FallbackProps {
  error?: unknown;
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

  const { errorText, metaErrorText } = getApiErrorDetailsUtils({
    error,
    fallbackText: language.errorOccurred,
    errorLabel: language.error,
  });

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
