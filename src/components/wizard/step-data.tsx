"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { DATA_COLLECTION_OPTIONS, FormData } from "@/lib/types";

interface StepDataProps {
  data: FormData;
  onChange: (data: Partial<FormData>) => void;
}

export function StepData({ data, onChange }: StepDataProps) {
  const toggle = (id: string) => {
    const current = data.dataCollected;
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    onChange({ dataCollected: next });
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Select all types of personal data your business collects from users.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DATA_COLLECTION_OPTIONS.map((option) => (
          <label
            key={option.id}
            className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent"
          >
            <Checkbox
              id={option.id}
              checked={data.dataCollected.includes(option.id)}
              onCheckedChange={() => toggle(option.id)}
            />
            <Label htmlFor={option.id} className="cursor-pointer text-sm">
              {option.label}
            </Label>
          </label>
        ))}
      </div>
    </div>
  );
}
