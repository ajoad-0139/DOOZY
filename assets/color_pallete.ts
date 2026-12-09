export type EventColor = {
  text: string;
  bg: string;
};

export const taskColors = new Map<string | undefined, EventColor>([
  ["missed", { text: "#E85D7A", bg: "#FFF2F6" }],
  // ["low", { text: "#4269D8", bg: "#EFF3FF" }],
  ["color2", { text: "#258DBD", bg: "#EAF8FE" }],
  ["medium", { text: "#209C96", bg: "#EDFBFA" }],
  // ["color5", { text: "#C18A19", bg: "#FFF9EB" }],
  ["high", { text: "#D97732", bg: "#FFF4EC" }],
  // ["color7", { text: "#319B50", bg: "#EFFBF2" }],
  ["low", { text: "#7955CE", bg: "#F5F1FF" }],
]);

export const defaultEventColor: EventColor = taskColors.get("color2")!;