import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { localStorageKeys, useLocalStorage } from '../../hooks/useLocalStorage';
import type { OptionType } from '../../shared/types';
import {
  type CurrencyCode,
  currencyToText,
  getFormattedPrice,
} from './currencyConverterUtil';
import { selectCurrency, setCurrency } from './currencySlice';

export const useCurrency = (price?: number) => {
  const dispatch = useAppDispatch();
  const { rates, selectedCurrency } = useAppSelector(selectCurrency);
  const [exchangeRate, setExchangeRate] = useLocalStorage(
    localStorageKeys.currency,
    selectedCurrency,
  );
  const currencyOptions: OptionType[] = Object.keys(rates).map((currency) => ({
    label: currency,
    value: currency,
  }));

  const currencyText = currencyToText[selectedCurrency];
  const handleChangePrice = (exchangeRate: CurrencyCode) => {
    setExchangeRate(exchangeRate);
  };

  const convertedPrice = getFormattedPrice(price ?? 0, selectedCurrency, rates);

  useEffect(() => {
    dispatch(setCurrency(exchangeRate));
  }, [exchangeRate]);

  return {
    currencyOptions,
    convertedPrice,
    onChangePrice: handleChangePrice,
    exchangeRate,
    currencyText,
    selectedCurrency,
    rates,
  };
};
