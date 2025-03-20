"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomRequestError = exports.MethodNotImplementedRequestError = exports.NotFoundRequestError = exports.AuthenticationRequestError = exports.AuthorizationRequestError = exports.BadRequestError = void 0;
const base_error_1 = __importDefault(require("../base.error"));
class BadRequestError extends base_error_1.default {
    constructor(message) {
        super(message, 400);
    }
}
exports.BadRequestError = BadRequestError;
class AuthorizationRequestError extends base_error_1.default {
    constructor(message) {
        super(message, 403);
    }
}
exports.AuthorizationRequestError = AuthorizationRequestError;
class AuthenticationRequestError extends base_error_1.default {
    constructor(message) {
        super(message, 401);
    }
}
exports.AuthenticationRequestError = AuthenticationRequestError;
class NotFoundRequestError extends base_error_1.default {
    constructor(message) {
        super(message, 405);
    }
}
exports.NotFoundRequestError = NotFoundRequestError;
class MethodNotImplementedRequestError extends base_error_1.default {
    constructor(message) {
        super(message, 405);
    }
}
exports.MethodNotImplementedRequestError = MethodNotImplementedRequestError;
class CustomRequestError extends base_error_1.default {
    constructor(message, code) {
        super(message, code);
    }
}
exports.CustomRequestError = CustomRequestError;
//# sourceMappingURL=type.error.js.map