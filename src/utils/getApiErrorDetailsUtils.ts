import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

interface ApiErrorDetailsUtils {
  errorText: string;
  hasStatusCode: boolean;
  metaErrorText: string;
  status?: number;
}

interface ApiErrorDetailsUtils {
  errorText: string;
  hasStatusCode: boolean;
  metaErrorText: string;
  status?: number;
}

interface GetApiErrorDetailsOptions {
  error: unknown;
  errorLabel: string;
  fallbackText: string;
}

export const getApiErrorDetailsUtils = ({
  error,
  fallbackText,
  errorLabel,
}: GetApiErrorDetailsOptions): ApiErrorDetailsUtils => {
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
      const serializedError = error as SerializedError & {
        status?: number;
      };

      message =
        typeof serializedError.message === 'string'
          ? serializedError.message
          : undefined;

      status =
        typeof serializedError.status === 'number'
          ? serializedError.status
          : undefined;
    }
  }

  const hasStatusCode = typeof status === 'number';

  return {
    errorText: message ?? fallbackText,
    status: typeof status === 'number' ? status : undefined,
    hasStatusCode,
    metaErrorText: `${errorLabel} ${hasStatusCode ? status : ''}`.trim(),
  };
};
