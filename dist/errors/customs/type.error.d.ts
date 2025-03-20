import BaseError from "../base.error";
export declare class BadRequestError extends BaseError {
    constructor(message: string);
}
export declare class AuthorizationRequestError extends BaseError {
    constructor(message: string);
}
export declare class AuthenticationRequestError extends BaseError {
    constructor(message: string);
}
export declare class NotFoundRequestError extends BaseError {
    constructor(message: string);
}
export declare class MethodNotImplementedRequestError extends BaseError {
    constructor(message: string);
}
export declare class CustomRequestError extends BaseError {
    constructor(message: string, code: number);
}
