import axios from 'axios';
import type { AxiosRequestConfig } from 'axios';

// ────────────────────────────────────────────────────────────
// Configuration par défaut
// ────────────────────────────────────────────────────────────
const defaultConfig: AxiosRequestConfig = {
    baseURL: 'http://127.0.0.1:8000/api',
    withCredentials: true,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest', // pour que Laravel reconnaisse la requête comme AJAX
    },
};

// ────────────────────────────────────────────────────────────
//  API Client
// ────────────────────────────────────────────────────────────
const apiClient = axios.create(defaultConfig);


// Add request interceptor to attach token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor to handle 401 errors
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('auth_token');
        }
        return Promise.reject(error);
    }
);

// ────────────────────────────────────────────────────────────
//  Helper – merges default config with any per-call overrides
// ────────────────────────────────────────────────────────────
function mergeConfig(options?: AxiosRequestConfig): AxiosRequestConfig {
    return {
        ...defaultConfig,
        ...options,
        headers: {
            ...defaultConfig.headers,
            ...options?.headers,
        },
    };
}

export { apiClient, mergeConfig };