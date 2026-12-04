import { format, isSameDay, subDays, addDays } from "date-fns";

export function formatTaskDate(date: Date | string, now: Date) {
  const target = new Date(date);

  if (isSameDay(target, now)) {
    return `Today at ${format(target, "h:mm a")}`;
  }

  if (isSameDay(target, subDays(now, 1))) {
    return `Yesterday at ${format(target, "h:mm a")}`;
  }

  if (isSameDay(target, addDays(now, 1))) {
    return `Tomorrow at ${format(target, "h:mm a")}`;
  }

  if (target.getFullYear() === now.getFullYear()) {
    return format(target, "d MMMM 'at' h:mm a");
  }

  return format(target, "d MMMM yyyy 'at' h:mm a");
}