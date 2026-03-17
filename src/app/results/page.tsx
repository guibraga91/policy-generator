"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface GeneratedDocuments {
  privacyPolicy: string;
  termsOfService: string;
  businessName: string;
}

function markdownToHtml(md: string): string {
  return md
    .replace(/^### (.+)$/gm, '<h3 class="text-lg font-semibold mt-6 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="text-xl font-bold mt-8 mb-3 text-primary">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold mt-8 mb-4">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\n\n/g, '</p><p class="mb-3 leading-relaxed">')
    .replace(/^/, '<p class="mb-3 leading-relaxed">')
    .concat("</p>");
}

function stripMarkdown(md: string): string {
  return md
    .replace(/^#{1,3}\s+/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1");
}

export default function ResultsPage() {
  const router = useRouter();
  const [docs, setDocs] = useState<GeneratedDocuments | null>(null);
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("generatedDocuments");
    if (!stored) {
      router.push("/generate");
      return;
    }
    setDocs(JSON.parse(stored));
  }, [router]);

  const copyToClipboard = async (text: string, tab: string) => {
    await navigator.clipboard.writeText(stripMarkdown(text));
    setCopiedTab(tab);
    setTimeout(() => setCopiedTab(null), 2000);
  };

  const downloadAsText = (text: string, filename: string) => {
    const blob = new Blob([stripMarkdown(text)], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!docs) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Your Documents Are Ready
            </h1>
            <p className="mt-1 text-muted-foreground">
              Generated for {docs.businessName}
            </p>
          </div>
          <Button variant="outline" onClick={() => router.push("/generate")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Generate New
          </Button>
        </div>

        <Tabs defaultValue="privacy" className="w-full">
          <TabsList className="mb-4 w-full grid grid-cols-2">
            <TabsTrigger value="privacy">Privacy Policy</TabsTrigger>
            <TabsTrigger value="tos">Terms of Service</TabsTrigger>
          </TabsList>

          <TabsContent value="privacy">
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      copyToClipboard(docs.privacyPolicy, "privacy")
                    }
                  >
                    {copiedTab === "privacy" ? (
                      <>
                        <Check className="mr-2 h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy to Clipboard
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      downloadAsText(
                        docs.privacyPolicy,
                        `${docs.businessName.toLowerCase().replace(/\s+/g, "-")}-privacy-policy.txt`
                      )
                    }
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download .txt
                  </Button>
                </div>
                <div
                  className="prose prose-invert max-w-none text-foreground"
                  dangerouslySetInnerHTML={{
                    __html: markdownToHtml(docs.privacyPolicy),
                  }}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tos">
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      copyToClipboard(docs.termsOfService, "tos")
                    }
                  >
                    {copiedTab === "tos" ? (
                      <>
                        <Check className="mr-2 h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy to Clipboard
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      downloadAsText(
                        docs.termsOfService,
                        `${docs.businessName.toLowerCase().replace(/\s+/g, "-")}-terms-of-service.txt`
                      )
                    }
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download .txt
                  </Button>
                </div>
                <div
                  className="prose prose-invert max-w-none text-foreground"
                  dangerouslySetInnerHTML={{
                    __html: markdownToHtml(docs.termsOfService),
                  }}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          These documents are AI-generated and should be reviewed by a qualified
          legal professional before use. They are provided as a starting point
          only and do not constitute legal advice.
        </p>
      </div>
    </main>
  );
}
