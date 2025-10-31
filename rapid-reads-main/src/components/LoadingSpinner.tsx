export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-8 h-8 bg-primary/10 rounded-full animate-pulse" />
        </div>
      </div>
      <p className="mt-6 text-news-subtext font-medium animate-pulse">Loading news articles...</p>
    </div>
  );
}
