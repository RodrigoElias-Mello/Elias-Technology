import { cn } from "@/lib/utils"

export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8"

const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60"

export const buttonVariants = {
  primary: cn(buttonBase, "bg-foreground text-background hover:bg-primary hover:text-primary-foreground"),
  accent: cn(buttonBase, "bg-primary text-primary-foreground hover:bg-foreground hover:text-background"),
  outline: cn(buttonBase, "border border-input bg-transparent text-foreground hover:border-foreground"),
  inkOutline: cn(buttonBase, "border border-ink-border bg-transparent text-ink-foreground hover:border-ink-foreground"),
}

export function Kicker({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground", className)}>
      {index ? <span className="text-primary">{index}</span> : null}
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  )
}

export function SectionHeader({
  index,
  kicker,
  title,
  subtitle,
  tone = "paper",
  className,
}: {
  index: string
  kicker: string
  title: string
  subtitle?: string
  tone?: "paper" | "ink"
  className?: string
}) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-10", className)}>
      <div className="lg:col-span-7">
        <Kicker index={index} className={tone === "ink" ? "text-ink-muted" : undefined}>
          {kicker}
        </Kicker>
        <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p
          className={cn(
            "text-pretty leading-relaxed lg:col-span-5 lg:self-end",
            tone === "ink" ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}

export function pad(n: number) {
  return String(n).padStart(2, "0")
}
