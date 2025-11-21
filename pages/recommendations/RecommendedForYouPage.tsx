import React from 'react';
import RecProductCard from "../../components/recommendation/RecProductCard";

export default function RecommendedForYouPage() {
  const mock = [
    { name: "IV Therapy Pump Elite", price: 499, image: "https://placehold.co/400x300/141418/A8A8B2?text=IV+Pump", rank: 1, confidence: 94, reason: "Matches your recent IV therapy interactions." }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-white text-xl font-semibold mb-4">Recommended For You</h1>

      <div className="max-w-sm">
        <RecProductCard product={mock[0]} />
      </div>
    </div>
  );
}