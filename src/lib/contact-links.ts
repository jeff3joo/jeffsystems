import { business } from "@/config/business";

export interface EmailHrefParams {
  subject?: string;
  body?: string;
  category?: string;
}

export function getTelHref(): string {
  return `tel:${business.phoneE164}`;
}

export function getWhatsAppHref(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${business.whatsappE164}?text=${encoded}`;
}

export function getDefaultWhatsAppMessage(): string {
  return `Hi ${business.name}, I would like to enquire about your products and services. Please contact me with more details.`;
}

export function getDefaultWhatsAppHref(): string {
  return getWhatsAppHref(getDefaultWhatsAppMessage());
}

export function getCategoryWhatsAppMessage(categoryTitle: string): string {
  return `Hi ${business.name}, I would like to enquire about ${categoryTitle}. Please share the available options and details.`;
}

export function getCategoryWhatsAppHref(categoryTitle: string): string {
  return getWhatsAppHref(getCategoryWhatsAppMessage(categoryTitle));
}

export function getServiceWhatsAppMessage(serviceTitle: string): string {
  return `Hi ${business.name}, I would like to enquire about ${serviceTitle}. Please share the details and next steps.`;
}

export function getServiceWhatsAppHref(serviceTitle: string): string {
  return getWhatsAppHref(getServiceWhatsAppMessage(serviceTitle));
}

export function hasConfiguredEmail(): boolean {
  return business.email.trim().length > 0;
}

export function buildEmailBody(category = "Products and Services"): string {
  return [
    `Hello ${business.name},`,
    "",
    `I would like to enquire about: ${category}.`,
    "",
    "Please share the details and next steps.",
    "",
    "Thank you.",
  ].join("\n");
}

export function getEmailHref(params: EmailHrefParams = {}): string | null {
  const recipient = business.email.trim();
  if (!recipient) {
    return null;
  }

  const subject = params.subject ?? `Enquiry for ${business.name}`;
  const body = params.body ?? buildEmailBody(params.category);

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
