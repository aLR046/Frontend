export default function BeritaListSkeleton() {
  const skeletonItems = Array.from({ length: 6 });

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {skeletonItems.map((_, index) => (
        <div
          key={index}
          className="animate-pulse bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 border border-gray-200 dark:border-gray-700"
        >
          <div className="w-full h-40 bg-gray-200 dark:bg-gray-700 rounded-md mb-3 relative overflow-hidden">
            <div className="absolute inset-0 animate-shimmer" />
          </div>

          <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2 relative overflow-hidden">
            <div className="absolute inset-0 animate-shimmer" />
          </div>

          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-3 relative overflow-hidden">
            <div className="absolute inset-0 animate-shimmer" />
          </div>

          <div className="space-y-2">
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full relative overflow-hidden">
              <div className="absolute inset-0 animate-shimmer" />
            </div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6 relative overflow-hidden">
              <div className="absolute inset-0 animate-shimmer" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
