import React from 'react';
import NSkeleton from "./NSkeleton";

export default function NCardSkeleton() {
  return (
    <div className="bg-deep-graphite border border-cold-steel p-5 rounded-xl space-y-4">
      <NSkeleton className="h-24 w-full" />
      <NSkeleton className="h-6 w-1/2" />
      <NSkeleton className="h-4 w-3/4" />
      <NSkeleton className="h-4 w-2/3" />
      <NSkeleton className="h-8 w-1/3 mt-3" />
    </div>
  );
}
