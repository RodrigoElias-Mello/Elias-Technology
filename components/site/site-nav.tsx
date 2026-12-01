"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import type { Lang } from "@/lib/i18n"
import { homePath, uiStrings, type PageKind } from "@/lib/locale"
import { Logo } from "./logo"
import { LanguageSwitcher } from "./language-switcher"
import { buttonVariants, container } from "./primitives"
import { cn } from "@/lib/utils"

type NavItem = { label: string; href: string }

export function SiteNav({
  lang,
  kind,
  items,
  cta,
  whatsappHref,
}: {
  lang: Lang
  kind: PageKind
  items: NavItem[]
  cta: string
  whatsappHref: string
}) {
  const [open, setOpen] = useState(false)
  const ui = uiStrings[lang]
  const base = kind === "home" ? "" : homePath(lang)
  const href = (anchor: string) => (anchor.startsWith("#") ? `${base}${anchor}` : anchor)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        {ui.skip}
      </a>
      <div className={cn(container, "flex h-16 items-center justify-between gap-6")}>
        <Link href={homePath(lang)} className="rounded-md focus-visible:outline-2 focus-visible:outline-ring">
          <Logo />
          <span className="sr-only">Elias Technology</span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item, i) => (
              <li key={item.href}>
                <a
                  href={href(item.href)}
                  className="group flex items-baseline gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <span aria-hidden="true" className="font-mono text-[10px] text-primary/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher lang={lang} kind={kind} />
          <a href={href("#contato")} className={cn(buttonVariants.primary, "h-10 px-4")}>
            {cta}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher lang={lang} kind={kind} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? ui.closeMenu : ui.openMenu}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <nav aria-label="Principal" className={cn(container, "py-6")}>
            <ul className="flex flex-col">
              {items.map((item, i) => (
                <li key={item.href} className="border-b border-border">
                  <a
                    href={href(item.href)}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-4 text-2xl font-semibold tracking-tight"
                  >
                    <span aria-hidden="true" className="font-mono text-xs text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <a href={href("#contato")} onClick={() => setOpen(false)} className={buttonVariants.primary}>
                {cta}
              </a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonVariants.outline}>
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
