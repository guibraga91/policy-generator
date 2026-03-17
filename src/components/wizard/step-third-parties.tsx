"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { THIRD_PARTY_OPTIONS, FormData } from "@/lib/types";

interface StepThirdPartiesProps {
  data: FormData;
  onChange: (data: Partial<FormData>) => void;
}

export function StepThirdParties({ data, onChange }: StepThirdPartiesProps) {
  const toggle = (id: string) => {
    const current = data.thirdParties;
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    onChange({ thirdParties: next });
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Select any third-party services your business integrates with.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {THIRD_PARTY_OPTIONS.map((option) => (
          <label
            key={option.id}
            className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent"
          >
            <Checkbox
              id={option.id}
              checked={data.thirdParties.includes(option.id)}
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
