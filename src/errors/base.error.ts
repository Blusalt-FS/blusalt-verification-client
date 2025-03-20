export default class BaseError extends Error {
    private readonly statusCode: number;
    private readonly data: Record<string, unknown>;

    constructor(message: string, statusCode: number = 400, data: Record<string, unknown> = {}) {
        super(message);
        this.statusCode = statusCode;
        this.data = data;

        Object.setPrototypeOf(this, BaseError.prototype);
    }
}