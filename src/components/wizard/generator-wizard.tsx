"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProgressSteps } from "./progress-steps";
import { StepBusiness } from "./step-business";
import { StepData } from "./step-data";
import { StepThirdParties } from "./step-third-parties";
import { StepCompliance } from "./step-compliance";
import { StepContact } from "./step-contact";
import { FormData, INITIAL_FORM_DATA, STEPS } from "@/lib/types";

export function GeneratorWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const updateForm = (partial: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...partial }));
  };

  const canProceed = (): boolean => {
    switch (step) {
      case 1:
        return !!(
          formData.businessName &&
          formData.websiteUrl &&
          formData.businessType
        );
      case 2:
        return formData.dataCollected.length > 0;
      case 3:
        return true; // Third parties are optional
      case 4:
        return true; // Compliance is optional
      case 5:
        return !!formData.contactEmail;
      default:
        return false;
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate documents");
      }

      // Store results in sessionStorage and navigate to results
      sessionStorage.setItem(
        "generatedDocuments",
        JSON.stringify({
          privacyPolicy: data.privacyPolicy,
          termsOfService: data.termsOfService,
          businessName: formData.businessName,
        })
      );
      router.push("/results");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <StepBusiness data={formData} onChange={updateForm} />;
      case 2:
        return <StepData data={formData} onChange={updateForm} />;
      case 3:
        return <StepThirdParties data={formData} onChange={updateForm} />;
      case 4:
        return <StepCompliance data={formData} onChange={updateForm} />;
      case 5:
        return <StepContact data={formData} onChange={updateForm} />;
      default:
        return null;
    }
  };

  const currentStepInfo = STEPS[step - 1];

  return (
    <div className="mx-auto w-full max-w-2xl">
      <ProgressSteps currentStep={step} />

      <Card>
        <CardHeader>
          <CardTitle>{currentStepInfo.title}</CardTitle>
          <CardDescription>{currentStepInfo.description}</CardDescription>
        </CardHeader>
        <CardContent>
          {renderStep()}

          {error && (
            <div className="mt-4 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="mt-8 flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 1}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            {step < STEPS.length ? (
              <Button onClick={() => setStep((s) => s + 1)} disabled={!canProceed()}>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleGenerate}
                disabled={!canProceed() || isGenerating}
                className="min-w-[180px]"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Documents
                  </>
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
