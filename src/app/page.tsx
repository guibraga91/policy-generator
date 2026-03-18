import {
  ArrowRight,
  Clock,
  FileText,
  Globe,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { LinkButton } from "@/components/link-button";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered",
    description:
      "Powered by advanced AI to generate comprehensive, legally-sound documents tailored to your business.",
  },
  {
    icon: Clock,
    title: "Ready in 60 Seconds",
    description:
      "Answer a few simple questions and get your privacy policy and terms of service instantly.",
  },
  {
    icon: Shield,
    title: "GDPR & CCPA Ready",
    description:
      "Generated documents include provisions for GDPR, CCPA, and other major privacy regulations.",
  },
  {
    icon: Globe,
    title: "Any Business Type",
    description:
      "Whether you run a SaaS, e-commerce store, blog, or mobile app — we've got you covered.",
  },
  {
    icon: FileText,
    title: "Two Documents, One Form",
    description:
      "Get both a privacy policy and terms of service from a single questionnaire.",
  },
  {
    icon: Zap,
    title: "100% Free",
    description:
      "No signup, no credit card, no hidden fees. Generate your documents for free.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us about your business",
    description: "Company name, website, and business type.",
  },
  {
    number: "02",
    title: "Select your data practices",
    description: "What data you collect and which services you use.",
  },
  {
    number: "03",
    title: "Choose compliance requirements",
    description: "GDPR, CCPA, or other regulations that apply to you.",
  },
  {
    number: "04",
    title: "Get your documents",
    description: "Copy, download, or customize your generated policies.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-20 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6">
            Free &middot; AI-Powered &middot; No Signup Required
          </Badge>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Generate Your Privacy Policy{" "}
            <span className="text-primary">in 60 Seconds</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Answer a few simple questions about your business and get a
            complete, GDPR-ready privacy policy and terms of service — powered
            by AI, reviewed for legal accuracy.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <LinkButton href="/generate" size="lg" className="text-base px-8">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </LinkButton>
            <p className="text-sm text-muted-foreground">
              No account required &middot; Takes under 60 seconds
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">Why Use Our Generator?</h2>
            <p className="mt-3 text-muted-foreground">
              Everything you need to create professional legal documents for your
              website or app.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border bg-card/50">
                <CardContent className="pt-6">
                  <feature.icon className="mb-3 h-8 w-8 text-primary" />
                  <h3 className="mb-2 text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-border px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="mt-3 text-muted-foreground">
              Four simple steps to your custom legal documents.
            </p>
          </div>
          <div className="space-y-8">
            {steps.map((s) => (
              <div key={s.number} className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-lg font-bold text-primary">
                  {s.number}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <LinkButton href="/generate" size="lg" className="text-base px-8">
              Generate Your Documents
              <ArrowRight className="ml-2 h-5 w-5" />
            </LinkButton>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="border-t border-border px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <a
            href="https://cold-outreach-three.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 p-8 text-center transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
          >
            <p className="mb-2 text-lg font-semibold text-foreground">
              Ready to reach customers?
            </p>
            <p className="mb-4 text-sm text-muted-foreground">
              Now that your legal docs are ready, start growing your business with AI-powered cold outreach that actually converts.
            </p>
            <span className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground">
              Try our AI Outreach Agent &rarr;
            </span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-8">
        <div className="mx-auto max-w-5xl text-center text-sm text-muted-foreground">
          <p>
            AI-generated documents are provided as a starting point and do not
            constitute legal advice. Please consult a qualified attorney for your
            specific needs.
          </p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()} Privacy Policy Generator. Built
            with AI.
          </p>
          <p className="mt-2">
            <a
              href="https://cold-outreach-three.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              AI Outreach Agent
            </a>
            {" "}&mdash; Automate your cold outreach with AI
          </p>
        </div>
      </footer>
    </main>
  );
}
