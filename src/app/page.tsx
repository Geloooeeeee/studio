"use client";

import { useState, useEffect } from "react";
import type { HeartRateReading } from "@/lib/types";
import { runAnalysis } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/pulseflow/header";
import BpmInput from "@/components/pulseflow/bpm-input";
import CurrentStatus from "@/components/pulseflow/current-status";
import HistoryChart from "@/components/pulseflow/history-chart";
import HistoryList from "@/components/pulseflow/history-list";
import { Skeleton } from "@/components/ui/skeleton";

const MIN_READINGS_FOR_AI = 5;

export default function Home() {
  const [readings, setReadings] = useState<HeartRateReading[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    try {
      const storedReadings = localStorage.getItem("pulseflow-readings");
      if (storedReadings) {
        setReadings(JSON.parse(storedReadings));
      }
    } catch (error) {
      console.error("Failed to parse readings from localStorage", error);
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      try {
        localStorage.setItem("pulseflow-readings", JSON.stringify(readings));
      } catch (error) {
        console.error("Failed to save readings to localStorage", error);
      }
    }
  }, [readings, isClient]);

  const handleAddReading = async (bpm: number) => {
    setIsAnalyzing(true);
    const historicalBpmData = readings.map((r) => r.bpm);

    if (historicalBpmData.length < MIN_READINGS_FOR_AI - 1) {
      const newReading: HeartRateReading = {
        id: new Date().toISOString(),
        timestamp: Date.now(),
        bpm,
        analysis: {
          zone: "N/A",
          feedback: `Add ${MIN_READINGS_FOR_AI - historicalBpmData.length - 1} more reading(s) to get AI-powered analysis.`,
          calculatedBaselineBpm: 0,
          deviationPercentage: 0,
        },
      };
      setReadings((prev) => [newReading, ...prev]);
      setIsAnalyzing(false);
      return;
    }

    try {
      const result = await runAnalysis(bpm, historicalBpmData);
      if (result && "zone" in result) {
        const newReading: HeartRateReading = {
          id: new Date().toISOString(),
          timestamp: Date.now(),
          bpm,
          analysis: result,
        };
        setReadings((prev) => [newReading, ...prev]);
        toast({
          title: "Analysis Complete",
          description: `Your heart rate is in the ${result.zone} zone.`,
        });
      } else {
        throw new Error(result?.error || "Unknown error during analysis.");
      }
    } catch (error) {
      console.error("Error adding reading:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Could not analyze BPM.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const latestReading = readings[0] || null;

  if (!isClient) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-3 xl:grid-cols-4">
          <div className="lg:col-span-1 xl:col-span-1 flex flex-col gap-6">
            <BpmInput onAddReading={handleAddReading} isAnalyzing={isAnalyzing} />
            <CurrentStatus latestReading={latestReading} />
          </div>
          <div className="lg:col-span-2 xl:col-span-3 flex flex-col gap-6">
            <HistoryChart readings={readings} />
            <HistoryList readings={readings} />
          </div>
        </div>
      </main>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-3 xl:grid-cols-4">
          <div className="lg:col-span-1 xl:col-span-1 flex flex-col gap-6">
            <Skeleton className="h-48 rounded-lg" />
            <Skeleton className="h-64 rounded-lg" />
          </div>
          <div className="lg:col-span-2 xl:col-span-3 flex flex-col gap-6">
            <Skeleton className="h-72 rounded-lg" />
            <Skeleton className="h-96 rounded-lg" />
          </div>
        </div>
      </main>
    </div>
  );
}
