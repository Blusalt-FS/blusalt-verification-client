import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import config from '../config/index';
import { CustomRequestError } from '../errors/customs/type.error';

export class BlusaltClient {
    private readonly axiosInstance: AxiosInstance;
    constructor() {
        this.axiosInstance = axios.create({
            baseURL: config.baseUrl,
            headers: {
                clientid: config.clientId,
                appname: config.appName,
                apikey: config.apikey
            }
        });

        this.axiosInstance.interceptors.response.use(
            (response) => Promise.resolve(response?.data),
            (error) => {
                if (error.response && error.response.data) {
                    this.logError(error?.response?.data);

                    return Promise.reject(error);
                }
                this.logError(error);

                return Promise.reject(error);
            },
        );
    }

    async logError<T>(error: Record<string, unknown>) {
        throw new CustomRequestError(String(error?.message), Number(error?.status_code))
    }

    async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
        return this.axiosInstance.get<T, T>(url, config);
    }

    async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        return this.axiosInstance.post<T, T>(url, data, config);
    }

    async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        return this.axiosInstance.put<T, T>(url, data, config);
    }

    async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
        return this.axiosInstance.delete<T, T>(url, config);
    }

    async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        return this.axiosInstance.patch<T, T>(url, data, config);
    }
}