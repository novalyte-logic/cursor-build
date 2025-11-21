import React from 'react';
import NSkeleton from "./NSkeleton";
import { PageShell } from '../../layouts/PageShell';

export default function NSectionSkeleton() {
  return (
    <PageShell>
        <div className="space-y-6">
        <NSkeleton className="h-8 w-1/3" />
        <div className="space-y-4">
            <NSkeleton className="h-4 w-full" />
            <NSkeleton className="h-4 w-full" />
            <NSkeleton className="h-4 w-3/4" />
        </div>
        <NSkeleton className="h-48 w-full mt-6" />
        </div>
    </PageShell>
  );
}
