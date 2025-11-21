import { aiEngine } from "./aiEngine";

export function generateRecommendations(userSignals: any, products: any[], vendors: any[]) {
  console.log("[RECO_ENGINE] input signals:", userSignals);

  const analysis = aiEngine.analyzeSignals(userSignals);

  return {
    recommendedProducts: aiEngine.recommendProducts(userSignals, products),
    recommendedVendors: aiEngine.recommendVendors(userSignals, vendors),
    analysis,
  };
}
