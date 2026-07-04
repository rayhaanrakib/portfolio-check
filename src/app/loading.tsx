export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-3xl space-y-6">
        <div className="h-8 w-1/3 rounded-lg bg-white/5 animate-pulse" />
        <div className="h-16 w-2/3 rounded-lg bg-white/5 animate-pulse" />
        <div className="h-6 w-full rounded-lg bg-white/5 animate-pulse" />
        <div className="h-6 w-5/6 rounded-lg bg-white/5 animate-pulse" />
        <div className="grid gap-4 md:grid-cols-3">
          <div className="h-32 rounded-xl bg-white/5 animate-pulse" />
          <div className="h-32 rounded-xl bg-white/5 animate-pulse" />
          <div className="h-32 rounded-xl bg-white/5 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
