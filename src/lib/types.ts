export interface FormData {
  // Step 1: Business basics
  businessName: string;
  websiteUrl: string;
  businessType: "saas" | "ecommerce" | "blog" | "app" | "";

  // Step 2: Data collection
  dataCollected: string[];

  // Step 3: Third parties
  thirdParties: string[];

  // Step 4: Compliance
  compliance: string[];

  // Step 5: Contact
  contactEmail: string;
}

export const INITIAL_FORM_DATA: FormData = {
  businessName: "",
  websiteUrl: "",
  businessType: "",
  dataCollected: [],
  thirdParties: [],
  compliance: [],
  contactEmail: "",
};

export const BUSINESS_TYPES = [
  { value: "saas", label: "SaaS / Software" },
  { value: "ecommerce", label: "E-Commerce / Online Store" },
  { value: "blog", label: "Blog / Content Site" },
  { value: "app", label: "Mobile / Web App" },
] as const;

export const DATA_COLLECTION_OPTIONS = [
  { id: "email", label: "Email addresses" },
  { id: "name", label: "Full names" },
  { id: "payment", label: "Payment information" },
  { id: "address", label: "Physical addresses" },
  { id: "phone", label: "Phone numbers" },
  { id: "cookies", label: "Cookies & tracking data" },
  { id: "analytics", label: "Analytics / usage data" },
  { id: "location", label: "Location data" },
  { id: "ip", label: "IP addresses" },
  { id: "device", label: "Device information" },
] as const;

export const THIRD_PARTY_OPTIONS = [
  { id: "stripe", label: "Stripe" },
  { id: "paypal", label: "PayPal" },
  { id: "google-analytics", label: "Google Analytics" },
  { id: "google-ads", label: "Google Ads" },
  { id: "facebook-pixel", label: "Facebook Pixel" },
  { id: "mailchimp", label: "Mailchimp" },
  { id: "sendgrid", label: "SendGrid" },
  { id: "intercom", label: "Intercom" },
  { id: "hotjar", label: "Hotjar" },
  { id: "sentry", label: "Sentry" },
  { id: "aws", label: "Amazon Web Services" },
  { id: "cloudflare", label: "Cloudflare" },
] as const;

export const COMPLIANCE_OPTIONS = [
  { id: "gdpr", label: "GDPR (European Union)" },
  { id: "ccpa", label: "CCPA (California)" },
  { id: "pipeda", label: "PIPEDA (Canada)" },
  { id: "lgpd", label: "LGPD (Brazil)" },
] as const;

export const STEPS = [
  { number: 1, title: "Business Info", description: "Tell us about your business" },
  { number: 2, title: "Data Collection", description: "What data do you collect?" },
  { number: 3, title: "Third Parties", description: "Which services do you use?" },
  { number: 4, title: "Compliance", description: "Which regulations apply?" },
  { number: 5, title: "Contact", description: "Privacy contact details" },
] as const;
