import { NextResponse } from "next/server";
import { ApiError } from "./errors";

export function jsonOk<T>(data: T, init?: ResponseInit): NextResponse {
  return NextResponse.json(data, init);
}

export function jsonError(
  error: unknown,
  path: string,
): NextResponse {
  if (error instanceof ApiError) {
    return NextResponse.json(
      {
        success: false,
        statusCode: error.statusCode,
        error: error.error,
        message: error.message,
        path,
      },
      { status: error.statusCode },
    );
  }

  console.error(`[api] ${path}`, error);
  return NextResponse.json(
    {
      success: false,
      statusCode: 500,
      error: "InternalServerError",
      message: error instanceof Error ? error.message : "Unexpected error",
      path,
    },
    { status: 500 },
  );
}

export function getUserId(request: Request): string {
  return request.headers.get("x-user-id")?.trim() || "anonymous";
}
