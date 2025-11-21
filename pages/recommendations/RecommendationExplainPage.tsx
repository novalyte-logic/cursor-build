import React from 'react';
import RecReasonBlurb from "../../components/recommendation/RecReasonBlurb";
import { Link } from 'react-router-dom';

export default function RecommendationExplainPage() {
  return (
    <div className="max-w-lg mx-auto p-8 sm:p-10">
      <h1 className="text-white text-xl font-semibold mb-4">Why These Recommendations?</h1>
      
      <div className="space-y-3">
        <RecReasonBlurb reason="Based on your category views, product detail frequency, and simulated behavioral patterns." />
        <RecReasonBlurb reason="AI simulated interest heatmap indicates high relevance in Cryotherapy and Longevity products." />
        <RecReasonBlurb reason="You frequently engage with vendors offering recovery and optimization equipment." />
      </div>
      <Link to="/recommendations" className="text-electric-blue text-sm mt-6 block hover:underline">
        Back to Recommendations
      </Link>
    </div>
  );
}