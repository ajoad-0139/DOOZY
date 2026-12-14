import { format, parseISO } from "date-fns";
import type { LeaveRequest } from "@/types/leave";

export const leaveStatusColors = { pending: "#D97732", approved: "#209C96", rejected: "#E85D7A", cancelled: "#6B7280" };

export const leaveTitle = (leave: LeaveRequest, isApproval: boolean) =>
  `${isApproval ? `${leave.applicant.username}: ` : ""}${leave.leaveType.name}`;

const day = (value: string) => format(parseISO(value), "d MMM yyyy");
const halves = { full: "", first_half: " (first half)", second_half: " (second half)" };

export const formatLeaveDates = ({ startDate, endDate, duration }: LeaveRequest) =>
  startDate === endDate ? `${day(startDate)}${halves[duration]}` : `${day(startDate)} to ${day(endDate)}`;
