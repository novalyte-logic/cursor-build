import React from 'react';
import { Link } from 'react-router-dom';
import RecProductCard from "../../components/recommendation/RecProductCard";

export default function RecommendationsHomePage() {
  const mock = [
    { name: "Cryo Pod X1", price: 14999, image: "https://placehold.co/400x300/141418/A8A8B2?text=Cryo+Pod", rank: 1, confidence: 92, reason: "High relevance based on your recent marketplace browsing patterns and interests." },
    { name: "Pro Red Light Panel", price: 899, image: "https://placehold.co/400x300/141418/A8A8B2?text=Red+Light", rank: 2, confidence: 87, reason: "This product is currently trending with high-performance men’s health clinics." },
    { name: "IV Therapy Pump Elite", price: 499, image: "https://placehold.co/400x300/141418/A8A8B2?text=IV+Pump", rank: 3, confidence: 81, reason: "Matches your recent interactions with IV therapy equipment vendors and products." },
    { name: "Acoustic Wave Device Pro", price: 12500, image: "https://placehold.co/400x300/141418/A8A8B2?text=Acoustic", rank: 4, confidence: 76, reason: "Frequently viewed by clinics with a similar profile to yours." }

  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-white text-2xl font-semibold">AI Recommendations</h1>
        <Link to="/recommendations/explain" className="text-electric-blue text-xs hover:underline">
            How are these generated?
        </Link>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mock.map((p, i) => (
          <RecProductCard key={i} product={p} />
        ))}
      </div>
    </div>
  );
}