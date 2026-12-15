import axios from 'axios';
import { normalizeApiError } from './apiError';

const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'https://dummyjson.com';
const REQUEST_TIMEOUT_MS = 10000;

const config = {
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
};

export const apiClient = axios.create(config);
export const protectedClient = axios.create(config);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error)),
);
