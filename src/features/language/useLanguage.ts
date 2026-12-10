import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { localStorageKeys } from '../../hooks/useLocalStorage';
import type { OptionType } from '../../shared/types';
import {
  type SelectedLanguage,
  selectLanguage,
  selectSelectedLanguage,
  setLanguage,
} from './languageSlice';

export const languageOptions: OptionType[] = [
  { value: 'da', label: 'Dansk' },
  { value: 'en', label: 'English' },
];

export const useLanguage = () => {
  const dispatch = useAppDispatch();
  const language = useAppSelector(selectLanguage);
  const selectedLanguage = useAppSelector(selectSelectedLanguage);

  const switchLanguage = (lang: SelectedLanguage) => {
    localStorage.setItem(localStorageKeys.lang, JSON.stringify(lang));
    dispatch(setLanguage(lang));
  };

  return { switchLanguage, language, selectedLanguage };
};
