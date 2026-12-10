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

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

export const getApiErrorDetailsUtils = ({
  error,
  fallbackText,
  errorLabel,
}: GetApiErrorDetailsOptions): ApiErrorDetailsUtils => {
  let errorText = fallbackText;
  let status: number | undefined;

  if (isObject(error)) {
    if (typeof error.status === 'number') {
      status = error.status;
    }

    if (isObject(error.data) && typeof error.data.message === 'string') {
      errorText = error.data.message;
    } else if (typeof error.message === 'string') {
      errorText = error.message;
    }
  }

  const hasStatusCode = status !== undefined;

  return {
    errorText,
    status,
    hasStatusCode,
    metaErrorText: `${errorLabel} ${status ?? ''}`.trim(),
  };
};
