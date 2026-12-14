export type LeaveStatus = "pending" | "approved" | "rejected" | "cancelled";
export type LeaveDuration = "full" | "first_half" | "second_half";

export type LeaveType = { id: number; name: string };

export type LeaveBalance = {
  leaveType: LeaveType;
  used: number;
  pending: number;
  remaining: number | null;
};

export type LeaveRequest = {
  id: string;
  applicant: { id: number; username: string };
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  duration: LeaveDuration;
  totalDays: number;
  reason: string;
  status: LeaveStatus;
  hasAttachment: boolean;
  decisionComment: string;
};

export type LeavePeriod = {
  leaveType: number;
  startDate: string;
  endDate: string;
  duration: LeaveDuration;
};

export type LeavePreview = { totalDays: number; remainingAfter: number | null };
