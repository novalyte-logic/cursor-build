import React from 'react';
import NCardSkeleton from "./NCardSkeleton";
import NSkeleton from './NSkeleton';

export default function NProductGridSkeleton() {
  return (
    <div className="p-6 sm:p-8">
        <div className="flex justify-between items-center mb-6">
            <NSkeleton className="h-8 w-1/3" />
            <NSkeleton className="h-4 w-1/6" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
            <NCardSkeleton key={i} />
        ))}
        </div>
    </div>
  );
}
