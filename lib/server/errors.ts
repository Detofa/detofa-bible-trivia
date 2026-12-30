export class ApiError extends Error {
  readonly statusCode: number;
  readonly error: string;

  constructor(statusCode: number, message: string, error?: string) {
    super(message);
    this.statusCode = statusCode;
    this.error =
      error ??
      (statusCode === 404
        ? "NotFound"
        : statusCode === 400
          ? "BadRequest"
          : statusCode === 401
            ? "Unauthorized"
            : statusCode === 403
              ? "Forbidden"
              : "Error");
  }
}

export function notFound(message: string): ApiError {
  return new ApiError(404, message, "NotFound");
}

export function badRequest(message: string): ApiError {
  return new ApiError(400, message, "BadRequest");
}

export function unauthorized(message: string): ApiError {
  return new ApiError(401, message, "Unauthorized");
}

export function forbidden(message: string): ApiError {
  return new ApiError(403, message, "Forbidden");
}

export function serviceUnavailable(message: string): ApiError {
  return new ApiError(503, message, "ServiceUnavailable");
}
