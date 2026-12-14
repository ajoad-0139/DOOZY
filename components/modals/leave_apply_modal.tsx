'use client'

import { useAppSelector } from "@/redux/lib/hooks";
import { currentIsOpenLeaveModal } from "@/redux/features/utils";
import LeaveApplyForm from "../forms/leave_form";

const LeaveApplyModal = () => {
  const isOpen = useAppSelector(currentIsOpenLeaveModal);
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-60 backdrop-blur-xs">
      <div className="w-full h-full bg-black/30 flex items-center justify-center p-3 sm:p-6">
        <div className="w-full max-w-2xl h-[90dvh] sm:h-[80dvh]">
          <LeaveApplyForm />
        </div>
      </div>
    </div>
  );
};

export default LeaveApplyModal;
