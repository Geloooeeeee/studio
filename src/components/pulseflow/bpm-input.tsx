"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Loader2, Plus, Zap } from "lucide-react";

const formSchema = z.object({
  bpm: z.coerce
    .number({ invalid_type_error: "Enter a number" })
    .int()
    .min(30, "Rate seems too low.")
    .max(250, "Rate seems too high."),
});

type BpmInputProps = {
  onAddReading: (bpm: number) => void;
  isAnalyzing: boolean;
};

export default function BpmInput({ onAddReading, isAnalyzing }: BpmInputProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bpm: undefined,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onAddReading(values.bpm);
    form.reset();
  }

  function handleSimulate() {
    const simulatedBpm = Math.floor(Math.random() * (160 - 55 + 1)) + 55;
    onAddReading(simulatedBpm);
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity />
          Log Heart Rate
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="bpm"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Beats Per Minute (BPM)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., 72"
                      type="number"
                      {...field}
                      disabled={isAnalyzing}
                      onChange={(e) => field.onChange(e.target.value === '' ? undefined : e.target.value)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isAnalyzing}>
              {isAnalyzing ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Plus />
              )}
              Add Reading
            </Button>
          </form>
        </Form>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">Or</span>
          </div>
        </div>
        <Button
          variant="secondary"
          className="w-full"
          onClick={handleSimulate}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Zap />
          )}
          Simulate Sensor Data
        </Button>
      </CardContent>
    </Card>
  );
}
