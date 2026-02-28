"use client";

import type { HeartRateReading } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  HeartPulse,
  HelpCircle,
  Minus,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type CurrentStatusProps = {
  latestReading: HeartRateReading | null;
};

const zoneConfig = {
  Resting: {
    icon: Moon,
    badgeClass: "bg-blue-500/20 text-blue-500 border-blue-500/30",
    textClass: "text-blue-500",
  },
  Active: {
    icon: Activity,
    badgeClass: "bg-cyan-500/20 text-cyan-500 border-cyan-500/30",
    textClass: "text-cyan-500",
  },
  Warning: {
    icon: AlertTriangle,
    badgeClass: "bg-destructive/20 text-destructive border-destructive/30",
    textClass: "text-destructive",
  },
  "N/A": {
    icon: HelpCircle,
    badgeClass: "bg-muted text-muted-foreground border-muted-foreground/30",
    textClass: "text-muted-foreground",
  },
};

export default function CurrentStatus({ latestReading }: CurrentStatusProps) {
  if (!latestReading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HeartPulse />
            Current Status
          </CardTitle>
        </CardHeader>
        <CardContent className="flex h-48 items-center justify-center text-center">
          <p className="text-muted-foreground">
            Log your first heart rate reading to see your current status.
          </p>
        </CardContent>
      </Card>
    );
  }

  const { bpm, analysis } = latestReading;
  const { zone, feedback, calculatedBaselineBpm, deviationPercentage } = analysis;
  const config = zoneConfig[zone];
  const Icon = config.icon;

  const deviation = Math.round(deviationPercentage);
  const DeviationIcon = deviation > 1 ? ArrowUp : deviation < -1 ? ArrowDown : Minus;

  return (
    <Card className={cn("transition-colors", zone === 'Warning' && 'border-destructive/50')}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HeartPulse />
          Current Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <div
            className={cn(
              "inline-flex items-baseline gap-2 font-bold",
              config.textClass
            )}
          >
            <span className="text-7xl">{bpm}</span>
            <span className="text-2xl text-muted-foreground">BPM</span>
          </div>
          <Badge variant="outline" className={cn("mt-2", config.badgeClass)}>
            <Icon className="mr-2 h-4 w-4" />
            {zone}
          </Badge>
        </div>
        
        <blockquote className="border-l-2 pl-4 italic text-sm">
          {feedback}
        </blockquote>

        {zone !== "N/A" && (
          <div className="grid grid-cols-2 gap-4 text-center text-sm">
            <div>
              <p className="text-muted-foreground">Baseline</p>
              <p className="font-semibold text-lg">{Math.round(calculatedBaselineBpm)} BPM</p>
            </div>
            <div>
              <p className="text-muted-foreground">Deviation</p>
              <p className={cn("font-semibold text-lg flex items-center justify-center gap-1",
                 deviation > 5 && 'text-red-500',
                 deviation < -5 && 'text-green-500'
              )}>
                <DeviationIcon className="h-4 w-4" /> {deviation}%
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
