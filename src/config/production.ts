import { BASE_URL } from '../constants/index';

const config = {
    baseUrl: BASE_URL,
    clientId: process.env.CLIENT_ID,
    apiKey: process.env.API_KEY,
    appName: process.env.APP_NAME,
};

export default config;