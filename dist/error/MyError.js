class AppError extends Error {
    statusCode;
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}
class ValidationError extends AppError {
    constructor(message) {
        super(message, 400);
    }
}
class NotFoundError extends AppError {
    constructor(message) {
        super(message, 404);
    }
}
class UnauthorizedAcessError extends AppError {
    constructor(message) {
        super(message, 401);
    }
}
class AdminError extends AppError {
    constructor(message) {
        super(message, 403);
    }
}
export {};
//# sourceMappingURL=MyError.js.map