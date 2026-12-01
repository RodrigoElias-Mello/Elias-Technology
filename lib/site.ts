export const site = {
  name: "Elias Technology",
  fullName: "Elias Technology",
  legalTagline: "Digital Experiences & Technology",
  slogan: "Presença digital que trabalha pelo seu negócio.",
  founder: "Rodrigo Elias",
  founderRole: "Founder · Desenvolvedor Web & Analista de Sistemas",
  email: "rodrigo.elias.dev@gmail.com",
  // WhatsApp no formato internacional apenas com dígitos
  whatsappDigits: "5521989899240",
  whatsappDisplay: "+55 21 98989-9240",
  instagram: "",
  linkedin: "https://www.linkedin.com/in/rodrigoelias1709/",
  location: "Rio de Janeiro · Brasil · Atendimento remoto",
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappDigits}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const defaultWhatsappMessage =
  "Olá, Rodrigo! Vi o site da Elias Technology e gostaria de conversar sobre um projeto."

export const nav = [
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Processo", href: "#processo" },
  { label: "Sobre", href: "#sobre" },
  { label: "Dúvidas", href: "#faq" },
]
