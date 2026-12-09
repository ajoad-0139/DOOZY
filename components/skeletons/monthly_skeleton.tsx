import Bar from "./bar";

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

export default MonthlySkeleton