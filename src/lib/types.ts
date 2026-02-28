import type { PersonalizedHeartRateZoneAnalysisOutput } from "@/ai/flows/personalized-heart-rate-zone-analysis-flow";

export type HeartRateReading = {
  id: string;
  timestamp: number;
  bpm: number;
  analysis: PersonalizedHeartRateZoneAnalysisOutput & { zone: 'N/A' | PersonalizedHeartRateZoneAnalysisOutput['zone'] };
};
