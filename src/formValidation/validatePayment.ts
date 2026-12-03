import { paymentMethodsValues } from '../app/api/apiConstants';
import type { ValidatePayment } from '../app/api/apiTypes/paymentApiTypes';
import type { ValidationErrors } from '../hooks/useFormValidation';
import { ValidationMessage } from '../shared/constants';
import {
  cardNumberRegex,
  emailRegex,
  expiryDateRegex,
  phoneNumberRegex,
  securityCodeRegex,
} from '../shared/regex';
import { newDate } from '../utils/dateUtils';

export function validatePayment(values: ValidatePayment) {
  const errors: ValidationErrors<ValidatePayment> = {};

  const {
    paymentMethod,
    cardNumber,
    expiryDate,
    cvvCode,
    cardholderName,
    paypalEmail,
    paypalPassword,
    mobilePhoneNumber,
  } = values;

  if (
    paymentMethod === paymentMethodsValues.visa ||
    paymentMethod === paymentMethodsValues.mastercard
  ) {
    const sanitizedCardNumber = cardNumber.replace(/\s/g, '');

    if (!sanitizedCardNumber || !cardNumberRegex.test(sanitizedCardNumber)) {
      errors.cardNumber =
        ValidationMessage.CardNumberMustContainExactly16Digits;
    }

    if (!expiryDate || !expiryDateRegex.test(expiryDate)) {
      errors.expiryDate = ValidationMessage.InvalidExpiryDateFormat;
    } else {
      const [month, year] = expiryDate.split('/').map(Number);

      const currentMonth = newDate.getMonth() + 1;
      const currentYear = newDate.getFullYear() % 100;

      if (
        year < currentYear ||
        (year === currentYear && month < currentMonth)
      ) {
        errors.expiryDate = ValidationMessage.CardHasExpired;
      }
    }

    if (!cvvCode || !securityCodeRegex.test(cvvCode)) {
      errors.cvvCode = ValidationMessage.SecurityCodeMustContain3Or4Digits;
    }

    if (!cardholderName.trim()) {
      errors.cardholderName = ValidationMessage.PleaseEnterCardholderName;
    }
  }

  if (paymentMethod === paymentMethodsValues.paypal) {
    if (!paypalEmail.trim()) {
      errors.paypalEmail = ValidationMessage.PleaseEnterEmail;
    } else if (!emailRegex.test(paypalEmail)) {
      errors.paypalEmail = ValidationMessage.PleaseEnterValidEmail;
    }

    if (!paypalPassword || paypalPassword.length < 6) {
      errors.paypalPassword =
        ValidationMessage.PayPalPasswordMustContainAtLeast6Characters;
    }
  }

  if (paymentMethod === paymentMethodsValues.mobilepay) {
    const sanitizedPhoneNumber = mobilePhoneNumber.replace(/\s/g, '');

    if (!sanitizedPhoneNumber || !phoneNumberRegex.test(sanitizedPhoneNumber)) {
      errors.mobilePhoneNumber = ValidationMessage.MobilePay8Characters;
    }
  }

  return errors;
}
