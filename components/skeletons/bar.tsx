const Bar = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse rounded bg-gray-300/50 ${className}`} />
);

export default Bar