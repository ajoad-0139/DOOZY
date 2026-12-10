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

const bar = "rounded bg-gray-700/10"

const TaskCardSkeleton = () => (
  <div className="w-full bg-[#f3efe3] flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between px-4 py-3 rounded-md shadow-md">
    <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
      <div className={`${bar} h-4 w-2/5`} />
      <div className={`${bar} h-3 w-3/4`} />
      <div className="flex items-center gap-3 mt-0.5">
        <div className={`${bar} h-3 w-24`} />
        <div className={`${bar} h-3 w-14`} />
        <div className={`${bar} h-3 w-16`} />
      </div>
    </div>
    <div className="flex shrink-0 items-center gap-2">
      <div className="h-7 w-24 rounded-full bg-green-700/10" />
      <div className="h-7 w-20 rounded-full bg-indigo-700/10" />
    </div>
  </div>
)

export const TasksContainerSkeleton = () => (
  <div
    role="status"
    aria-busy="true"
    aria-live="polite"
    className="grid w-full h-full min-h-0 grid-rows-[minmax(0,1fr)] grid-cols-1 lg:grid-cols-[1fr_0fr] gap-4"
  >
    <span className="sr-only">Loading tasks…</span>

    <div className="min-w-0 min-h-0 flex justify-center">
      <div className="w-full h-full min-h-0 flex flex-col items-start justify-start lg:max-w-[60%] animate-pulse motion-reduce:animate-none">
        <div className="flex w-full shrink-0 flex-wrap items-center justify-center gap-2 pb-4">
          <div className="w-full sm:w-auto sm:max-w-[50%] sm:flex-1 h-10 rounded-md border border-gray-700/20 bg-white" />
          <div className="h-10 flex-1 sm:flex-none sm:w-28 rounded-md border border-gray-700/20 bg-white" />
          <div className="h-10 w-20 rounded-md border border-gray-700/20 bg-white" />
          <div className="h-10 w-28 rounded-md border border-green-600/30 bg-white" />
        </div>
        <div className="w-full flex-1 min-h-0 overflow-hidden px-1 sm:px-2 sm:pl-4">
          <div className="w-full mt-2 px-1 sm:px-8 flex flex-col gap-4">
            {Array.from({ length: 6 }, (_, i) => (
              <TaskCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)


export const taskSkeletons: Record<string, () => JSX.Element> = {
  generic: GenericSkeleton,
  daily: DailySkeleton,
  weekly: WeeklySkeleton,
  monthly: MonthlySkeleton,
};