export const categories = [{label:"All", value:""},
  {label:"Work", value:"work"},
  {label:"Hobby", value:"hobby"},
  {label:"Personal", value:"personal"},]

export type EventColor = {
  text: string;
  bg: string;
};

export const taskColors = new Map<string | undefined, EventColor>([
  ["missed", { text: "#E85D7A", bg: "#FFF2F6" }],
  ["color2", { text: "#258DBD", bg: "#EAF8FE" }],
  ["medium", { text: "#209C96", bg: "#EDFBFA" }],
  ["high", { text: "#D97732", bg: "#FFF4EC" }],
  ["low", { text: "#7955CE", bg: "#F5F1FF" }],
]);

export const defaultEventColor: EventColor = taskColors.get("color2")!;

export const MAX_VISIBLE = 3; 

export const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const chipColors: Record<string, string> = {
  high: "bg-pink-100 hover:bg-pink-200",
  low: "bg-blue-100 hover:bg-blue-200",
  medium: "bg-teal-100 hover:bg-teal-200",
};

export const dotColors: Record<string, string> = {
  high: "bg-pink-400",
  low: "bg-blue-400",
  medium: "bg-teal-400",
};