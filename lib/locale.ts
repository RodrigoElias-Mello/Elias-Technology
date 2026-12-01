import type { Lang } from "@/lib/i18n"

export const SITE_URL = "https://www.eliastechnology.com"

export const LOCALES: Lang[] = ["pt", "en", "es"]
export const INTL_LOCALES = ["en", "es"] as const

export const htmlLang: Record<Lang, string> = { pt: "pt-BR", en: "en", es: "es" }
export const ogLocale: Record<Lang, string> = { pt: "pt_BR", en: "en_US", es: "es_ES" }

export const localeNames: Record<Lang, string> = { pt: "Português", en: "English", es: "Español" }

export function isLang(value: string): value is Lang {
  return (LOCALES as string[]).includes(value)
}

export function homePath(lang: Lang) {
  return lang === "pt" ? "/" : `/${lang}`
}

export function privacyPath(lang: Lang) {
  return lang === "pt" ? "/privacidade" : `/${lang}/privacidade`
}

export type PageKind = "home" | "privacy"

export function pathFor(kind: PageKind, lang: Lang) {
  return kind === "home" ? homePath(lang) : privacyPath(lang)
}

export function languageAlternates(kind: PageKind) {
  return {
    "pt-BR": pathFor(kind, "pt"),
    en: pathFor(kind, "en"),
    es: pathFor(kind, "es"),
    "x-default": pathFor(kind, "pt"),
  }
}

export const localeSeo: Record<Exclude<Lang, "pt">, { title: string; description: string; privacyTitle: string; privacyDescription: string }> = {
  en: {
    title: "Elias Technology | Websites and landing pages",
    description:
      "Digital development studio building landing pages, corporate and commercial websites, e-commerce, process automation and custom web solutions.",
    privacyTitle: "Privacy Policy",
    privacyDescription: "How Elias Technology collects, uses and protects your personal data.",
  },
  es: {
    title: "Elias Technology | Sitios web y landing pages",
    description:
      "Estudio de desarrollo digital especializado en landing pages, sitios institucionales y comerciales, e-commerce, automatización de procesos y soluciones web.",
    privacyTitle: "Política de Privacidad",
    privacyDescription: "Cómo Elias Technology recopila, utiliza y protege tus datos personales.",
  },
}

export const uiStrings: Record<
  Lang,
  { skip: string; openMenu: string; closeMenu: string; language: string; backHome: string; notFoundTitle: string; notFoundBody: string; errorTitle: string; errorBody: string; retry: string; index: string }
> = {
  pt: {
    skip: "Pular para o conteúdo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
    backHome: "Voltar ao início",
    notFoundTitle: "Página não encontrada",
    notFoundBody: "O endereço que você acessou não existe ou foi movido.",
    errorTitle: "Algo deu errado",
    errorBody: "Não foi possível carregar esta página agora. Tente novamente em instantes.",
    retry: "Tentar novamente",
    index: "Índice",
  },
  en: {
    skip: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    backHome: "Back to home",
    notFoundTitle: "Page not found",
    notFoundBody: "The address you visited does not exist or has been moved.",
    errorTitle: "Something went wrong",
    errorBody: "We could not load this page right now. Please try again shortly.",
    retry: "Try again",
    index: "Index",
  },
  es: {
    skip: "Saltar al contenido",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
    backHome: "Volver al inicio",
    notFoundTitle: "Página no encontrada",
    notFoundBody: "La dirección que visitaste no existe o fue movida.",
    errorTitle: "Algo salió mal",
    errorBody: "No pudimos cargar esta página ahora. Inténtalo de nuevo en unos instantes.",
    retry: "Intentar de nuevo",
    index: "Índice",
  },
}
