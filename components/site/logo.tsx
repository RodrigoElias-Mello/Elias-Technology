import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Monograma "E" da Elias Technology — barras empilhadas com uma barra de acento.
 * Simples o bastante para funcionar como favicon, ícone de app e assinatura.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-8 w-8", className)}
      role="img"
      aria-label={`${site.name} logotipo`}
      fill="none"
    >
      <rect x="3" y="4" width="26" height="4.2" rx="2.1" fill="currentColor" />
      <rect
        x="3"
        y="13.9"
        width="18"
        height="4.2"
        rx="2.1"
        className="fill-primary"
      />
      <rect x="3" y="23.8" width="26" height="4.2" rx="2.1" fill="currentColor" />
    </svg>
  )
}

export function Logo({
  className,
  showTagline = false,
}: {
  className?: string
  showTagline?: boolean
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="h-7 w-7 text-foreground" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-base font-semibold tracking-tight sm:text-lg">
          {site.name}
        </span>
        {showTagline ? (
          <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            {site.legalTagline}
          </span>
        ) : null}
      </span>
    </span>
  )
}
