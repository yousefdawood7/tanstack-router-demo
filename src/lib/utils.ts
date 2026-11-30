type Success<TData> = {
  data: TData;
  error: null;
};

type Failure<TError> = {
  data: null;
  error: TError;
};

type ResultSync<TData, TError> = Success<TData> | Failure<TError>;
type ResultAsync<TData, TError> = Promise<ResultSync<TData, TError>>;
type Operation<TData> = Promise<TData> | (() => Promise<TData>) | (() => TData);

export function tryCatch<TData, TError>(
  operation: Promise<TData>,
): ResultAsync<TData, TError>;
export function tryCatch<TData, TError>(
  operation: () => Promise<TData>,
): ResultAsync<TData, TError>;
export function tryCatch<TData, TError>(
  operation: () => TData,
): ResultSync<TData, TError>;
export function tryCatch<TData, TError>(
  operation: Operation<TData>,
): ResultSync<TData, TError> | ResultAsync<TData, TError> {
  if (operation instanceof Promise) {
    return operation
      .then((data) => ({ data, error: null }))
      .catch((error) => ({ data: null, error }));
  }

  try {
    const result = operation();

    if (result instanceof Promise)
      return result
        .then((data) => ({ data, error: null }))
        .catch((error) => ({ data: null, error }));

    return { data: result, error: null };
  } catch (error) {
    return { data: null, error: error as TError };
  }
}
