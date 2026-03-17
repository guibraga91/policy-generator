"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormData } from "@/lib/types";

interface StepContactProps {
  data: FormData;
  onChange: (data: Partial<FormData>) => void;
}

export function StepContact({ data, onChange }: StepContactProps) {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Provide a contact email for privacy-related inquiries. This will appear
        in your generated documents.
      </p>
      <div className="space-y-2">
        <Label htmlFor="contactEmail">Privacy Contact Email</Label>
        <Input
          id="contactEmail"
          type="email"
          placeholder="privacy@example.com"
          value={data.contactEmail}
          onChange={(e) => onChange({ contactEmail: e.target.value })}
        />
      </div>
    </div>
  );
}
