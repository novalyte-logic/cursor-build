import React from 'react';

export default function FallbackScreen() {
  return (
    <div className="min-h-screen bg-novalyte-black flex items-center justify-center p-6">
      <div className="bg-deep-graphite border border-cold-steel rounded-xl p-6 max-w-md text-center shadow-[0_0_20px_rgba(0,0,0,0.15)]">
        <h1 className="text-3xl sm:text-4xl text-text-white font-semibold leading-snug">
          Something Went Wrong
        </h1>
        <p className="text-base sm:text-lg text-text-secondary mt-4 leading-snug">
          The system encountered an unexpected issue. You can try refreshing the page or returning to the dashboard.
        </p>
        <button
          className="mt-6 px-5 py-2.5 bg-electric-blue text-white rounded-lg hover:bg-hover-blue transition-all duration-150"
          onClick={() => window.location.reload()}
        >
          Refresh
        </button>
      </div>
    </div>
  );
}
