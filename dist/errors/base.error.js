"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BaseError extends Error {
    constructor(message, statusCode = 400, data = {}) {
        super(message);
        this.statusCode = statusCode;
        this.data = data;
        Object.setPrototypeOf(this, BaseError.prototype);
    }
}
exports.default = BaseError;
//# sourceMappingURL=base.error.js.map