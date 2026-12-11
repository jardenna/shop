import type { InitialNotifyValues } from '../features/shop/components/inStockContainer/NotifyMeForm';
import type { ValidationErrors } from '../hooks/useFormValidation';
import { ValidationMessage } from '../shared/constants';
import { validateEmail } from './CommonFieldValidation';

export function validateNotityMe(values: InitialNotifyValues) {
  const errors: ValidationErrors<InitialNotifyValues> = {};
  const { email, sizes } = values;

  // Email Errors
  const emailError = validateEmail(email);
  if (emailError) {
    errors.email = emailError;
  }

  if (sizes.length === 0) {
    errors.sizes = ValidationMessage.SizeRequired;
  }

  return errors;
}
