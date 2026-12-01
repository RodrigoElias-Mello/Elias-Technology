import { dictionaries, type Dict, type Lang } from "@/lib/i18n"
import { defaultSettings, type SiteSettings } from "./settings"

export type SectionDef = {
  key: string
  label: string
  description: string
  dictKeys: (keyof Dict)[]
}

export const SECTIONS: SectionDef[] = [
  { key: "general", label: "Navegação e geral", description: "Menu, botão principal e mensagem padrão do WhatsApp.", dictKeys: ["nav", "navCta", "waMessage"] },
  { key: "hero", label: "Hero", description: "Título principal, subtítulo e chamadas da página inicial.", dictKeys: ["hero"] },
  { key: "authority", label: "Autoridade", description: "Bloco de credibilidade logo após o hero.", dictKeys: ["authority"] },
  { key: "services", label: "Serviços", description: "Lista de serviços oferecidos.", dictKeys: ["services"] },
  { key: "portfolio", label: "Portfólio", description: "Projetos e cases, com imagem e link opcionais.", dictKeys: ["portfolio"] },
  { key: "differentials", label: "Diferenciais", description: "Por que escolher a Elias Technology.", dictKeys: ["differentials"] },
  { key: "methodology", label: "Metodologia", description: "Etapas da metodologia de trabalho.", dictKeys: ["methodology"] },
  { key: "howItWorks", label: "Como funciona", description: "Passo a passo do atendimento.", dictKeys: ["howItWorks"] },
  { key: "faq", label: "Perguntas frequentes", description: "Dúvidas e respostas.", dictKeys: ["faq"] },
  { key: "founder", label: "Fundador", description: "Apresentação de Rodrigo Elias.", dictKeys: ["founder"] },
  { key: "contact", label: "Contato", description: "Textos e opções do formulário de contato.", dictKeys: ["contact"] },
  { key: "footer", label: "Rodapé", description: "Textos do rodapé.", dictKeys: ["footer"] },
  { key: "privacy", label: "Privacidade (LGPD)", description: "Política de privacidade e texto de consentimento.", dictKeys: ["privacy"] },
]

export const SETTINGS_KEY = "settings"

export const ALL_BLOCK_KEYS = [...SECTIONS.map((s) => s.key), SETTINGS_KEY]

export type LocalizedSection = Record<Lang, Partial<Dict>>
export type SiteContent = { dictionaries: Record<Lang, Dict>; settings: SiteSettings }

export const LANGS: Lang[] = ["pt", "en", "es"]

export function getSection(key: string) {
  return SECTIONS.find((s) => s.key === key)
}

function normalizeDict(dict: Dict): Dict {
  return {
    ...dict,
    portfolio: {
      ...dict.portfolio,
      cases: dict.portfolio.cases.map((c) => ({ image: "", imageAlt: "", link: "", ...c })),
    },
  }
}

export function defaultSectionValue(key: string): LocalizedSection | SiteSettings {
  if (key === SETTINGS_KEY) return defaultSettings
  const def = getSection(key)
  if (!def) throw new Error(`Unknown section: ${key}`)
  const result = {} as LocalizedSection
  for (const lang of LANGS) {
    const dict = normalizeDict(dictionaries[lang])
    result[lang] = Object.fromEntries(def.dictKeys.map((k) => [k, dict[k]])) as Partial<Dict>
  }
  return result
}

export function buildContent(blocks: Record<string, unknown>): SiteContent {
  const result = {} as Record<Lang, Dict>
  for (const lang of LANGS) {
    const dict = normalizeDict(dictionaries[lang]) as Record<string, unknown>
    for (const section of SECTIONS) {
      const block = blocks[section.key] as LocalizedSection | undefined
      const localized = block?.[lang] as Record<string, unknown> | undefined
      if (!localized) continue
      for (const k of section.dictKeys) {
        if (localized[k] !== undefined) dict[k] = localized[k]
      }
    }
    result[lang] = dict as Dict
  }
  const storedSettings = blocks[SETTINGS_KEY] as Partial<SiteSettings> | undefined
  return { dictionaries: result, settings: { ...defaultSettings, ...storedSettings } }
}

const MAX_STRING = 6000
const MAX_ARRAY = 60

/** Validates that `value` has the same structure as `shape` (the default content). */
export function conformsTo(shape: unknown, value: unknown, depth = 0): boolean {
  if (depth > 8) return false
  if (typeof shape === "string") return typeof value === "string" && value.length <= MAX_STRING
  if (Array.isArray(shape)) {
    if (!Array.isArray(value) || value.length > MAX_ARRAY) return false
    const itemShape = shape[0]
    if (itemShape === undefined) return value.every((v) => typeof v === "string" && v.length <= MAX_STRING)
    return value.every((v) => conformsTo(itemShape, v, depth + 1))
  }
  if (shape && typeof shape === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false
    const shapeObj = shape as Record<string, unknown>
    const valueObj = value as Record<string, unknown>
    if (Object.keys(valueObj).some((k) => !(k in shapeObj))) return false
    return Object.keys(shapeObj).every((k) => valueObj[k] === undefined || conformsTo(shapeObj[k], valueObj[k], depth + 1))
  }
  return false
}
