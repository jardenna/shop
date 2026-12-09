import { useNavigate } from 'react-router';
import type { ApiError } from '../app/api/baseQueryWithErrorHandling';
import { useLanguage } from '../features/language/useLanguage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import MetaTags from '../layout/MetaTags';
import Button from './Button';
import Picture from './Picture';

interface NotFoundErrorProps {
  error: ApiError | undefined;
  btnLabel?: string;
  className?: string;
  path?: string;
}

const NotFoundError = ({
  path,
  error,
  btnLabel,
  className = '',
}: NotFoundErrorProps) => {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const errorData =
    error &&
    'data' in error &&
    typeof error.data === 'object' &&
    error.data !== null
      ? error.data
      : undefined;

  const errorText =
    errorData && 'message' in errorData && typeof errorData.message === 'string'
      ? errorData.message
      : language.resourceNotFound;

  const src = '/images/icons/sad_smiley';

  const hasStatusCode =
    error && 'status' in error && typeof error.status === 'number';

  const metaErrorText = `${language.error} ${hasStatusCode ? error.status : ''}`;

  const { isMobileSize } = useMediaQuery();

  return (
    <>
      <MetaTags metaTitle={metaErrorText} />
      <section className={`error-content ${className}`}>
        <Picture
          className="emoji"
          src={`${src}.png`}
          srcSet={src}
          alt={language.errorAltText}
        />

        <div className="flex">
          {!isMobileSize && hasStatusCode && (
            <span className="error-code">{error.status}</span>
          )}
          <p className="error-info">{errorText}</p>
        </div>

        <Button
          onClick={() => {
            if (path) {
              navigate(path);
            } else {
              navigate(-1);
            }
          }}
        >
          {btnLabel
            ? `${language.goBackTo} ${language[btnLabel]}`
            : language.goBack}
        </Button>
      </section>
    </>
  );
};

export default NotFoundError;
