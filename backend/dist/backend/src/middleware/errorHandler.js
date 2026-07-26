"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = void 0;
exports.errorHandler = errorHandler;
class AppError extends Error {
    constructor(message, statusCode = 500, code = "INTERNAL_ERROR") {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
    }
}
exports.AppError = AppError;
/* eslint-disable @typescript-eslint/no-unused-vars */
function errorHandler(err, req, res, next) {
    /* eslint-enable @typescript-eslint/no-unused-vars */
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            error: { message: err.message, code: err.code },
        });
    }
    if (err instanceof Error) {
        console.error(err);
        return res.status(500).json({
            error: { message: "Internal server error", code: "INTERNAL_ERROR" },
        });
    }
    console.error("Unknown error:", err);
    res.status(500).json({
        error: { message: "Internal server error", code: "INTERNAL_ERROR" },
    });
}
