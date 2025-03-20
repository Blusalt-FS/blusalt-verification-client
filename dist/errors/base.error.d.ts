export default class BaseError extends Error {
    private readonly statusCode;
    private readonly data;
    constructor(message: string, statusCode?: number, data?: Record<string, unknown>);
}
