import BaseError from "../base.error";

export class BadRequestError extends BaseError {
    constructor(message: string) {
        super(message, 400);
    }
}

export class AuthorizationRequestError extends BaseError {
    constructor(message: string) {
        super(message, 403);
    }
}

export class AuthenticationRequestError extends BaseError {
    constructor(message: string) {
        super(message, 401);
    }
}

export class NotFoundRequestError extends BaseError {
    constructor(message: string) {
        super(message, 405);
    }
}

export class MethodNotImplementedRequestError extends BaseError {
    constructor(message: string) {
        super(message, 405);
    }
}

export class CustomRequestError extends BaseError {
    constructor(message: string, code: number) {
        super(message, code);
    }
}