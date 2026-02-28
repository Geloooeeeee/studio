import type { HeartRateReading } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { List } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type HistoryListProps = {
  readings: HeartRateReading[];
};

const zoneBadgeConfig: Record<string, string> = {
  Resting: "bg-blue-500/20 text-blue-500 border-blue-500/30",
  Active: "bg-cyan-500/20 text-cyan-500 border-cyan-500/30",
  Warning: "bg-destructive/20 text-destructive border-destructive/30",
  "N/A": "bg-muted text-muted-foreground border-muted-foreground/30",
};

export default function HistoryList({ readings }: HistoryListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <List />
          All Readings
        </CardTitle>
        <CardDescription>A log of your recorded heart rates.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          {readings.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead className="text-right">BPM</TableHead>
                  <TableHead className="text-center">Zone</TableHead>
                  <TableHead>Feedback</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {readings.map((reading) => (
                  <TableRow key={reading.id}>
                    <TableCell className="whitespace-nowrap">
                      {formatDistanceToNow(reading.timestamp, { addSuffix: true })}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {reading.bpm}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant="outline"
                        className={cn("whitespace-nowrap", zoneBadgeConfig[reading.analysis.zone])}
                      >
                        {reading.analysis.zone}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground truncate max-w-xs">
                      {reading.analysis.feedback}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex h-96 items-center justify-center text-center">
              <p className="text-muted-foreground">
                Your recorded readings will appear here.
              </p>
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
