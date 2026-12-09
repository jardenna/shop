import type { KeyValuePair } from '../hooks/useFormValidation';

export const scrollToFirstError = (errors: KeyValuePair<string>) => {
  const firstErrorField = Object.keys(errors)[0];
  const errorElement = document.querySelector(`[name="${firstErrorField}"]`);

  if (errorElement) {
    errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    (errorElement as HTMLElement).focus();
  }
};
