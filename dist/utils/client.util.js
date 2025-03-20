"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlusaltClient = void 0;
const axios_1 = __importDefault(require("axios"));
const index_1 = __importDefault(require("../config/index"));
const type_error_1 = require("../errors/customs/type.error");
class BlusaltClient {
    constructor() {
        this.axiosInstance = axios_1.default.create({
            baseURL: index_1.default.baseUrl,
            headers: {
                clientid: index_1.default.clientId,
                appname: index_1.default.appName,
                apikey: index_1.default.apikey
            }
        });
        this.axiosInstance.interceptors.response.use((response) => Promise.resolve(response?.data), (error) => {
            if (error.response && error.response.data) {
                this.logError(error?.response?.data);
                return Promise.reject(error);
            }
            this.logError(error);
            return Promise.reject(error);
        });
    }
    async logError(error) {
        throw new type_error_1.CustomRequestError(String(error?.message), Number(error?.status_code));
    }
    async get(url, config) {
        return this.axiosInstance.get(url, config);
    }
    async post(url, data, config) {
        return this.axiosInstance.post(url, data, config);
    }
    async put(url, data, config) {
        return this.axiosInstance.put(url, data, config);
    }
    async delete(url, config) {
        return this.axiosInstance.delete(url, config);
    }
    async patch(url, data, config) {
        return this.axiosInstance.patch(url, data, config);
    }
}
exports.BlusaltClient = BlusaltClient;
//# sourceMappingURL=client.util.js.map