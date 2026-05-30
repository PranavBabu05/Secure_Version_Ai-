const LoadingSkeleton = ({ type = 'card', count = 1 }) => {
  const skeletons = Array.from({ length: count }, (_, i) => i);

  if (type === 'card') {
    return (
      <div className="grid gap-4">
        {skeletons.map((i) => (
          <div key={i} className="glass-card animate-pulse">
            <div className="h-4 bg-white/10 rounded w-1/3 mb-4" />
            <div className="h-8 bg-white/10 rounded w-1/2 mb-3" />
            <div className="h-3 bg-white/10 rounded w-2/3" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'table') {
    return (
      <div className="glass-card animate-pulse space-y-4">
        <div className="h-4 bg-white/10 rounded w-1/4" />
        {skeletons.map((i) => (
          <div key={i} className="h-10 bg-white/5 rounded" />
        ))}
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="glass-card animate-pulse">
        <div className="h-4 bg-white/10 rounded w-1/3 mb-6" />
        <div className="h-64 bg-white/5 rounded-xl" />
      </div>
    );
  }

  return null;
};

export default LoadingSkeleton;
