import { JSX } from "react/jsx-runtime";

const Bar = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse rounded bg-gray-300/50 ${className}`} />
);


export const GenericSkeleton = () => (
  <div className="w-full h-full mt-2 px-8 gap-4 flex flex-col" aria-hidden>
    {Array.from({ length: 5 }, (_, i) => (
      <div
        key={i}
        className="flex flex-col gap-3 rounded-md bg-[#f7f3e8] p-4 shadow-sm"
      >
        <Bar className="h-4 w-2/3" />
        <Bar className="h-3 w-full" />
        <div className="flex gap-2">
          <Bar className="h-5 w-16 rounded-full" />
          <Bar className="h-5 w-20 rounded-full" />
        </div>
      </div>
    ))}
  </div>
);


export const DailySkeleton = () => (
  <div className="flex max-w-3xl flex-col gap-10 p-8" aria-hidden>
    {Array.from({ length: 4 }, (_, i) => (
      <section
        key={i}
        className="grid grid-cols-1 gap-3 sm:grid-cols-[90px_1fr] sm:gap-x-4"
      >
        <header className="flex items-baseline gap-2 self-start">
          <Bar className="h-7 w-8" />
          <Bar className="h-4 w-8" />
        </header>

        <div className="grid grid-cols-[48px_20px_1fr] items-start gap-x-2 pb-3">
          <Bar className="mt-1 h-4 w-10 justify-self-end" />
          <span className="flex justify-center">
            <span className="mt-2 h-2.5 w-2.5 rounded-full border border-gray-300 bg-white" />
          </span>
          <div className="rounded-md bg-[#f7f3e8] p-4 shadow-sm flex flex-col gap-2">
            <Bar className="h-4 w-1/2" />
            <Bar className="h-3 w-3/4" />
          </div>
        </div>
      </section>
    ))}
  </div>
);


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


export const MonthlySkeleton = () => (
  <div className="w-full min-w-160 p-8" aria-hidden>
    <div className="grid grid-cols-7 border-b border-gray-300 bg-[#f3efe3]">
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} className="flex justify-center py-2">
          <Bar className="h-3 w-8" />
        </div>
      ))}
    </div>

    <div className="grid grid-cols-7 border-l border-gray-300">
      {Array.from({ length: 35 }, (_, i) => (
        <div key={i} className="min-h-28 border-r border-b border-gray-300 p-1">
          <Bar className="mb-2 size-6 rounded-full" />
          {i % 3 !== 2 && <Bar className="mb-1 h-5 w-full" />}
          {i % 4 === 0 && <Bar className="h-5 w-full" />}
        </div>
      ))}
    </div>
  </div>
);

export const taskSkeletons: Record<string, () => JSX.Element> = {
  generic: GenericSkeleton,
  daily: DailySkeleton,
  weekly: WeeklySkeleton,
  monthly: MonthlySkeleton,
};