import Anthropic from "@anthropic-ai/sdk";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, isPrivateUrl } from "@/lib/rate-limit";
import { FormData } from "@/lib/types";

const anthropic = new Anthropic();

function getClientIp(request: NextRequest, headersList: Headers): string {
  return (
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headersList.get("x-real-ip") ||
    (request as unknown as { ip?: string }).ip ||
    "unknown"
  );
}

function buildPrompt(data: FormData, docType: "privacy" | "tos"): string {
  const dataList = data.dataCollected.join(", ");
  const thirdPartyList = data.thirdParties.join(", ");
  const complianceList =
    data.compliance.length > 0
      ? data.compliance.join(", ")
      : "general best practices";

  if (docType === "privacy") {
    return `Generate a complete, professional privacy policy for the following business:

- Business Name: ${data.businessName}
- Website: ${data.websiteUrl}
- Business Type: ${data.businessType}
- Data Collected: ${dataList || "none specified"}
- Third-Party Services: ${thirdPartyList || "none"}
- Compliance Requirements: ${complianceList}
- Privacy Contact Email: ${data.contactEmail}

Requirements:
- Use proper legal headings and numbered sections
- Include today's date as the effective date
- Cover all standard privacy policy sections: information collection, use, storage, sharing, cookies, user rights, data security, children's privacy, changes to policy, and contact information
- If GDPR is selected, include specific GDPR provisions (lawful basis, DPO, data subject rights, international transfers)
- If CCPA is selected, include specific CCPA provisions (right to know, delete, opt-out, non-discrimination)
- Be thorough but readable
- Use plain language where possible
- Format with clear headings using markdown (## for sections, ### for subsections)
- Do NOT include any preamble or explanation — output ONLY the privacy policy document itself`;
  }

  return `Generate a complete, professional terms of service for the following business:

- Business Name: ${data.businessName}
- Website: ${data.websiteUrl}
- Business Type: ${data.businessType}
- Data Collected: ${dataList || "none specified"}
- Third-Party Services: ${thirdPartyList || "none"}
- Compliance Requirements: ${complianceList}
- Contact Email: ${data.contactEmail}

Requirements:
- Use proper legal headings and numbered sections
- Include today's date as the effective date
- Cover all standard terms of service sections: acceptance of terms, user accounts, acceptable use, intellectual property, disclaimers, limitation of liability, indemnification, termination, governing law, dispute resolution, changes to terms, and contact information
- Be thorough but readable
- Use plain language where possible
- Format with clear headings using markdown (## for sections, ### for subsections)
- Do NOT include any preamble or explanation — output ONLY the terms of service document itself`;
}

export async function POST(request: NextRequest) {
  try {
    const headersList = await headers();
    const ip = getClientIp(request, headersList);

    // Rate limiting
    const rateLimit = checkRateLimit(ip);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: rateLimit.message },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining-Hour": String(rateLimit.remaining.hour),
            "X-RateLimit-Remaining-Day": String(rateLimit.remaining.day),
          },
        }
      );
    }

    const body = (await request.json()) as FormData;

    // Validate required fields
    if (!body.businessName || !body.websiteUrl || !body.businessType || !body.contactEmail) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Block private URLs
    if (isPrivateUrl(body.websiteUrl)) {
      return NextResponse.json(
        { error: "Private or local URLs are not allowed." },
        { status: 400 }
      );
    }

    // Generate both documents in parallel
    const [privacyResponse, tosResponse] = await Promise.all([
      anthropic.messages.create({
        model: "claude-haiku-4-20250414",
        max_tokens: 4096,
        messages: [
          { role: "user", content: buildPrompt(body, "privacy") },
        ],
      }),
      anthropic.messages.create({
        model: "claude-haiku-4-20250414",
        max_tokens: 4096,
        messages: [{ role: "user", content: buildPrompt(body, "tos") }],
      }),
    ]);

    const privacyPolicy =
      privacyResponse.content[0].type === "text"
        ? privacyResponse.content[0].text
        : "";
    const termsOfService =
      tosResponse.content[0].type === "text"
        ? tosResponse.content[0].text
        : "";

    return NextResponse.json(
      {
        privacyPolicy,
        termsOfService,
        remaining: rateLimit.remaining,
      },
      {
        headers: {
          "X-RateLimit-Remaining-Hour": String(rateLimit.remaining.hour),
          "X-RateLimit-Remaining-Day": String(rateLimit.remaining.day),
        },
      }
    );
  } catch (error) {
    console.error("Generation error:", error);
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
