import React from 'react';

export default function NSkeleton({ className = "" }) {
  return (
    <div
      className={
        "animate-pulse bg-[#1E1F25] rounded-md " +
        className
      }
    />
  );
}
