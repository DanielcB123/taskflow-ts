import axios, { AxiosHeaders, type AxiosRequestConfig } from 'axios';
import { toast } from 'vue3-toastify';

type ApiEnvelope = {
  success?: boolean;
  error?: string;
};

export type ApiResponse<T = Record<string, unknown>> = T & ApiEnvelope;

const instance = axios.create({
  baseURL: '/api',
});

instance.interceptors.request.use((config) => {
  const apiKey = window.localStorage.getItem('taskflow_api_key');
  if (apiKey) {
    const headers = AxiosHeaders.from(config.headers);
    headers.set('X-API-Key', apiKey);
    config.headers = headers;
  }
  return config;
});

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    toast.error('There was a problem talking to the server. Try again in a moment.');
    return Promise.reject(error);
  }
);

async function get<T = Record<string, unknown>>(
  url: string,
  params: Record<string, unknown> = {}
): Promise<ApiResponse<T>> {
  const { data } = await instance.get<ApiResponse<T>>(url, { params });
  if (data.success === false && data.error) {
    toast.error(data.error);
  }
  return data;
}

async function post<T = Record<string, unknown>, P = unknown>(
  url: string,
  payload: P = {} as P,
  config?: AxiosRequestConfig
): Promise<ApiResponse<T>> {
  const { data } = await instance.post<ApiResponse<T>>(url, payload, config);
  if (data.success === false && data.error) {
    toast.error(data.error);
  }
  return data;
}

async function patch<T = Record<string, unknown>, P = unknown>(
  url: string,
  payload: P = {} as P
): Promise<ApiResponse<T>> {
  const { data } = await instance.patch<ApiResponse<T>>(url, payload);
  if (data.success === false && data.error) {
    toast.error(data.error);
  }
  return data;
}

async function del<T = Record<string, unknown>>(url: string): Promise<ApiResponse<T>> {
  const { data } = await instance.delete<ApiResponse<T>>(url);
  if (data.success === false && data.error) {
    toast.error(data.error);
  }
  return data;
}

export default {
  get,
  post,
  patch,
  delete: del,
};
