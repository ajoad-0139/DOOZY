'use client'

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { skipToken } from "@reduxjs/toolkit/query";
import { getErrorMessage, useAppDispatch } from "@/redux/lib/hooks";
import { toggleIsOpenLeaveModal } from "@/redux/features/utils";
import { useApplyLeaveMutation, useGetLeaveBalancesQuery, usePreviewLeaveQuery } from "@/redux/features/api/leave_api";
import type { LeaveDuration } from "@/types/leave";

const initialForm = { leaveType: "", startDate: "", endDate: "", duration: "full" as LeaveDuration, reason: "" };
const fieldClass = "w-full p-2 rounded bg-[#f8f7f2] text-gray-700 text-xs border border-gray-300 outline-none focus:border-gray-500";
const labelClass = "block text-sm font-semibold text-gray-500 mb-1";

const LeaveApplyForm = () => {
  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState<File | null>(null);
  const dispatch = useAppDispatch();
  const { data: balances = [] } = useGetLeaveBalancesQuery();
  const [applyLeave, { isLoading }] = useApplyLeaveMutation();

  const { leaveType, startDate, endDate, reason } = form;
  const singleDay = startDate !== "" && startDate === endDate;
  const duration = singleDay ? form.duration : "full";
  const ready = leaveType && startDate && endDate && startDate <= endDate;
  const preview = usePreviewLeaveQuery(
    ready ? { leaveType: Number(leaveType), startDate, endDate, duration } : skipToken,
    { refetchOnMountOrArgChange: true }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const close = (formElement?: HTMLFormElement | null) => {
    formElement?.reset(); // clears the file input
    setForm(initialForm);
    setFile(null);
    dispatch(toggleIsOpenLeaveModal());
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const body = new FormData();
    Object.entries({ ...form, duration }).forEach(([key, value]) => body.append(key, value));
    if (file) body.append("attachment", file);

    try {
      await applyLeave(body).unwrap();
      close(formElement);
    } catch (error) {
      console.error("Failed to apply for leave:", error);
    }
  };

  return (
    <div className="w-full h-full bg-[#f3efe3] flex flex-col rounded-lg relative py-2 px-4">
      <h2 className="w-full pr-10 text-xl text-gray-800/90 flex items-center">
        Apply leave
        <Plus className="size-4 ml-2 text-gray-500" />
      </h2>
      <div className="w-full h-px my-3 bg-gray-600/20" />

      <form onSubmit={handleSubmit} className="w-full min-h-0 flex-1 overflow-y-auto flex flex-col gap-4 pr-1 pt-1">
        <button type="button" onClick={(e) => close(e.currentTarget.form)} aria-label="Close" className="absolute top-2 right-2 cursor-pointer">
          <X className="text-red-600 size-7" />
        </button>
        <div>
          <label htmlFor="leaveType" className={labelClass}>Leave type</label>
          <select id="leaveType" name="leaveType" value={leaveType} onChange={handleChange} required className={`${fieldClass} cursor-pointer`}>
            <option value="">Select a type</option>
            {balances.map((b) => (
              <option key={b.leaveType.id} value={b.leaveType.id}>
                {b.leaveType.name} ({b.remaining === null ? "no limit" : `${b.remaining} left`})
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="startDate" className={labelClass}>Starts</label>
            <input id="startDate" name="startDate" type="date" value={startDate} onChange={handleChange} required className={`${fieldClass} cursor-pointer`} />
          </div>
          <div>
            <label htmlFor="endDate" className={labelClass}>Ends</label>
            <input id="endDate" name="endDate" type="date" value={endDate} min={startDate} onChange={handleChange} required className={`${fieldClass} cursor-pointer`} />
          </div>
        </div>
        <div>
          <label htmlFor="duration" className={labelClass}>Duration</label>
          <select id="duration" name="duration" value={duration} onChange={handleChange} disabled={!singleDay} className={`${fieldClass} cursor-pointer disabled:opacity-60`}>
            <option value="full">Full day</option>
            <option value="first_half">First half</option>
            <option value="second_half">Second half</option>
          </select>
        </div>

        {ready && (
          <p aria-live="polite" className={`text-xs ${preview.isError ? "text-red-500" : "text-green-800"}`}>
            {preview.isFetching
              ? "Calculating…"
              : preview.isError
                ? getErrorMessage(preview.error)
                : preview.data &&
                  `Days counted: ${preview.data.totalDays}. ${preview.data.remainingAfter === null ? "" : `Balance after this: ${preview.data.remainingAfter}.`}`}
          </p>
        )}

        <div>
          <label htmlFor="reason" className={labelClass}>Reason</label>
          <textarea id="reason" name="reason" value={reason} onChange={handleChange} required maxLength={1000} rows={3} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="attachment" className={labelClass}>Attachment (optional, PDF or image up to 5 MB)</label>
          <input id="attachment" type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className={`${fieldClass} cursor-pointer`} />
        </div>

        <div className="flex gap-3 mt-2">
          <button type="submit" disabled={isLoading || preview.isFetching || preview.isError} className="flex-1 py-2 rounded-md cursor-pointer bg-green-600 hover:bg-green-700 text-white text-xs font-semibold disabled:opacity-60 disabled:cursor-not-allowed">
            {isLoading ? "Applying…" : "Apply leave"}
          </button>
          <button type="button" onClick={(e) => close(e.currentTarget.form)} className="flex-1 py-2 rounded-md cursor-pointer bg-gray-300 hover:bg-gray-400 text-gray-700 text-xs font-semibold">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default LeaveApplyForm;
