import React from "react";

export function PortfolioSkeleton() {
  return (
    <div
      aria-label="Loading portfolio"
      className="min-h-screen bg-[#0b0d12] text-[#f4f4f6] flex flex-col"
    >
      {/* Navbar Skeleton */}
      <div className="py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between rounded-full bg-white/75 border border-black/10 px-6 py-3 animate-pulse">
            <div className="h-4 w-32 rounded-full bg-[#e5dfd5]" />
            <div className="hidden lg:flex items-center gap-3">
              <div className="h-6 w-14 rounded-full bg-[#e5dfd5]" />
              <div className="h-6 w-14 rounded-full bg-[#e5dfd5]" />
              <div className="h-6 w-16 rounded-full bg-[#e5dfd5]" />
              <div className="h-6 w-16 rounded-full bg-[#e5dfd5]" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-24 rounded-full bg-[#e5dfd5]" />
              <div className="h-8 w-20 rounded-full bg-[#e5dfd5]" />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Skeleton */}
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-16 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 animate-pulse">
          <div className="h-7 w-72 rounded-full bg-[#e5dfd5]" />
          <div className="space-y-3">
            <div className="h-16 sm:h-20 w-4/5 rounded-3xl bg-[#e5dfd5]" />
            <div className="h-16 sm:h-20 w-2/3 rounded-3xl bg-[#e5dfd5]" />
          </div>
          <div className="space-y-2 max-w-xl pt-2">
            <div className="h-4 w-full rounded-full bg-[#e5dfd5]" />
            <div className="h-4 w-5/6 rounded-full bg-[#e5dfd5]" />
          </div>
          <div className="flex flex-wrap gap-3 pt-4">
            <div className="h-12 w-36 rounded-full bg-[#dfd8cc]" />
            <div className="h-12 w-36 rounded-full bg-[#e5dfd5]" />
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center animate-pulse">
          <div className="h-72 w-72 sm:h-88 sm:w-88 rounded-full bg-gradient-to-br from-[#e9e2d6] to-[#dfd7c9] border border-black/5" />
        </div>
      </div>

      {/* Cards Skeleton */}
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-20 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-3xl bg-white/75 border border-black/10 p-6 space-y-4"
            >
              <div className="h-40 w-full rounded-2xl bg-[#e5dfd5]" />
              <div className="h-5 w-2/3 rounded-full bg-[#e5dfd5]" />
              <div className="h-4 w-full rounded-full bg-[#ede8e0]" />
              <div className="h-4 w-4/5 rounded-full bg-[#ede8e0]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
