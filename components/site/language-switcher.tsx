import Link from "next/link"
import type { Lang } from "@/lib/i18n"
import { htmlLang, localeNames, LOCALES, pathFor, uiStrings, type PageKind } from "@/lib/locale"
import { cn } from "@/lib/utils"

export function LanguageSwitcher({
  lang,
  kind,
  className,
}: {
  lang: Lang
  kind: PageKind
  className?: string
}) {
  return (
    <nav aria-label={uiStrings[lang].language} className={className}>
      <ul className="flex items-center rounded-md border border-border p-0.5">
        {LOCALES.map((code) => {
          const active = code === lang
          return (
            <li key={code}>
              <Link
                href={pathFor(kind, code)}
                hrefLang={htmlLang[code]}
                lang={htmlLang[code]}
                aria-current={active ? "true" : undefined}
                title={localeNames[code]}
                className={cn(
                  "flex h-8 min-w-9 items-center justify-center rounded-[5px] px-2 font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  active ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {code}
                <span className="sr-only"> — {localeNames[code]}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
