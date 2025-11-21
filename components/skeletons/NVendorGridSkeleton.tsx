import React from 'react';
import NCardSkeleton from "./NCardSkeleton";
import NSkeleton from './NSkeleton';

export default function NVendorGridSkeleton() {
  return (
    <div className="p-6 sm:p-8">
        <div className="flex justify-between items-center mb-6">
            <NSkeleton className="h-8 w-1/3" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
            <NCardSkeleton key={i} />
        ))}
        </div>
    </div>
  );
}
