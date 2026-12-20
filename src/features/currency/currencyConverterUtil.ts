import { kr } from '../../shared/constants';
import type { Locales } from '../../shared/types';

export type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'DKK' | 'SEK' | 'NOK';
type CurrencyText = '$' | '£' | '€' | 'Kr.';

export const currencyToLocaleMap: Record<CurrencyCode, Locales> = {
  USD: 'en-US',
  GBP: 'en-GB',
  EUR: 'de-DE',
  DKK: 'da-DK',
  SEK: 'sv-SE',
  NOK: 'no-No',
};

export const currencyToText: Record<CurrencyCode, CurrencyText> = {
  USD: '$',
  GBP: '£',
  EUR: '€',
  DKK: kr,
  SEK: kr,
  NOK: kr,
};

export const currencies = Object.keys(currencyToLocaleMap).join(',');
export const currencyCacheKey = 'exchangeRates';

export const getFormattedPrice = (
  price: number,
  currencyCode: CurrencyCode,
  rates: Record<string, number>,
) => {
  const locale = currencyToLocaleMap[currencyCode];

  const convertedAmount =
    currencyCode === 'DKK' ? price : price * rates[currencyCode];

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(convertedAmount);
};
