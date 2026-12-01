import { site } from "@/lib/site"

export type SiteSettings = {
  companyName: string
  location: string
  email: string
  whatsappDigits: string
  whatsappDisplay: string
  instagram: string
  linkedin: string
  seoTitle: string
  seoDescription: string
}

export const defaultSettings: SiteSettings = {
  companyName: site.fullName,
  location: site.location,
  email: site.email,
  whatsappDigits: site.whatsappDigits,
  whatsappDisplay: site.whatsappDisplay,
  instagram: site.instagram,
  linkedin: site.linkedin,
  seoTitle: "Elias Technology | Criação de sites e landing pages",
  seoDescription:
    "Estúdio de desenvolvimento digital especializado em landing pages, sites institucionais e comerciais, e-commerce, automação de processos, redesign e soluções web.",
}

export function buildWhatsappLink(digits: string, message?: string) {
  const base = `https://wa.me/${digits.replace(/\D/g, "")}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
