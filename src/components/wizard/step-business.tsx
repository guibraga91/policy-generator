"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BUSINESS_TYPES, FormData } from "@/lib/types";

interface StepBusinessProps {
  data: FormData;
  onChange: (data: Partial<FormData>) => void;
}

export function StepBusiness({ data, onChange }: StepBusinessProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="businessName">Business / Company Name</Label>
        <Input
          id="businessName"
          placeholder="Acme Inc."
          value={data.businessName}
          onChange={(e) => onChange({ businessName: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="websiteUrl">Website URL</Label>
        <Input
          id="websiteUrl"
          placeholder="https://example.com"
          value={data.websiteUrl}
          onChange={(e) => onChange({ websiteUrl: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="businessType">Business Type</Label>
        <Select
          value={data.businessType}
          onValueChange={(value) =>
            onChange({ businessType: value as FormData["businessType"] })
          }
        >
          <SelectTrigger id="businessType" className="w-full">
            <SelectValue placeholder="Select your business type" />
          </SelectTrigger>
          <SelectContent>
            {BUSINESS_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
