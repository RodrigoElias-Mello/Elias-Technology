import type { LeadStatus } from "@/lib/db/schema"

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  novo: "Novo",
  em_contato: "Em contato",
  proposta: "Proposta enviada",
  ganho: "Fechado",
  perdido: "Perdido",
}

export const LEAD_STATUS_STYLES: Record<LeadStatus, string> = {
  novo: "bg-primary text-primary-foreground",
  em_contato: "bg-primary/15 text-primary",
  proposta: "border border-primary/40 text-primary",
  ganho: "bg-foreground text-background",
  perdido: "bg-muted text-muted-foreground line-through",
}

export function whatsappHref(phone: string) {
  const digits = phone.replace(/\D/g, "")
  return `https://wa.me/${digits.length <= 11 ? `55${digits}` : digits}`
}

export const dateTimeFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
})
