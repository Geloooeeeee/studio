"use server";

import { personalizedHeartRateZoneAnalysis } from "@/ai/flows/personalized-heart-rate-zone-analysis-flow";

export async function runAnalysis(currentBpm: number, historicalBpmData: number[]) {
  try {
    const result = await personalizedHeartRateZoneAnalysis({
      currentBpm,
      historicalBpmData,
    });
    return result;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return { error: "Failed to get analysis from AI service." };
  }
}
