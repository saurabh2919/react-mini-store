import axios from 'axios';

export class ApiError extends Error {
  /**
   * Normalized error thrown by the API client and service layer.
   * @param {string} message - Human-readable error message.
   * @param {object} [options]
   * @param {number|null} [options.status] - HTTP status code, if available.
   * @param {string} [options.code] - Normalized error code.
   * @param {unknown} [options.details] - Underlying response data or error cause.
   */
  constructor(message, { status = null, code = 'UNKNOWN_ERROR', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

/**
 * Convert an Axios or response-validation error into a consistent ApiError.
 * @param {unknown} error
 * @returns {ApiError}
 */
export function normalizeApiError(error) {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isCancel(error)) {
    return new ApiError('Request was cancelled.', {
      code: 'CANCELLED',
      details: error,
    });
  }

  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED' || error.message?.toLowerCase().includes('timeout')) {
      return new ApiError('The request timed out. Please try again.', {
        code: 'TIMEOUT',
        details: error.message,
      });
    }

    if (error.response) {
      const { status, data } = error.response;
      const serverMessage =
        typeof data?.message === 'string' && data.message.trim()
          ? data.message
          : `Request failed with status ${status}.`;

      return new ApiError(serverMessage, {
        status,
        code: 'HTTP_ERROR',
        details: data,
      });
    }

    if (error.request) {
      return new ApiError('Network error. Please check your internet connection.', {
        code: 'NETWORK_ERROR',
        details: error.message,
      });
    }
  }

  const fallbackMessage =
    error instanceof Error && error.message ? error.message : 'An unexpected error occurred.';

  return new ApiError(fallbackMessage, {
    code: 'UNKNOWN_ERROR',
    details: error,
  });
}
