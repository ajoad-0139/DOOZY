import Bar from "./bar";
const WEEK_HOUR_HEIGHT = 48;
const SKELETON_HOURS = 12;

export const WeeklySkeleton = () => (
  <div className="w-full min-w-160" aria-hidden>
    <div className="grid grid-cols-[48px_repeat(7,minmax(0,1fr))] border-b border-gray-300 bg-[#f3efe3]">
      <div />
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} className="flex flex-col items-center gap-1 py-2">
          <Bar className="h-3 w-8" />
          <Bar className="size-7 rounded-full" />
        </div>
      ))}
    </div>

    <div className="grid grid-cols-[48px_repeat(7,minmax(0,1fr))]">
      <div />
      {Array.from({ length: 7 }, (_, col) => (
        <div key={col} className="relative border-l border-gray-300">
          {Array.from({ length: SKELETON_HOURS }, (_, h) => (
            <div
              key={h}
              style={{ height: WEEK_HOUR_HEIGHT }}
              className="border-b border-gray-200"
            />
          ))}
          {/* fake blocks */}
          {col % 2 === 0 && (
            <Bar className="absolute inset-x-1 top-16 h-14" />
          )}
          {col % 3 === 1 && (
            <Bar className="absolute inset-x-1 top-40 h-10" />
          )}
        </div>
      ))}
    </div>
  </div>
);

export default WeeklySkeleton