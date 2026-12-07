import axios from 'axios';
import { normalizeApiError } from './apiError';

const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'https://dummyjson.com';
const REQUEST_TIMEOUT_MS = 10000;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error)),
);
