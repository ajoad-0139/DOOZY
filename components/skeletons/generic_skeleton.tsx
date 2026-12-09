import Bar from "./bar";

const GenericSkeleton = () => (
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

export default GenericSkeleton