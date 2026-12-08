import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from './store'
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

export function getErrorMessage(err: FetchBaseQueryError | SerializedError | undefined) {
  if (!err) return null;
  if ("status" in err) {
    const d = err.data as any;
    if (d?.message) return d.message as string;
    if (d?.detail) return d.detail as string;
    if (d && typeof d === "object") {
      // field errors: { endDate: ["..."] }
      const first = Object.values(d)[0];
      return Array.isArray(first) ? String(first[0]) : String(first);
    }
    return `Request failed (${err.status})`;
  }
  return err.message ?? "Something went wrong";
}