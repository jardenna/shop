import Button from './Button';
import ErrorPicture from './ErrorPicture';

interface ErrorContentProps {
  btnLabel: string;
  errorText: string;
  onClick: () => void;
}

const ErrorContent = ({ onClick, errorText, btnLabel }: ErrorContentProps) => (
  <section className="error-content">
    <ErrorPicture />

    <p className="error-info">{errorText}</p>
    <Button onClick={onClick}>{btnLabel}</Button>
  </section>
);

export default ErrorContent;
