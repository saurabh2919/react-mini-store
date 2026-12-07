import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './api/apiError';

const FIVE_MINUTES_MS = 1000 * 60 * 5;
const TEN_MINUTES_MS = 1000 * 60 * 10;

function shouldRetryQuery(failureCount, error) {
  if (failureCount >= 2) {
    return false;
  }

  if (error instanceof ApiError) {
    // Do not retry client errors (4xx) or invalid input/response errors
    if (error.status && error.status >= 400 && error.status < 500) {
      return false;
    }
    if (error.code === 'INVALID_INPUT' || error.code === 'INVALID_RESPONSE') {
      return false;
    }
  }

  return true;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: FIVE_MINUTES_MS,
      gcTime: TEN_MINUTES_MS,
      retry: shouldRetryQuery,
      refetchOnWindowFocus: false,
    },
  },
});
