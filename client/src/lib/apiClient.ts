import axios, { type AxiosError, type AxiosRequestConfig, type AxiosResponse } from 'axios';
import { useAuthStore } from '@/stores/auth.store';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

axiosClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token ?? localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      useAuthStore.getState().clearAuth();
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }
    return Promise.reject(error);
  },
);

export type RequestConfig<TData = unknown> = AxiosRequestConfig<TData>;

export type ResponseConfig<TData = unknown> = AxiosResponse<TData>;

export type ResponseErrorConfig<TError = unknown> = AxiosError<TError>;

export type Client = <TData = unknown, _TError = unknown, TVariables = unknown>(
  config: RequestConfig<TVariables>,
) => Promise<ResponseConfig<TData>>;

const apiClient: Client = async (config) => {
  const response = await axiosClient.request(config);
  return response;
};

export default apiClient;
