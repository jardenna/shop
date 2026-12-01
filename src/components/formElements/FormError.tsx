interface FormErrorProps {
  ariaErrorId: string;
  errorText: string;
}

const FormError = ({ errorText, ariaErrorId }: FormErrorProps) => (
  <span id={ariaErrorId} className="error-message" role="alert">
    {errorText}
  </span>
);

export default FormError;
