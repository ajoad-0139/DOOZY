import Bar from "./bar";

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

export default DailySkeleton
