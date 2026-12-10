import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

interface ApiErrorDetailsUtils {
  errorText: string;
  hasStatusCode: boolean;
  metaErrorText: string;
  status?: number;
}

export const getApiErrorDetailsUtils = (
  error: unknown,
  fallbackText: string,
  errorLabel: string,
): ApiErrorDetailsUtils => {
  let message: string | undefined;
  let status: number | string | undefined;

  if (typeof error === 'object' && error !== null) {
    if ('status' in error) {
      const apiError = error as FetchBaseQueryError;

      if (typeof apiError.status === 'number') {
        status = apiError.status;

        if (
          'data' in apiError &&
          typeof apiError.data === 'object' &&
          apiError.data !== null &&
          'message' in apiError.data &&
          typeof apiError.data.message === 'string'
        ) {
          message = apiError.data.message;
        }
      } else {
        status = apiError.status;
      }
    } else {
      const serializedError = error as SerializedError;
      message =
        typeof serializedError.message === 'string'
          ? serializedError.message
          : undefined;
    }
  }

  const hasStatusCode = typeof status === 'number';

  return {
    errorText: message ?? fallbackText,
    status: hasStatusCode ? (status as number) : undefined,
    hasStatusCode,
    metaErrorText: `${errorLabel} ${hasStatusCode ? status : ''}`.trim(),
  };
};
