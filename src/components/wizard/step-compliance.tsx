"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { COMPLIANCE_OPTIONS, FormData } from "@/lib/types";

interface StepComplianceProps {
  data: FormData;
  onChange: (data: Partial<FormData>) => void;
}

export function StepCompliance({ data, onChange }: StepComplianceProps) {
  const toggle = (id: string) => {
    const current = data.compliance;
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    onChange({ compliance: next });
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Select the privacy regulations your business needs to comply with.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {COMPLIANCE_OPTIONS.map((option) => (
          <label
            key={option.id}
            className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent"
          >
            <Checkbox
              id={option.id}
              checked={data.compliance.includes(option.id)}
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
