import type { SerializedError } from '@reduxjs/toolkit';
import {
  type BaseQueryFn,
  type FetchArgs,
  fetchBaseQuery,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import { selectLanguage } from '../../features/language/languageSlice';
import { addToast } from '../../features/toastSlice';
import type { RootState } from '../store';

export type ApiError = FetchBaseQueryError | SerializedError;

const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:5000/api',
  credentials: 'include',
  prepareHeaders: (headers) => {
    const lang = localStorage.getItem('lang') || 'da'; // Get language from storage
    headers.set('x-language', lang);
    return headers;
  },
});
export interface ApiExtraOptions {
  skipErrorToast?: boolean;
}

export const baseQueryWithErrorHandling: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  ApiExtraOptions | undefined
> = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions ?? {});
  const shouldSkipErrorToast = extraOptions?.skipErrorToast ?? false;

  if (result.error?.status === 'PARSING_ERROR') {
    const state = api.getState() as RootState;
    const language = selectLanguage(state);

    const fetchError: FetchBaseQueryError = {
      status: 'FETCH_ERROR',
      error: language.serverError,
    };

    return {
      error: fetchError,
    };
  }

  if (
    result.error &&
    typeof result.error.status === 'number' &&
    result.error.status < 500 &&
    !shouldSkipErrorToast
  ) {
    const errorData =
      typeof result.error.data === 'object' && result.error.data !== null
        ? result.error.data
        : {};

    api.dispatch(
      addToast({
        type: 'error',
        message:
          'message' in errorData && typeof errorData.message === 'string'
            ? errorData.message
            : 'An error occurred',
      }),
    );
  }

  return result;
};
