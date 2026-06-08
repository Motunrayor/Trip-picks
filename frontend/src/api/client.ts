import axios from "axios";
import type { ApiError } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

type ApiSuccess<T> = {
  success: true;
  data: T;
};

export class ApiRequestError extends Error {
  errors?: ApiError["errors"];
  status: number;

  constructor(message: string, status: number, errors?: ApiError["errors"]) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

type ApiRequestOptions = {
  method?: "GET" | "POST" | "PATCH";
  data?: unknown;
};

export const apiRequest = async <T>(path: string, options?: ApiRequestOptions) => {
  try {
    const response = await client.request<ApiSuccess<T>>({
      url: path,
      method: options?.method ?? "GET",
      data: options?.data
    });

    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const payload = error.response.data as ApiError;
      throw new ApiRequestError(
        payload.message ?? "Request failed",
        error.response.status,
        "errors" in payload ? payload.errors : undefined
      );
    }

    throw new ApiRequestError("Unable to reach Trip Picks API", 0);
  }
};
