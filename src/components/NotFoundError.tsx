import { useNavigate } from 'react-router';
import type { ApiError } from '../app/api/baseQueryWithErrorHandling';
import { useLanguage } from '../features/language/useLanguage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import MetaTags from '../layout/MetaTags';
import { getApiErrorDetailsUtils } from '../utils/getApiErrorDetailsUtils';
import Button from './Button';
import ErrorPicture from './ErrorPicture';

interface NotFoundErrorProps {
  btnLabel?: string;
  error?: ApiError;
  path?: string;
}

const NotFoundError = ({ path, error, btnLabel }: NotFoundErrorProps) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isMobileSize } = useMediaQuery();

  const { errorText, status, hasStatusCode, metaErrorText } =
    getApiErrorDetailsUtils({
      error,
      fallbackText: language.resourceNotFound,
      errorLabel: language.error,
    });

  return (
    <>
      <MetaTags metaTitle={metaErrorText} />
      <section className="error-content">
        <ErrorPicture />
        <div className="flex">
          {!isMobileSize && hasStatusCode && (
            <span className="error-code">{status}</span>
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
