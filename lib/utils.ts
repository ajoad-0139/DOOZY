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

export const getDuration = (start: string, end: string) => {
    const minutes = Math.round((new Date(end).getTime() - new Date(start).getTime()) / 60000)
    if (isNaN(minutes) || minutes <= 0) return "—"
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return [h && `${h}h`, m && `${m}m`].filter(Boolean).join(" ")
}

export const toInputValue = (iso: string) => {
    const d = new Date(iso)
    if (isNaN(d.getTime())) return ""
    const pad = (n: number) => String(n).padStart(2, "0")
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export const MAX_PER_CATEGORY = 3

export const categories = [
  { key: "personal", label: "Personal" },
  { key: "work", label: "Work" },
  { key: "hobby", label: "Hobby" },
] as const
