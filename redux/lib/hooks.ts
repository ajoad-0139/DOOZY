import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from './store'
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

export function getErrorMessage(
  err: FetchBaseQueryError | SerializedError | undefined | unknown
): string {
  if (!err) return "Something went wrong.";

  if (typeof err === "object" && "status" in err) {
    const e = err as FetchBaseQueryError;

    if (e.status === "FETCH_ERROR")
      return "Cannot reach the server. Please check your connection and try again.";
    if (e.status === "TIMEOUT_ERROR") return "The request timed out. Please try again.";
    if (e.status === "PARSING_ERROR") return "The server returned an unexpected response.";
    if (e.status === "CUSTOM_ERROR") return (e as any).error ?? "Something went wrong.";

    if (typeof e.status === "number" && e.status >= 500)
      return "Server error. Please try again later.";

    const d = e.data as any;
    if (typeof d === "string") return d;
    if (d?.message) return String(d.message);
    if (d?.detail) return String(d.detail);
    if (d?.error) return String(d.error);

    if (d && typeof d === "object") {
      const first = Object.values(d)[0];
      return Array.isArray(first) ? String(first[0]) : String(first);
    }
    return `Request failed (${e.status})`;
  }

  if (err instanceof Error) return err.message;
  return (err as SerializedError).message ?? "Something went wrong.";
}